import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87CEEB); // 天空蓝
scene.fog = new THREE.Fog(0x87CEEB, 10, RENDER_DISTANCE);
camera.position.set(0, 20, 0);
const mainMenu = document.getElementById('main-menu');
document.getElementById('play-button').addEventListener('click', () => {
    mainMenu.style.display = 'none';
    controls.lock();
});
const controls = new PointerLockControls(camera, document.body);
scene.add(controls.getObject());
const world = new World(scene);
