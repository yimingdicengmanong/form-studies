const {chromium}=require('playwright-core'),fs=require('fs')
;(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
let p=await browser.newPage()
if(process.argv[2]==='photos'){
await p.setContent('<style>body{margin:0}div{display:inline-grid}img{width:220px;height:150px;object-fit:cover}</style>'+fs.readdirSync('.').filter(s=>s.endsWith('.jpg')).map(f=>'<div><img src="data:image/jpeg;base64,'+fs.readFileSync(f).toString('base64')+'">'+f+'</div>').join(''))
await p.screenshot({path:'photos.png',clip:{x:0,y:0,width:1120,height:370}});return}
let errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.on('console',m=>{if(m.type()==='error')errors.push(m.location().url+' '+m.text().slice(0,160))})
p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
for(let w of [1440,390]){
await p.setViewportSize({width:w,height:w==390?844:900})
for(let name of ['sola','orbit','linden','']){
 await p.goto((process.argv[2]||'http://127.0.0.1:4173/')+(name?name+'/':''),{waitUntil:'networkidle',timeout:50000})
await p.waitForTimeout(600)
await p.screenshot({path:(name||'index')+w+'.jpg',quality:83})
console.log(w,name,await p.title(),await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth))
if(!name)continue
await p.locator('.add').first().click({timeout:5000})
await p.locator('dialog[open]').waitFor({timeout:3000})
await p.keyboard.press('Escape')
await p.evaluate(()=>scrollTo(0,innerHeight))
await p.waitForTimeout(400)
await p.screenshot({path:name+w+'b.jpg',quality:75})
}}
console.log(errors)
if(errors.length)process.exitCode=1
}finally{await browser.close()}
})()
