import * as THREE from '../scripts/modules/three.module.js';
import { OrbitControls } from './modules/controls/OrbitControls.js';
import { GLTFLoader } from '../scripts//modules/GLTFLoader.js';


const canvas = document.querySelector("canvas.webgl")
const renderer = new THREE.WebGLRenderer({ 
    antialias: true,
    canvas: canvas
})
renderer.outputColorSpace = THREE.SRGBColorSpace

renderer.setSize(window.innerWidth, window.innerHeight)  // Fix the size reference
renderer.setClearColor('#77B7FF')
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))  // Limit pixel ratio for performance

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

document.body.appendChild(renderer.domElement)


//Scene
const scene = new THREE.Scene()

//axesHelper
const axesHelper = new THREE.AxesHelper(50);
scene.add(axesHelper);

//Camera
const camera = new THREE.PerspectiveCamera(30, window.innerWidth/window.innerHeight,1, 1000)
camera.position.set(-17,10,20)


const CamControls = new OrbitControls(camera, renderer.domElement);
CamControls.enableDamping = true;
CamControls.enablePan = false;
CamControls.minDistance = 5;
CamControls.maxDistance = 40;
CamControls.minPolarAngle = 0.5;
CamControls.maxPolarAngle = 1.5;
CamControls.autoRotate = false;

CamControls.update();

// Resizing Event
window.addEventListener('resize', () => {
    const width = window.innerWidth
    const height = window.innerHeight

    // Update camera
    camera.aspect = width / height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

//Create a DirectionalLight and turn on shadows for the light
const toplight = new THREE.DirectionalLight( 0xF8F8FF, 5 );
toplight.position.set( 0, 200, 100 ); //default; light shining from top
toplight.castShadow = true; // default false
scene.add( toplight );

const backlight = new THREE.DirectionalLight( 0xffffff, 0.3);
backlight.position.set( 400, 100, 50 ); //default; light shining from top
backlight.castShadow = true; // default false
scene.add( backlight );

const frontlight = new THREE.DirectionalLight( 0xffffff, 0.3);
frontlight.position.set( 0, 100, 50 ); //default; light shining from top
frontlight.castShadow = true; // default false
scene.add( frontlight );

const rightlight = new THREE.DirectionalLight( 0xffffff, 0.5);
rightlight.position.set( 200, 100, 200 ); //default; light shining from top
rightlight.castShadow = true; // default false
scene.add( rightlight );

const leftlight = new THREE.DirectionalLight( 0xffffff, 0.5);
leftlight.position.set( 200, 100, -100 ); //default; light shining from top
leftlight.castShadow = true; // default false
scene.add( leftlight );

//Set up shadow properties for the light
toplight.shadow.mapSize.width = 4096; // default
toplight.shadow.mapSize.height = 4096; // default
toplight.shadow.camera.near = 0.5; // default
toplight.shadow.camera.far = 1000; // default
toplight.shadow.camera.left = -250;
toplight.shadow.camera.right = 250;
toplight.shadow.camera.top = 150;
toplight.shadow.camera.bottom = -150;
toplight.shadow.bias = -0.001;

const lightTarget = new THREE.Object3D();
lightTarget.position.set(200, 0, 50);  // Set this to where you want the light to point
scene.add(lightTarget);  // Add the target to the scene

// // Set the sunlight's target to the target object
toplight.target = lightTarget;
toplight.target.updateMatrixWorld();
backlight.target = lightTarget;
backlight.target.updateMatrixWorld();
frontlight.target = lightTarget;
frontlight.target.updateMatrixWorld();
rightlight.target = lightTarget;
rightlight.target.updateMatrixWorld();
leftlight.target = lightTarget;
leftlight.target.updateMatrixWorld();

// Track which keys are pressed
const maxTurnAngle = -2.8; 
const keyState = {
    w: false,
    a: false,
    s: false,
    d: false
};

// Add event listeners for keyboard input
window.addEventListener('keydown', (event) => {
    if (event.key === 'a' || event.key === 'A') {
        keyState.a = true;
    } else if (event.key === 'd' || event.key === 'D') {
        keyState.d = true;
    } else if (event.key === 'w' || event.key === 'W') {
        keyState.w = true;  // Start moving forward
    } else if (event.key === 's' || event.key === 'S') {
        keyState.s = true;  // Start moving backward
    }
});

window.addEventListener('keyup', (event) => {
    if (event.key === 'a' || event.key === 'A') {
        keyState.a = false;
    } else if (event.key === 'd' || event.key === 'D') {
        keyState.d = false;
    } else if (event.key === 'w' || event.key === 'W') {
        keyState.w = false;  // Stop moving forward
    } else if (event.key === 's' || event.key === 'S') {
        keyState.s = false;  // Stop moving backward
    }
});

