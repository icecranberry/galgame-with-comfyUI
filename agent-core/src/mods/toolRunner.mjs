/**
 * Single-use process. Only plain JSON crosses the interpreter boundary.
 * Never import the author's code in Node or bind host objects into QuickJS.
 */
import { newQuickJSWASMModuleFromVariant } from 'quickjs-emscripten-core';
import variant from '@jitl/quickjs-singlefile-mjs-release-sync';

try {
  const chunks = [];
  for await (const piece of process.stdin) chunks.push(piece);
  const { source, context } = JSON.parse(Buffer.concat(chunks));
  const engine = await newQuickJSWASMModuleFromVariant(variant);
  const deadline = performance.now() + 200;
  const input = JSON.stringify(JSON.stringify(context));
  const script = `"use strict";
    (() => {
      const data = JSON.parse(${input});
      const result = (() => {
        ${source}
        return handle(data);
      })();
      if (!result || typeof result.then === "function") throw Error("expected a synchronous result");
      return JSON.stringify(result);
    })()`;
  const json = engine.evalCode(script, {
    memoryLimitBytes: 8 * 1024 * 1024, maxStackSizeBytes: 256 * 1024,
    shouldInterrupt: () => performance.now() >= deadline,
  });
  if (typeof json !== 'string' || Buffer.byteLength(json) > 65536) throw Error();
  process.stdout.write(json);
} catch (err) {
  // Do not log author-provided text or input, including in a stack trace.
  process.exitCode = err?.message === 'interrupted' ? 2 : 1;
}
