const http=require('http'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'dist'),port=process.env.PORT||8080;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.woff2':'font/woff2','.woff':'font/woff'};
http.createServer((q,r)=>{let p;try{p=decodeURIComponent(q.url.split('?')[0])}catch{p=''}const f=path.join(root,p==='/'?'index.html':p);
 if(!f.startsWith(root+path.sep)){r.writeHead(404);return r.end()}
 fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end('Not found')}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(d)})}).listen(port,'127.0.0.1',()=>console.log('Museum running at http://localhost:'+port));
