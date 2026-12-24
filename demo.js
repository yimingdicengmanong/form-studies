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
