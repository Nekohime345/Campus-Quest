import * as THREE from '../modules/three.module.js';
import { OrbitControls } from '../modules/controls/OrbitControls.js';
import { GLTFLoader } from '../modules/loaders/GLTFLoader.js';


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

// Let the touch joystick reuse the same movement state as WASD.
const driveStick = document.getElementById('drive-stick');
const driveStickBase = driveStick?.querySelector('.drive-stick-base');
const driveStickThumb = driveStick?.querySelector('.drive-stick-thumb');
let driveStickPointerId = null;

function updateDriveStick(event) {
    if (!driveStickBase || !driveStickThumb) return;
    const bounds = driveStickBase.getBoundingClientRect();
    const maxOffset = bounds.width * 0.29;
    const rawX = event.clientX - (bounds.left + bounds.width / 2);
    const rawY = event.clientY - (bounds.top + bounds.height / 2);
    const distance = Math.hypot(rawX, rawY);
    const scale = distance > maxOffset ? maxOffset / distance : 1;
    const offsetX = rawX * scale;
    const offsetY = rawY * scale;

    driveStickThumb.style.left = `calc(50% + ${offsetX}px)`;
    driveStickThumb.style.top = `calc(50% + ${offsetY}px)`;
    keyState.a = offsetX / maxOffset < -0.24;
    keyState.d = offsetX / maxOffset > 0.24;
    keyState.w = offsetY / maxOffset < -0.24;
    keyState.s = offsetY / maxOffset > 0.24;
}

function resetDriveStick() {
    driveStickPointerId = null;
    driveStick?.classList.remove('is-active');
    if (driveStickThumb) {
        driveStickThumb.style.left = '50%';
        driveStickThumb.style.top = '50%';
    }
    keyState.w = keyState.a = keyState.s = keyState.d = false;
}

driveStick?.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    if (driveStickPointerId !== null) return;
    driveStickPointerId = event.pointerId;
    driveStick.setPointerCapture(event.pointerId);
    driveStick.classList.add('is-active');
    updateDriveStick(event);
});
driveStick?.addEventListener('pointermove', (event) => {
    if (event.pointerId === driveStickPointerId) updateDriveStick(event);
});
driveStick?.addEventListener('pointerup', (event) => {
    if (event.pointerId === driveStickPointerId) resetDriveStick();
});
driveStick?.addEventListener('pointercancel', resetDriveStick);
driveStick?.addEventListener('lostpointercapture', resetDriveStick);
window.addEventListener('blur', resetDriveStick);

//Create a helper for the shadow camera (optional)
// const tophelper = new THREE.CameraHelper( toplight.shadow.camera );
// scene.add( tophelper );
// const backhelper = new THREE.CameraHelper( backlight.shadow.camera );
// scene.add( backhelper );
// const fronthelper = new THREE.CameraHelper( frontlight.shadow.camera );
// scene.add( fronthelper );
// const righthelper = new THREE.CameraHelper( rightlight.shadow.camera );
// scene.add( righthelper );
// const lefthelper = new THREE.CameraHelper( leftlight.shadow.camera );
// scene.add( lefthelper );


// const light = new THREE.DirectionalLightHelper(light, 50);
// scene.add(light);

// const shadowHelper = new THREE.CameraHelper(light.shadow.camera);
// scene.add(shadowHelper);

// Store references to the wheels
let frontLeftWheel, frontRightWheel;
let rightGate, leftGate;
let moveSpeed = 0.1; // Speed of forward/backward movement
let turnSpeed = 0.05; // Speed of turning (rotation)
// Load the car model and identify the wheels
let model, CTU;   
const loader = new GLTFLoader().setPath('/static/models/');


loader.load('ford_focus.gltf', (gltf) => {
    model = gltf.scene;
    model.traverse((child) => {
        if (child.isMesh) {
            child.castShadow = true;      // Each mesh within the model can cast shadows
            child.receiveShadow = true;   // Each mesh within the model can receive shadows
        }
    });
    // model.position.set(0, 1.5, 20);
    model.position.set(0, 1.2, 0);
    
    scene.add(model);

    frontLeftWheel = model.getObjectByName('WheelFL_4');  // Adjust the name as needed
    frontRightWheel = model.getObjectByName('WheelFR_8');  // Adjust the name as needed
    
});

