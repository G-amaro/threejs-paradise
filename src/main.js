import * as THREE from "three"
import { OrbitControls } from "three/examples/jsm/Addons.js"
import gsap from "gsap"
import "./style.css"



//Scene
const scene = new THREE.Scene()


//Box
const geometry1 = new THREE.BoxGeometry( 1, 1, 1 )
const material1 = new THREE.MeshStandardMaterial( {
  color: 0xffffff,
  roughness: 0.2
} )
const cube = new THREE.Mesh( geometry1, material1 ) 
scene.add( cube )

//Ground (circle)
const geometry = new THREE.CircleGeometry(5, 32); 
const material = new THREE.MeshStandardMaterial( { color: 0x3EBC25 } ); 
const circle = new THREE.Mesh( geometry, material ); 
circle.rotation.x = - Math.PI / 2; // -90 graus
circle.position.y = -0.5
scene.add( circle );

//Light
const light1 = new THREE.PointLight(0xEEBC3F, 10000, 100, 2)
light1.position.set(15,10,30)
scene.add(light1)
const light2 = new THREE.PointLight(0xEEBC3F, 1000, 100, 2)
light2.position.set(-15,10,-30)
scene.add(light2)


//dimensoes
const dimensao = {
  largura: window.innerWidth,
  altura: window.innerHeight
}

//camera
const camera = new THREE.PerspectiveCamera(50, dimensao.largura/dimensao.altura, 0.1, 150)
camera.position.set (5,2,5)
scene.add(camera)

//Renderer
const canvas = document.querySelector(".webgl")
const renderer = new THREE.WebGLRenderer({canvas})
renderer.setSize(dimensao.largura, dimensao.altura)
renderer.setPixelRatio(2);
renderer.render(scene, camera)

//resize
window.addEventListener("resize", () => {
   dimensao.largura = window.innerWidth;
   dimensao.altura = window.innerHeight;
   camera.aspect = dimensao.largura / dimensao.altura;
   camera.updateProjectionMatrix();
   renderer.setSize(dimensao.largura, dimensao.altura)
})

//controls
const controlos = new OrbitControls(camera, canvas);
controlos.enableZoom = false;
controlos.enableRotate = true;
controlos.enablePan = false;
controlos.enableDamping = true;
controlos.autoRotate = true;
controlos.autoRotateSpeed = 1.5;
controlos.minPolarAngle = 0;            // não descer acima do eixo Y
controlos.maxPolarAngle = Math.PI / 2; // não passar o plano horizontal



const loop = () => {
  controlos.update();
  renderer.render(scene,camera)
  window.requestAnimationFrame(loop)
}
loop()

//timeloop
const timeloop = gsap.timeline( {defaults: {duration : 3 }})
timeloop.from(camera.position, {x: 0, y: 15, z:0});
timeloop.from(cube.scale, {y:0.01})
timeloop.fromTo('.title', {opacity:0}, {opacity:1})


