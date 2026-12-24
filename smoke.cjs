const {chromium}=require('playwright-core'),http=require('http'),fs=require('fs')
const server=http.createServer((req,res)=>{
let f='release'+req.url.split('?')[0]
if(f.endsWith('/'))f+='index.html'
if(f.includes('..')||!fs.existsSync(f)){res.writeHead(404);res.end();return}
res.setHeader('Content-Type',({js:'application/javascript',css:'text/css',html:'text/html',svg:'image/svg+xml',webp:'image/webp'})[f.split('.').pop()]||'application/octet-stream')
res.end(fs.readFileSync(f))
})
;(async()=>{
server.listen(0,'127.0.0.1')
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
const base=process.argv[2]||'http://127.0.0.1:'+server.address().port+'/'
try{
const p=await browser.newPage()
const errors=[]
p.setDefaultTimeout(9000)
p.on('pageerror',e=>errors.push(e.message))
p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
for(let w of [390,1440]){
await p.setViewportSize({width:w,height:w===390?844:900})
for(let n of ['poma/','linden/','orbit/','sola/','']){
await p.goto(base+n,{waitUntil:'load',timeout:30000})
await p.waitForTimeout(450)
console.log(w,n,await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.querySelector('.back')?.currentSrc||'',document.querySelectorAll('canvas').length]))
if(n==='poma/'){
await p.screenshot({path:'poma'+w+'.jpg'})
await p.locator('[data-next]:visible').click()
await p.locator('.cta:visible').click()
await p.selectOption('#pack',{index:1})
await p.click('.add')
await p.waitForSelector('#rows .line')
console.log(await p.locator('#rows').innerText())
}
}}
if(errors.length)throw Error(errors.join(','))
}finally{await browser.close();server.close()}
})()