loader.load('CtuAC.gltf', (gltf) => {
    const CTU = gltf.scene;
    CTU.traverse((child) => {
        if (child.isMesh) {
            child.castShadow = true;      // Each mesh within the model can cast shadows
            child.receiveShadow = true;   // Each mesh within the model can receive shadows
        }
    });
    CTU.position.set(0, 0, 0);
    scene.add(CTU);
    leftGate = CTU.getObjectByName('LeftGate');
    rightGate = CTU.getObjectByName('RightGate');

});
const textureLoader = new THREE.TextureLoader();
const sprites = [];
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
let clickedSprite = null; // Track the sprite clicked on mousedown

// Array of image paths, links, and positions
const images = [
  { path: '/static/images/bael.jpg', link: './informations/bael.html', position: { x: 190, y: 5, z: -23 } },
  { path: '/static/images/balit.jpg', link: './informations/balit.html', position: { x: 175, y: 5, z: -23 } },
  { path: '/static/images/beed.jpg', link: './informations/beed.html', position: { x: 138, y: 5, z: 50 } },
  { path: '/static/images/bit_automotive.jpg', link: './informations/bit-automotive.html', position: { x: 175, y: 5, z: 90 } },
  { path: '/static/images/bit_comtech.jpg', link: './informations/bit-computer-tech.html', position: { x: 110, y: 5, z: 50 } },
  { path: '/static/images/bit_electronics.jpg', link: './informations/bit-electronics.html', position: { x: 185, y: 5, z: 90 } },
  { path: '/static/images/bit_drafting.jpg', link: './informations/bit-drafting.html', position: { x: 85, y: 5, z: 60 } },
  { path: '/static/images/bit_garments.jpg', link: './informations/bit-garments.html', position: { x: 115, y: 5, z: 125 } },
  { path: '/static/images/bsa.jpg', link: './informations/bsa.html', position: { x: 365, y: 5, z: 40 } },
  { path: '/static/images/bsed_math.jpg', link: './informations/bsed.html', position: { x: 146, y: 5, z: 50 } },
  { path: '/static/images/bses.jpg', link: './informations/bses.html', position: { x: 360, y: 5, z: 40 } },
  { path: '/static/images/bsf.jpg', link: './informations/bsf.html', position: { x: 100, y: 5, z: 50 } },
  { path: '/static/images/bshm.jpg', link: './informations/bshm.html', position: { x: 55, y: 5, z: 72 } },
  { path: '/static/images/bsie.jpg', link: './informations/bsie.html', position: { x: 182, y: 5, z: -25 } },
  { path: '/static/images/bsit.jpg', link: './informations/overviewbsit.html', position: { x: 90, y: 5, z: 50 } },
  { path: '/static/images/bsp.jpg', link: './informations/bsp.html', position: { x: 230, y: 5, z: -25 } },
  { path: '/static/images/bstm.jpg', link: './informations/bstm.html', position: { x: 67, y: 5, z: 85 } },
  { path: '/static/images/btled.jpg', link: './informations/btled', position: { x: 130, y: 5, z: 50 } },
  // Add remaining images with their positions...
];

// Create sprites
const visibilityRange = 50; // Range within which sprites are visible
const maxScale = { x: 7, y: 10, z: 0 }; // Maximum scale of the sprite
const minScale = { x: 0.1, y: 0.1, z: 0 }; // Minimum scale of the sprite

// Create sprites
images.forEach((image) => {
  const texture = textureLoader.load(image.path);
  const spriteMaterial = new THREE.SpriteMaterial({ map: texture });

  const sprite = new THREE.Sprite(spriteMaterial);
  sprite.scale.set(minScale.x, minScale.y, minScale.z); // Start with minimum scale
  sprite.position.set(image.position.x, image.position.y, image.position.z);

  sprite.userData = { link: image.link }; // Store link in sprite's user data
  scene.add(sprite);
  sprites.push(sprite);
});

let mapPointerActive = false;
let mapPointerStart = null;
let mapPointerId = null;

