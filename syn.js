const fs = require('fs')
fs.readfile('./content/file.txt','utf8',(error,result)=>{
  if(err){
    console.log(err)
    return 
  }
  console.log(result)
})
