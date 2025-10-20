const fs = require('fs')
const first=fs.readFileSync('./file.txt','ascii')
console.log(first)
fs.writeFileSync('./result.txt','here ist the result:')