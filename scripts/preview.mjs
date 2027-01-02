import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const types={html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml',png:'image/png',webp:'image/webp',txt:'text/plain'}
createServer(async(req,res)=>{
 try{
 const u=new URL(req.url,'http://localhost')
 const file=u.pathname.slice(1)+(u.pathname.endsWith('/')?'index.html':'')
 if(!/^(?:(?:manage|index)\.html|src\/[\w-]+\.(js|css|svg)|assets\/approved\/[\w-]+\.(webp|png)|demo\/(island|campus|geo|kalga)\/(assets\/)?[\w-]+\.(html|js|css|txt)|demo\/webgl-fallback\.js)$/.test(file))throw Error()
 const data=await readFile(file)
 res.writeHead(200,{'Content-Type':types[file.split('.').pop()],'Cache-Control':'no-store'}).end(data)
 }catch{res.writeHead(404).end()}
}).listen(5212,'127.0.0.1')
