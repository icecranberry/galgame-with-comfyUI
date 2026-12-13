import { execFileSync } from 'node:child_process';
import { createServer } from 'node:net';
import { readFileSync, writeFileSync } from 'node:fs';

// Windows 的双栈监听与单独的 IPv4 试绑可能同时成功，需同时排除 TCP 监听表。
export function listeningPorts() {
  const ports = new Set();
  if (process.platform !== 'win32') return ports;
  const out = execFileSync('netstat', ['-ano'], { windowsHide: true, encoding: 'utf8' });
  for (const line of out.split('\n')) {
    const match = line.match(/^\s*TCP\s+\S+:(\d+)\s+\S+\s+LISTENING\s/i);
    if (match) ports.add(Number(match[1]));
  }
  return ports;
}

// 先试默认端口，避开 Windows 可能整段保留的低端口，再让系统分配。
// 实际绑定才能发现没有监听进程的 EACCES。三个服务分别使用不同的端口。
export async function availablePort(preferred, used = listeningPorts(), host) {
  for (const port of [preferred, preferred + 10000, 0, 0, 0]) {
    if (port > 65535 || used.has(port)) continue;
    const server = createServer();
    try {
      const chosen = await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen({ port, host, exclusive: true }, () => {
          const actual = server.address().port;
          server.close(() => resolve(actual));
        });
      });
      if (!used.has(chosen)) return chosen;
    } catch (error) {
      if (!['EADDRINUSE', 'EACCES'].includes(error.code)) throw error;
    }
  }
  throw new Error(`无法为端口 ${preferred} 找到可用的替代端口`);
}

export async function selectDevPorts() {
  const used = listeningPorts();
  const agent = await availablePort(3099, new Set([...used, 5173, 8765]));
  const vector = await availablePort(8765, new Set([...used, agent, 5173]), '0.0.0.0');
  const web = await availablePort(5173, new Set([...used, agent, vector]));
  return { agent, vector, web };
}

// 仅供 stop / restart-core 找到当前会话。完整启动始终重新探测默认端口。
const session = new URL('../../.dev-ports.tmp.json', import.meta.url);

export function saveDevPorts(ports) {
  writeFileSync(session, JSON.stringify({ ...ports, pid: process.pid }));
}

export function currentDevPorts() {
  try {
    const { agent, vector, web, pid } = JSON.parse(readFileSync(session, 'utf8'));
    if ([agent, vector, web].every(p => Number.isInteger(p) && p > 0 && p <= 65535)
        && Number.isInteger(pid) && pid > 0) {
      process.kill(pid, 0);
      return { agent, vector, web };
    }
  } catch { /* 没有运行中的开发会话 */ }
  return null;
}

export function coreEnv({ agent, vector }) {
  return { ...process.env, PORT: String(agent), VECTOR_SERVICE_URL: `http://127.0.0.1:${vector}` };
}
