const os = require('os')
const user =os.userInfo()
console.log(os.uptime())
const currentos={
    name:os.type()
    //realsea:os.totalmem()
}
console.log(currentos)