const fs=require('fs'), {Liquid}=require('liquidjs'),{zipSync,unzipSync}=require('fflate')
const engine=new Liquid()
engine.registerFilter('money',n=>'$'+(Number(n)/100).toFixed(2))
const read=f=>fs.readFileSync('theme/'+f,'utf8')
const out='public/poma/'
fs.mkdirSync(out,{recursive:true})
const write=(f,value)=>fs.writeFileSync(out+f,value)
const zip={}
for(const folder of ['layout','sections','templates','assets','locales','config']){
 for(const file of fs.readdirSync('theme/'+folder)){
 const key=folder+'/'+file
 if(file.endsWith('.json'))JSON.parse(read(key))
 zip[key]=Buffer.from(read(key))
 }}
const bundled=zipSync(zip)
if(!unzipSync(bundled)['layout/theme.liquid'])throw Error('invalid archive')
write('poma-theme.zip',bundled)
for(const f of ['poma.css','poma.js'])write(f,read('assets/'+f))
const products=['Blood Orange','Lime Leaf','Wild Berry'].map((title,i)=>({
 title,url:'./flavour-'+i+'.html',price_min:1800,available:true,
 description:['Bittersweet Sicilian orange, soft rosemary and a splash of sparkling water. Bright, juicy and just a little wild.','A crisp squeeze of lime with fresh mint and green tea. A cool finish for slow afternoons.','Tart raspberry and ripe blackberry meet fragrant hibiscus. Deep fruit with a clean, sparkling finish.'][i],
 variants:[6,12,24].map((n,j)=>({title:n+' cans',price:[1800,3200,5900][j],available:true,id:i*10+j+1}))
}))
const [showcase,schema]=read('sections/tasting.liquid').split('{% schema %}')
const settings=Object.fromEntries(JSON.parse(schema.split('{% endschema %}')[0]).settings.map(s=>[s.id,s.default]))
const layout=read('layout/theme.liquid').replace(/{{ 'poma.css'.*?}}/,'<link rel="stylesheet" href="./poma.css"><link rel="icon" href="data:,">').replace("{{ 'poma.js' | asset_url }}","./poma.js").replace('<link rel="canonical" href="{{ canonical_url }}">','').replace('{{ content_for_header }}','<script src="./demo.js" defer></script>').replace('<footer>','<footer><a href="../">← Portfolio</a><a href="./poma-theme.zip" download>Theme ZIP ↓</a>').replace('Bag ({{ cart.item_count }})','Bag (<span id="count">0</span>)')
function render(file,body,ctx={}){
 const html=engine.parseAndRenderSync(layout.replace('{{ content_for_layout }}',body),{shop:{name:'Poma'},request:{locale:{iso_code:'en'}},section:{settings:{...settings,range:{products}}},page_title:ctx.product?.title||'Botanical Soda',page_description:settings.story,routes:{root_url:'./',cart_url:'./bag.html'},...ctx})
 write(file,html)
}
render('index.html',showcase)
products.forEach((product,i)=>render('flavour-'+i+'.html',read('templates/product.liquid').replace("{% form 'product', product %}",'<form id="demo">').replace('{% endform %}','</form>').replace('class="taste"','class="taste" data-tone="'+i+'"'),{product}))
render('bag.html','<section class="cart"><h2>Your bag</h2><div id="rows"></div><p>Concept store · No payment or order will be processed.</p><a class="cta" href="./">← Shop soda</a></section>')
write('demo.js','const products='+JSON.stringify(products)+';\n'+fs.readFileSync('demo.js','utf8'))
