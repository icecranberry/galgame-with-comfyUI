using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Text;
using System.Threading;
using System.Web.Script.Serialization;

// Native loopback socket avoids requiring an administrator to register HTTP.sys URL ACLs.
// Only the bodyless notifications from agent-core/src/services/gemmaGpu.js are accepted.
sealed class ImageControl : IDisposable {
    readonly TcpListener listener;
    readonly Func<bool> prepare;
    readonly string host;
    volatile bool closing;
    public ImageControl(int port,Func<bool> handler){
        host="Host: 127.0.0.1:"+port;
        prepare=handler;
        listener=new TcpListener(IPAddress.Loopback,port);
        listener.ExclusiveAddressUse=true;
        listener.Start(8);
        var worker=new Thread(Run){IsBackground=true};
        worker.Start();
    }
    public static bool Idle(int port){
        try{
            var req=(HttpWebRequest)WebRequest.Create("http://127.0.0.1:"+port+"/v1/status");
            req.Proxy=null;req.Timeout=1400;req.ReadWriteTimeout=1400;req.AllowAutoRedirect=false;
            using(var response=req.GetResponse())using(var r=new StreamReader(response.GetResponseStream())){
                var info=new JavaScriptSerializer().Deserialize<Dictionary<string,object>>(r.ReadToEnd());
                var activity=(Dictionary<string,object>)info["activity"];
                object queued;
                return true.Equals(info["loaded"])&&0.Equals(activity["in_flight"])&&
                    (!activity.TryGetValue("queued",out queued)||0.Equals(queued));
            }
        }catch{return false;}
    }
    string Answer(NetworkStream stream){
        var bytes=new byte[4096];
        int n=0;
        while(n<bytes.Length){
            int read=stream.Read(bytes,n,bytes.Length-n);
            if(read==0)break;
            n+=read;
            string s=Encoding.ASCII.GetString(bytes,0,n);
            if(!s.Contains("\r\n\r\n"))continue;
            var lines=s.Split(new[]{"\r\n"},StringSplitOptions.RemoveEmptyEntries);
            var fields=new HashSet<string>(lines,StringComparer.OrdinalIgnoreCase);
            if(!fields.Contains(host)||!fields.Contains("X-Linshe-GPU: 1")||!fields.Contains("Content-Length: 0"))
                return "403 Forbidden";
            if(lines[0]=="POST /chat HTTP/1.1")return "200 OK";
            if(lines[0]!="POST /image HTTP/1.1"&&lines[0]!="POST /chat-image HTTP/1.1")return "404 Not Found";
            return prepare()?"200 OK":"409 Conflict";
        }
        return "400 Bad Request";
    }
    void Run(){
        while(!closing)try{
            using(var client=listener.AcceptTcpClient()){
                client.ReceiveTimeout=client.SendTimeout=1500;
                using(var stream=client.GetStream()){
                    string status=Answer(stream);
                    byte[] reply=Encoding.ASCII.GetBytes("HTTP/1.1 "+status+"\r\nContent-Length: 0\r\nConnection: close\r\n\r\n");
                    stream.Write(reply,0,reply.Length);
                }
            }
        }catch(IOException){}catch(Exception e){if(!closing)Safety.Log("生图控制 "+e.Message);}
    }
    public void Dispose(){closing=true;listener.Stop();}
}
