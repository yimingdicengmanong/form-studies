const fs=require('fs')
for(const name of ['sola','orbit','linden']){
 const s=fs.readFileSync(name+'/page.html','utf8').replace('<!--bag-->',fs.readFileSync('bag.html','utf8'))
 fs.writeFileSync(name+'/index.html',s.replaceAll('.<br>','.<br> ').replace('<head>','<head><link rel="icon" href="data:,">'))
}