// Track taps on campus signs without treating camera drags as clicks.
window.addEventListener('pointerdown', (event) => {
  if (event.target !== renderer.domElement || event.button !== 0) {
    mapPointerActive = false;
    clickedSprite = null;
    mapPointerId = null;
    return;
  }
  if (mapPointerActive) return;

  mapPointerActive = true;
  mapPointerId = event.pointerId;
  mapPointerStart = { x: event.clientX, y: event.clientY };
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);

  const intersects = raycaster.intersectObjects(sprites);
  if (intersects.length > 0) {
    clickedSprite = intersects[0].object;
  } else {
    clickedSprite = null;
  }
});

// A short pointer tap opens a sign; a swipe remains a camera gesture.
window.addEventListener('pointerup', (event) => {
  if (!mapPointerActive || !mapPointerStart || event.pointerId !== mapPointerId) return;
  const moved = Math.hypot(event.clientX - mapPointerStart.x, event.clientY - mapPointerStart.y);
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);

  const intersects = raycaster.intersectObjects(sprites);
  if (moved < 12 && intersects.length > 0 && intersects[0].object === clickedSprite) {
    const link = clickedSprite.userData.link;
    if (link) {
      window.location.href = link;
    }
  }

  clickedSprite = null;
  mapPointerActive = false;
  mapPointerStart = null;
  mapPointerId = null;
});
window.addEventListener('pointercancel', () => {
  clickedSprite = null;
  mapPointerActive = false;
  mapPointerStart = null;
  mapPointerId = null;
});
window.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  
    raycaster.setFromCamera(mouse, camera);
  
    // Check for intersections on mousemove
    const intersects = raycaster.intersectObjects(sprites);
    if (intersects.length > 0) {
      document.body.style.cursor = 'pointer'; // Change cursor to pointer
    } else {
      document.body.style.cursor = 'default'; // Reset cursor
    }
  });
// Animation loop for visibility and scaling
function animateSprites() {
  sprites.forEach((sprite) => {
    const distance = camera.position.distanceTo(sprite.position);

    if (distance <= visibilityRange) {
      // Sprite is in range: gradually enlarge
      sprite.visible = true;
      sprite.scale.lerp(maxScale, 0.1); // Smoothly scale up
    }
    else if (distance >= 300) {
        // Sprite is in range: gradually enlarge
        sprite.visible = true;
        sprite.scale.lerp(maxScale, 0.1); // Smoothly scale up
    } else {
      // Sprite is out of range: gradually shrink and hide
      sprite.scale.lerp(minScale, 0.1); // Smoothly scale down
      if (sprite.scale.x <= minScale.x + 0.01) {
        sprite.visible = false; // Hide when fully shrunk
      }
    }
  });

  // Continue the animation loop
  requestAnimationFrame(animateSprites);
}

animateSprites()

let followModel = true;
const rightClickIcon = document.querySelector(".right-click-icon");
if (rightClickIcon) {
    rightClickIcon.style.display = "none"; // Hide by default
}

const coursesContainer = document.querySelector(".courses-container");
const coursesBackdrop = document.querySelector(".courses-backdrop");
const programMenuButton = document.querySelector(".program-menu-toggle");
const programNavButton = document.querySelector(".nav-programs");
let coursesCloseTimer;
let programMenuOpener;

