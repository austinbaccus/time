export function SphereLayer(scene) {
  const sphereGeometry = new THREE.SphereGeometry(1, 128, 64);
  const sphereMaterial = new THREE.MeshPhongMaterial({
    color: 0x2266cc,
    shininess: 30
  });
  
  const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
  sphere.rotation.x = 0.3;
  return sphere;
}
