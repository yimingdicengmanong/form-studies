import * as T from 'three'
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import {shop} from './shop'
import './studio.css'

const sound=document.body.classList.contains('orbit')
const product=sound?
 {title:'Orbit One',price:349,colors:[['Ultramarine','#354fff'],['Graphite','#484952'],['Signal','#ff693a']]}:
 {title:'Sola 01',price:185,colors:[['Espresso','#442319'],['Onyx','#171719'],['Olive','#60603e']]}
let finish=null
shop(sound?'orbit':'sola',[product],i=>finish?.(i))
const mount=document.querySelector<HTMLElement>('.stage')!
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
const tau=Math.PI*2
function start(){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
 mount.appendChild(renderer.domElement)
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(31,1,.01,100)
 cam.position.z=12
 const pm=new T.PMREMGenerator(renderer),env=new RoomEnvironment()
 scene.environment=pm.fromScene(env).texture
 env.dispose();pm.dispose()
 const root=new T.Group(),obj=new T.Group()
 scene.add(root);root.add(obj)
 const light=new T.DirectionalLight(0xfff5eb,2.4)
 light.position.set(-4,6,4);scene.add(light)
 const rim=new T.DirectionalLight(sound?0x97c4ff:0xffeedd,4)
 rim.position.set(4,3,-4);scene.add(rim)
 const mat=(color,metalness=.1,roughness=.24)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const main=mat(product.colors[0][1],sound?.6:.18,sound?.32:.16)
 const metal=mat(0xeacfa2,.91,.18),dark=mat(0x0b0c13,.4,.38)
 function mesh(g,m,x=0,y=0,z=0,parent=obj){
 const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o}
 const block=(w,h,d,m,x,y,z,r=.05)=>mesh(new RoundedBoxGeometry(w,h,d,4,r),m,x,y,z)
 let parts=[],clock={value:0},accent={value:new T.Color('#648cff')}
 const lens=mat(0x35231f,.25,.22)
 lens.transparent=true;lens.opacity=.89
 if(!sound){
 // A bowed superellipse gives the acetate rims a flattened brow.
 function contour(k){
 const pts=[]
 for(let i=0;i<96;i++){
 const t=i*tau/96, f=(v)=>Math.sign(v)*Math.pow(Math.abs(v),.64)
 const y=f(Math.sin(t))
 pts.push(new T.Vector2(f(Math.cos(t))*1.24*k*(1+y*.075),y*k*.91))
 }
 return pts}
 for(const side of [-1,1]){
 const frame=new T.Shape(contour(1));frame.holes.push(new T.Path(contour(.887).reverse()))
 const edge=mesh(new T.ExtrudeGeometry(frame,{depth:.19,bevelThickness:.045,bevelSize:.042,bevelSegments:5}),main,side*1.47,0,1.34)
 const glass=mesh(new T.ExtrudeGeometry(new T.Shape(contour(.89)),{depth:.055,bevelThickness:.01,bevelSize:.008,bevelSegments:2}),lens,side*1.47,0,1.42)
 edge.rotation.y=glass.rotation.y=side*.11
 parts.push([glass,1.42])
 const hinge=block(.36,.32,.3,main,side*2.73,.55,1.26,.07)
 for(const off of [-.075,.075])mesh(new T.SphereGeometry(.037,16,12),metal,side*2.74+off,.55,1.415)
 block(.19,.29,2.98,main,side*2.79,.55,-.26,.075)
 block(.205,.3,.095,metal,side*2.79,.55,.84,.015)
 const curve=new T.CatmullRomCurve3([[2.79,.55,-1.65],[2.76,.535,-2.05],[2.65,.29,-2.6],[2.53,.14,-2.98]].map(v=>new T.Vector3(v[0]*side,v[1],v[2])))
 mesh(new T.TubeGeometry(curve,36,.104,18,false),main)
 mesh(new T.SphereGeometry(.104),main,side*2.53,.14,-2.98)
 }
 const bridge=new T.QuadraticBezierCurve3(new T.Vector3(-.31,.24,1.58),new T.Vector3(0,.43,1.58),new T.Vector3(.31,.24,1.58))
 mesh(new T.TubeGeometry(bridge,24,.129,16,false),main)
 }else{
 const cyl=(r,h,y,m)=>mesh(new T.CylinderGeometry(r,r,h,112),m,0,y)
 const grille=new T.ShaderMaterial({
 uniforms:{t:clock,tint:accent},
 vertexShader:'varying vec2 v; varying vec3 n; void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 v; varying vec3 n; uniform float t; uniform vec3 tint;
 void main(){
 vec2 q=v*vec2(170.,64.);q.x+=mod(floor(q.y),2.)*.5;
 float a=length(fract(q)-.5);float holes=smoothstep(.25,.38,a);
 float beam=.19+.7*max(0.,dot(normalize(n),normalize(vec3(-.6,.4,1.))));
 float edge=pow(1.-abs(n.z),3.);
 vec3 c=tint*(beam+.14*sin(v.y*4.+t*.5))+vec3(.02,.03,.06)+edge*.35;
 gl_FragColor=vec4(c*(.15+.85*holes),1.);
 #include <colorspace_fragment>
 }`})
 cyl(1.38,3.12,0,grille)
 for(const side of [-1,1]){
 cyl(1.36,.09,1.58*side,dark)
 const cap=cyl(1.38,.3,side*1.77,main)
 mesh(new T.TorusGeometry(1.30,.08,18,112),main,0,side*1.92,0,cap.parent).rotation.x=Math.PI/2
 cyl(1.30,.11,side*1.94,main)
 }
 cyl(1.16,.03,2.01,dark)
 cyl(1.08,.04,2.026,main)
 const led=new T.MeshBasicMaterial({color:0xbceaff})
 mesh(new T.TorusGeometry(1.13,.025,10,112),led,0,2.04).rotation.x=Math.PI/2
 for(const x of [-.6,.6])block(.24,.022,.035,led,x,2.06,0)
 block(.035,.022,.24,led,.6,2.06,0)
 cyl(.105,.024,2.06,led)
 block(.46,1.1,.10,dark,0,0,1.375,.05)
 for(let i=-2;i<=2;i++)block(.029,.38-Math.abs(i)*.105,.016,led,i*.065,0,1.433)
 }
 finish=i=>{
 main.color.set(product.colors[i][1])
 accent.value.set(['#315afe','#484957','#fe4828'][i])
 lens.color.set([0x35231f,0x15171e,0x424431][i])
 }
 const orientation=sound?[.40,-.27,-.36]:[.30,-.55,-.09]
 root.rotation.set(...orientation)
 let pointer=null,hover=0,dirty=true
 mount.onpointerdown=e=>{mount.setPointerCapture(e.pointerId);pointer=e.clientX}
 mount.onpointermove=e=>{
 if(pointer!==null){obj.rotation.y+=(e.clientX-pointer)*.012;pointer=e.clientX;dirty=true}
 else if(!reduce)hover=(e.clientX/innerWidth-.5)*.17
 }
 mount.onlostpointercapture=()=>pointer=null
 const rotate=d=>gsap.to(obj.rotation,{y:d?obj.rotation.y+d:0,duration:reduce?0:.75,onUpdate:()=>dirty=true})
 document.querySelectorAll('[data-turn]').forEach(b=>b.addEventListener('click',()=>rotate(Number(b.getAttribute('data-turn')))))
 mount.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')rotate(e.key==='ArrowLeft'?-.6:.6)}
 const size=()=>{
 const w=mount.clientWidth,h=mount.clientHeight
 cam.aspect=w/h;cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<760?1.5:1.85))
 renderer.setSize(w,h)
 root.scale.setScalar(Math.min(1.05,cam.aspect*(sound?1.31:.83)));dirty=true}
 size();window.addEventListener('resize',size)
 let visible=true
 new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(mount)
 if(!reduce){
 gsap.registerPlugin(ScrollTrigger)
 const lenis=new Lenis({anchors:true})
 lenis.on('scroll',ScrollTrigger.update)
 gsap.ticker.add(t=>lenis.raf(t*1000))
 const tl=gsap.timeline({scrollTrigger:{trigger:'.reel',start:'top top',end:'bottom bottom',scrub:.5}})
 tl.to(root.rotation,{y:orientation[1]+tau,x:sound?1.04:.09,z:.04,duration:1},0)
 .to('.intro',{opacity:0,y:-70,duration:.24},0)
 .fromTo('.story',{opacity:0,y:60},{opacity:1,y:0,duration:.35},.52)
 for(const [p,z] of parts)tl.to(p.position,{z:z+.95,duration:.35},.65)
 }
 const time=performance.now()
 renderer.setAnimationLoop(()=>{
 if(!visible||document.hidden)return
 const t=reduce?0:(performance.now()-time)/1000
 clock.value=t
 root.position.y=.065*Math.sin(t*1.25)
 obj.rotation.x+=(hover-obj.rotation.x)*.08
 renderer.render(scene,cam)
 })
 window.addEventListener('pagehide',e=>{if(e.persisted)return;renderer.setAnimationLoop(null);scene.traverse(o=>{if(o instanceof T.Mesh){o.geometry.dispose();o.material.dispose()}});scene.environment.dispose();renderer.dispose()})
}
try{start()}catch(e){mount.classList.add('fallback');console.warn('WebGL unavailable',e)}


requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelector("#start")?.remove()))
