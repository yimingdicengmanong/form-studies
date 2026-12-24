const products=[{"title":"Blood Orange","url":"./flavour-0.html","price_min":1800,"available":true,"description":"Bittersweet Sicilian orange, soft rosemary and a splash of sparkling water. Bright, juicy and just a little wild.","variants":[{"title":"6 cans","price":1800,"available":true,"id":1},{"title":"12 cans","price":3200,"available":true,"id":2},{"title":"24 cans","price":5900,"available":true,"id":3}]},{"title":"Lime Leaf","url":"./flavour-1.html","price_min":1800,"available":true,"description":"A crisp squeeze of lime with fresh mint and green tea. A cool finish for slow afternoons.","variants":[{"title":"6 cans","price":1800,"available":true,"id":11},{"title":"12 cans","price":3200,"available":true,"id":12},{"title":"24 cans","price":5900,"available":true,"id":13}]},{"title":"Wild Berry","url":"./flavour-2.html","price_min":1800,"available":true,"description":"Tart raspberry and ripe blackberry meet fragrant hibiscus. Deep fruit with a clean, sparkling finish.","variants":[{"title":"6 cans","price":1800,"available":true,"id":21},{"title":"12 cans","price":3200,"available":true,"id":22},{"title":"24 cans","price":5900,"available":true,"id":23}]}];
const bag=JSON.parse(localStorage.getItem('form:poma')||'{}')
const rows=document.querySelector('#rows')
function draw(){
 let total=0,count=0
 if(rows)rows.replaceChildren()
 for(const p of products)for(const v of p.variants){
 const n=bag[v.id]||0
 if(!n)continue
 count+=n;total+=n*v.price
 if(!rows)continue
 const line=document.createElement('div')
 line.className='line'
 line.textContent=p.title+' / '+v.title+' × '+n+' — $'+(v.price*n/100).toFixed(2)
 for(const d of [-1,1]){
 const b=document.createElement('button')
 b.textContent=d>0?'+':'−'
 b.onclick=()=>{bag[v.id]+=d;save();draw()}
 line.append(b)
 }
 rows.append(line)
 }
 if(rows)rows.append(count?'Subtotal $'+(total/100).toFixed(2):'Your bag is empty.')
 document.getElementById('count').textContent=count
}
function save(){localStorage.setItem('form:poma',JSON.stringify(bag))}
draw()
document.querySelector('#demo')?.addEventListener('submit',e=>{
 e.preventDefault()
 const id=document.querySelector('#pack').value
 bag[id]=(bag[id]||0)+1;save();location.href='./bag.html'
})