function setProgramsMenu(open, restoreFocus = false) {
    if (!coursesContainer || !coursesBackdrop || !programMenuButton) return;

    clearTimeout(coursesCloseTimer);
    const menuImage = programMenuButton.querySelector(".menu");
    const menuActiveImage = programMenuButton.querySelector(".menu-active");

    if (open) {
        programMenuOpener = document.activeElement;
        coursesContainer.style.display = "block";
        coursesContainer.classList.remove("hide");
        coursesContainer.classList.add("show");
        coursesContainer.setAttribute("aria-hidden", "false");
        coursesBackdrop.classList.add("is-open");
        document.body.classList.add("program-menu-open");
        menuImage.classList.add("hidden");
        menuActiveImage.classList.remove("hidden");
        programMenuButton.setAttribute("aria-expanded", "true");
        programMenuButton.setAttribute("aria-pressed", "true");
        programNavButton?.setAttribute("aria-expanded", "true");

        requestAnimationFrame(() => {
            coursesContainer.querySelector(".program-close")?.focus({ preventScroll: true });
        });
        return;
    }

    coursesContainer.classList.remove("show");
    coursesContainer.classList.add("hide");
    coursesContainer.setAttribute("aria-hidden", "true");
    coursesBackdrop.classList.remove("is-open");
    document.body.classList.remove("program-menu-open");
    menuImage.classList.remove("hidden");
    menuActiveImage.classList.add("hidden");
    programMenuButton.setAttribute("aria-expanded", "false");
    programMenuButton.setAttribute("aria-pressed", "false");
    programNavButton?.setAttribute("aria-expanded", "false");

    coursesCloseTimer = window.setTimeout(() => {
        if (coursesContainer.getAttribute("aria-hidden") === "true") {
            coursesContainer.style.display = "none";
            coursesContainer.classList.remove("hide");
        }
    }, 600);

    if (restoreFocus) (programMenuOpener?.isConnected ? programMenuOpener : programMenuButton).focus({ preventScroll: true });
}

programNavButton?.addEventListener("click", () => setProgramsMenu(true));
coursesBackdrop?.addEventListener("click", () => setProgramsMenu(false, true));
coursesContainer?.querySelector(".program-close")?.addEventListener("click", () => setProgramsMenu(false, true));
document.addEventListener("keydown", (event) => {
    if (!coursesContainer?.classList.contains("show")) return;

    if (event.key === "Escape") {
        event.preventDefault();
        setProgramsMenu(false, true);
        return;
    }

    if (event.key === "Tab") {
        const focusable = [...coursesContainer.querySelectorAll("a[href], button:not([disabled])")];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
        }
    }
});

function toggleImage(box) {
    const mapImage = box.querySelector(".map");
    const carImage = box.querySelector(".car");
    const cameraImage = box.querySelector(".camera");
    const cameraActiveImage = box.querySelector(".camera-active");
    const menuImage = box.querySelector(".menu");
    const menuActiveImage = box.querySelector(".menu-active");

    if (mapImage && carImage) {
        if (!model) return;

        if (mapImage.classList.contains("hidden")) {
            // Show the map image
            mapImage.classList.remove("hidden");
            carImage.classList.add("hidden");
            
            // Unlock the camera controls
            CamControls.enabled = true;
            CamControls.maxDistance = 30;
            CamControls.target.copy(model.position);
            followModel = true;
            
        } else {
            // Show the car image
            mapImage.classList.add("hidden");
            carImage.classList.remove("hidden");

            // Set the camera to the locked position
            CamControls.enabled = false;
            CamControls.maxDistance = 1000;
            camera.position.set(200, 400, 50); // Adjust these coordinates as needed
            CamControls.target.copy(new THREE.Vector3(200, 0, 50));
            followModel = false;
            
        }
    } 
    else if (cameraImage && cameraActiveImage) {
        // Toggle the camera icon
        if (cameraImage.classList.contains("hidden")) {
            // Deactivate camera
            cameraImage.classList.remove("hidden");
            cameraActiveImage.classList.add("hidden");

            // Additional logic for deactivating the camera
            CamControls.enabled = true;
            CamControls.enablePan = false;
            CamControls.maxDistance = 40;
            CamControls.minDistance = 5;
            followModel = true;

            // Ensure the right-click icon is hidden
            if (rightClickIcon) {
                rightClickIcon.style.display = "none";
            }
        } else {
            // Activate camera
            cameraImage.classList.add("hidden");
            cameraActiveImage.classList.remove("hidden");

            // Additional logic for activating the camera
            CamControls.enabled = true;
            CamControls.enablePan = true;
            CamControls.maxDistance = 1000;
            CamControls.minDistance = 0;
            followModel = false;

            // Show the right-click icon
            if (rightClickIcon) {
                rightClickIcon.style.display = "flex";
            }
        }
    } 
    else if (menuImage && menuActiveImage) {
        setProgramsMenu(programMenuButton.getAttribute("aria-expanded") !== "true");
    }

    const activeIcon = box.querySelector(
        ".car:not(.hidden), .camera-active:not(.hidden), .menu-active:not(.hidden)"
    );
    box.setAttribute("aria-pressed", String(Boolean(activeIcon)));
}

