import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js';
const canvas=document.querySelector('#veloraScene');
if(canvas&&!matchMedia('(prefers-reduced-motion:reduce)').matches){try{
const mobile=matchMedia('(max-width:850px)').matches;
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:!mobile,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.35:1.8));renderer.setSize(innerWidth,innerHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,innerWidth/innerHeight,.1,100);camera.position.set(0,0,11);
scene.add(new THREE.AmbientLight(0xffffff,.72));const key=new THREE.PointLight(0xffd99a,95,30);key.position.set(3,4,6);scene.add(key);const rim=new THREE.PointLight(0x9d6530,65,24);rim.position.set(-5,-2,3);scene.add(rim);
const sculpture=new THREE.Group();sculpture.position.set(mobile?2.1:2.55,.05,0);sculpture.scale.setScalar(mobile?.88:1);scene.add(sculpture);
const gold=new THREE.MeshPhysicalMaterial({color:0xc99b55,metalness:.92,roughness:.19,clearcoat:1,clearcoatRoughness:.12}),pale=new THREE.MeshPhysicalMaterial({color:0xf0d7a3,metalness:.86,roughness:.24}),dark=new THREE.MeshPhysicalMaterial({color:0x17130e,metalness:.7,roughness:.23});
const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.55,.19,mobile?110:220,mobile?12:24,2,3),gold);sculpture.add(knot);
const ring=new THREE.Mesh(new THREE.TorusGeometry(2.18,.018,8,mobile?90:180),pale);ring.rotation.set(.9,.35,.2);sculpture.add(ring);
const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.48,.012,6,mobile?90:180),pale);ring2.rotation.set(1.3,-.45,.65);sculpture.add(ring2);
const core=new THREE.Mesh(new THREE.SphereGeometry(.58,mobile?28:64,mobile?28:64),dark);sculpture.add(core);
const particles=new THREE.Group();for(let i=0;i<(mobile?48:95);i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.012+Math.random()*.018,mobile?6:8,mobile?6:8),i%3?gold:pale),a=Math.random()*Math.PI*2,rad=2.3+Math.random()*1.35;p.position.set(Math.cos(a)*rad,(Math.random()-.5)*4,Math.sin(a)*rad*.35);particles.add(p)}sculpture.add(particles);
const plate=new THREE.Mesh(new THREE.CylinderGeometry(2.3,2.3,.055,mobile?48:96),dark);plate.position.y=-2.45;sculpture.add(plate);
const plateRim=new THREE.Mesh(new THREE.TorusGeometry(2.23,.035,8,mobile?70:120),pale);plateRim.rotation.x=Math.PI/2;plateRim.position.y=-2.4;sculpture.add(plateRim);
const pointer={x:0,y:0};addEventListener('pointermove',e=>{pointer.x=(e.clientX/innerWidth-.5)*2;pointer.y=(e.clientY/innerHeight-.5)*2},{passive:true});
const clock=new THREE.Clock();let raf=0,active=true;const observer=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active&&!raf)raf=requestAnimationFrame(animate);},{threshold:0});observer.observe(canvas);
function animate(){raf=0;if(!active||document.hidden)return;raf=requestAnimationFrame(animate);const t=clock.getElapsedTime();sculpture.rotation.y=t*.16+pointer.x*.16;sculpture.rotation.x=Math.sin(t*.32)*.09-pointer.y*.09;knot.rotation.x=Math.sin(t*.22)*.18;ring.rotation.z=t*.09;ring2.rotation.y=-t*.07;particles.rotation.y=-t*.08;sculpture.position.y=.05+Math.sin(t*.7)*.09;renderer.render(scene,camera)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&active&&!raf)raf=requestAnimationFrame(animate)});
raf=requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,matchMedia('(max-width:850px)').matches?1.35:1.8))});
}catch(err){console.warn('VELORA 3D animation unavailable',err)}}