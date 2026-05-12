export function LightingLayer(scene) {
  const ambientLight = new THREE.AmbientLight(0x4466aa, 0.5);
  scene.add(ambientLight);
  
  const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
  sunLight.position.set(5, 3, 5);
  scene.add(sunLight);
}
