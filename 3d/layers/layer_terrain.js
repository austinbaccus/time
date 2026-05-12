export function TerrainLayer(scene) {
  const radius = 1.002;
  const canvasSize = 2048;

  const canvas = document.createElement('canvas');
  canvas.width = canvasSize;
  canvas.height = canvasSize / 2;
  const ctx = canvas.getContext('2d');

  const texture = new THREE.CanvasTexture(canvas);
  const geometry = new THREE.SphereGeometry(radius, 128, 64);
  const material = new THREE.MeshPhongMaterial({
    map: texture,
    transparent: true,
    depthWrite: false
  });
  const mesh = new THREE.Mesh(geometry, material);

  fetchCoastlines(0).then(geojson => {
    drawCoastlines(ctx, geojson, canvasSize);
    texture.needsUpdate = true;
  });

  return mesh;
}

async function fetchCoastlines(timeInMa) {
  const url = `https://gws.gplates.org/reconstruct/coastlines/?time=${timeInMa}&model=ZAHIROVIC2022`;
  const response = await fetch(url);
  return response.json();
}

function drawCoastlines(ctx, geojson, canvasSize) {
  const w = canvasSize;
  const h = canvasSize / 2;

  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = '#2d8a4e';

  for (const feature of geojson.features) {
    const { type, coordinates } = feature.geometry;
    const polygons = type === 'MultiPolygon' ? coordinates : [coordinates];

    for (const polygon of polygons) {
      ctx.beginPath();
      for (const ring of polygon) {
        for (let i = 0; i < ring.length; i++) {
          const [lon, lat] = ring[i];
          const x = ((lon + 180) / 360) * w;
          const y = ((90 - lat) / 180) * h;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
      }
      ctx.fill();
    }
  }
}