// Add event listener for the toggle
document.querySelectorAll(".box").forEach((box) => {
    box.addEventListener("click", () => toggleImage(box));
});

function updateGates(open) {
    const leftGateTargetRotation = open ? Math.PI / 2 : 0; // Target rotation for the left gate (45 degrees for open, 0 for closed)
    const rightGateTargetRotation = open ? -Math.PI / 2 : 0; // Target rotation for the right gate (-45 degrees for open, 0 for closed)

    const rotationSpeed = 0.02; // Speed of gate animation

    function animateGates() {
        let gatesAreAtTarget = true;

        if (open) {
            if (leftGate.rotation.y < leftGateTargetRotation) {
                leftGate.rotation.y += rotationSpeed;
                gatesAreAtTarget = false;
            }
            if (rightGate.rotation.y > rightGateTargetRotation) {
                rightGate.rotation.y -= rotationSpeed;
                gatesAreAtTarget = false;
            }
        } else {
            if (leftGate.rotation.y > leftGateTargetRotation) {
                leftGate.rotation.y -= rotationSpeed;
                gatesAreAtTarget = false;
            }
            if (rightGate.rotation.y < rightGateTargetRotation) {
                rightGate.rotation.y += rotationSpeed;
                gatesAreAtTarget = false;
            }
        }

        if (!gatesAreAtTarget) {
            requestAnimationFrame(animateGates);
        }
    }

    animateGates();
}

// Check if the car is in range of the gates
function isCarInRange() {
    const gatePosition = new THREE.Vector3();
    const carPosition = new THREE.Vector3();

    if (leftGate) leftGate.getWorldPosition(gatePosition);
    if (model) model.getWorldPosition(carPosition);

    const distance = gatePosition.distanceTo(carPosition);
    return distance < 10; // Adjust the range threshold as needed
}

function animate() {

    requestAnimationFrame(animate);

    const carInRange = isCarInRange();
    updateGates(carInRange);

    if (followModel && model) {
        CamControls.target.copy(model.position);
    }
   
    // Check key presses and adjust wheel rotation
    const wheelTurnAngle = 0.02; // Adjust the rotation step size
    if (model) {
        //camera follow
        

        // Check if the user is pressing the keys
        if (keyState.d && keyState.w) {
            model.rotation.y -= turnSpeed;  // Turn left
        }
        if (keyState.a && keyState.w) {
            model.rotation.y += turnSpeed;  // Turn right
        }
        if (keyState.a && keyState.s) {
            model.rotation.y -= turnSpeed;  // Turn right
        }
        if (keyState.d && keyState.s) {
            model.rotation.y += turnSpeed;  // Turn left
        }

        // Move the car based on its local direction
        const forwardVector = new THREE.Vector3(3, 0, 0); // Local forward direction
        forwardVector.applyQuaternion(model.quaternion); // Apply car's current rotation

        if (keyState.w) {  // Move forward
            model.position.add(forwardVector.multiplyScalar(moveSpeed));
        }
        if (keyState.s) {  // Move backward
            model.position.add(forwardVector.multiplyScalar(-moveSpeed));
        }
    }
    if (frontLeftWheel && frontRightWheel) {
    
        if (keyState.d) {
            // Turn wheels left
            if (frontLeftWheel.rotation.z < maxTurnAngle) {
                frontLeftWheel.rotation.z += wheelTurnAngle;
                frontRightWheel.rotation.z += wheelTurnAngle;
                frontLeftWheel.position.x -= wheelTurnAngle;
                frontRightWheel.position.x += wheelTurnAngle;
            }
        }
        if (keyState.a) {
            // Turn wheels right
            if (frontLeftWheel.rotation.z > (maxTurnAngle - 0.7)) {
                frontLeftWheel.rotation.z -= wheelTurnAngle;
                frontRightWheel.rotation.z -= wheelTurnAngle;
                frontLeftWheel.position.x += wheelTurnAngle;
                frontRightWheel.position.x -= wheelTurnAngle;
            }
        }
    }
    CamControls.update(); 
    renderer.render(scene, camera);
}
animate();
