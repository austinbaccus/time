import { StarsLayer } from './layers/layer_stars.js';
import { CloudsLayer } from './layers/layer_clouds.js';
import { SphereLayer } from './layers/layer_sphere.js';
import { LightingLayer } from './layers/layer_lighting.js';
import { TerrainLayer } from './layers/layer_terrain.js';

// Scene setup
const canvas = document.getElementById('canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 3;

// Add layers
scene.add(StarsLayer(scene));
const sphere = SphereLayer(scene);
scene.add(sphere);
const terrain = TerrainLayer(scene);
scene.add(terrain);
const clouds = CloudsLayer(scene);
scene.add(clouds);
LightingLayer(scene);

// Mouse controls
let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };
let rotationVelocity = { x: 0, y: 0 };
let autoRotateSpeed = 0.001;
let targetRotationX = 0.3;
let targetRotationY = 0;

canvas.addEventListener('mousedown', (e) => {
  isDragging = true;
  previousMousePosition = { x: e.clientX, y: e.clientY };
  document.getElementById('info').style.opacity = '0';
});

canvas.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  const deltaX = e.clientX - previousMousePosition.x;
  const deltaY = e.clientY - previousMousePosition.y;
  rotationVelocity.y = deltaX * 0.005;
  rotationVelocity.x = deltaY * 0.005;
  targetRotationY += rotationVelocity.y;
  targetRotationX += rotationVelocity.x;
  targetRotationX = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, targetRotationX));
  previousMousePosition = { x: e.clientX, y: e.clientY };
});

canvas.addEventListener('mouseup', () => {
  isDragging = false;
});

canvas.addEventListener('touchstart', (e) => {
  isDragging = true;
  previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  document.getElementById('info').style.opacity = '0';
});

canvas.addEventListener('touchmove', (e) => {
  if (!isDragging) return;
  e.preventDefault();
  const deltaX = e.touches[0].clientX - previousMousePosition.x;
  const deltaY = e.touches[0].clientY - previousMousePosition.y;
  rotationVelocity.y = deltaX * 0.005;
  rotationVelocity.x = deltaY * 0.005;
  targetRotationY += rotationVelocity.y;
  targetRotationX += rotationVelocity.x;
  targetRotationX = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, targetRotationX));
  previousMousePosition = { x: e.touches[0].clientX, y: e.touches[0].clientY };
}, { passive: false });

canvas.addEventListener('touchend', () => {
  isDragging = false;
});

// Timeline slider
const timeSlider = document.getElementById('time-slider');
const timeLabel = document.getElementById('time-label');
const pauseBtn = document.getElementById('pause-btn');
let paused = false;

timeSlider.addEventListener('input', () => {
  const ma = parseInt(timeSlider.value);
  timeLabel.textContent = `${ma} Ma`;
  terrain.setTime(ma);
});

pauseBtn.addEventListener('click', () => {
  paused = !paused;
  pauseBtn.textContent = paused ? '▶' : '⏸';
});

// Pole labels
const poleNorth = document.getElementById('pole-north');
const poleSouth = document.getElementById('pole-south');
const northPos = new THREE.Vector3(0, 1.05, 0);
const southPos = new THREE.Vector3(0, -1.05, 0);

function updatePoleLabels() {
  const euler = new THREE.Euler(targetRotationX, targetRotationY, 0);
  const matrix = new THREE.Matrix4().makeRotationFromEuler(euler);

  for (const [basePos, el] of [[northPos, poleNorth], [southPos, poleSouth]]) {
    const pos = basePos.clone().applyMatrix4(matrix);
    const projected = pos.clone().project(camera);
    const x = (projected.x * 0.5 + 0.5) * window.innerWidth;
    const y = (-projected.y * 0.5 + 0.5) * window.innerHeight;
    const isBehind = pos.z < 0;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    el.style.opacity = isBehind ? '0' : '0.8';
  }
}

// Animation
let time = 0;

function animate() {
  requestAnimationFrame(animate);
  time += 0.01;
  
  if (!isDragging && !paused) {
    targetRotationY += autoRotateSpeed;
  }
  
  sphere.rotation.y = targetRotationY;
  sphere.rotation.x = targetRotationX;

  terrain.rotation.y = targetRotationY;
  terrain.rotation.x = targetRotationX;

  clouds.rotation.y = targetRotationY + time * 0.02;
  clouds.rotation.x = targetRotationX;
  
  updatePoleLabels();
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
