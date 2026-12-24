import {shop} from '../shop'
import './style.css'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
const url=(n:number)=>'../home/'+n+'-'+([0,6].includes(n)?(innerWidth<=760?800:1600):900)+'.webp'
const pieces=[
 ['Alba chair',1,680,'Ivory · Buttoned linen','72 × 80 × 85 cm'],
 ['Ember sofa',4,1890,'Clay · Woven cotton','202 × 94 × 80 cm'],
 ['Fold lamp',3,195,'Graphite · Powder-coated steel','Ø 23 × 42 cm'],
 ['Reed chair',5,820,'Ochre · Wool blend','78 × 86 × 94 cm'],
 ['Dune sofa',2,1580,'Mist · Brushed linen','188 × 90 × 82 cm']]
shop('linden',pieces.map(([title,n,price,material,size])=>({title,src:url(+n),set:url(+n).replace("900.","420.")+" 420w, "+url(+n)+" 900w",price,material,size,type:n===3?'Lighting':'Seating'})),undefined,{slide:0,rooms:[url(0),url(6)],filter:'All'})
document.querySelector("#start")?.remove()
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 gsap.registerPlugin(ScrollTrigger)
 gsap.to('.back',{yPercent:10,scrollTrigger:{trigger:'.room',start:'top top',end:'bottom top',scrub:true}})
 gsap.from('article',{y:34,stagger:.08,duration:.65,scrollTrigger:{trigger:'.grid',start:'top 95%'}})
}
