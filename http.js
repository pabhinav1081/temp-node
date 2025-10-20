const http=require('http')
const server =http.createServer((req,res)=>{
    if(req.url==='/'){
        res.end('welcome to server')}
    if(req.url!=='/'){
        res.end('this is not')
    }

})
server.listen(5000)