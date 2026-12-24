import {createApp} from 'vue'
import './shop.css'
export function shop(key:string,items:any[],finish:(n:number)=>void=()=>{},extra={}){
 const state=createApp({
 data:()=>({...extra,items,idx:0,shade:0,qty:1,order:false,bag:JSON.parse(localStorage.getItem('form:'+key)||'[]')}),
 computed:{
 product(){return this.items[this.idx]},
 count(){return this.bag.reduce((n,x)=>n+x.qty,0)},
 total(){return this.bag.reduce((n,x)=>n+x.qty*x.price,0)}
 },
 methods:{
 choose(i){this.shade=i;finish(i)},
 update(){localStorage.setItem('form:'+key,JSON.stringify(this.bag))},
 add(i=this.idx){
 let p=this.items[i],name=p.title+(p.colors?' / '+p.colors[this.shade][0]:'')
 let match=this.bag.find(x=>x.name===name)
 if(match)match.qty+=this.qty
 else this.bag.push({name,qty:this.qty,price:p.price})
 this.update();this.open()
 },
 open(){this.order=false;this.$refs.bag.showModal()},
 step(i,d){if((this.bag[i].qty+=d)<1)this.bag.splice(i,1);this.update()},
 details(i){this.idx=i;this.qty=1;this.$refs.detail.showModal()},
 move(dir){this.idx=(this.idx+dir+this.items.length)%this.items.length;this.qty=1}
 }
 }).mount('#app')
 return state
}
