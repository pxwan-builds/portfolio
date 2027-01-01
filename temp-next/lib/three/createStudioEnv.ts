import * as THREE from "three";

/**
 * Generates a procedural studio reflection environment map using PMREMGenerator
 * so chrome, brushed metal, and dark glass materials have realistic reflections
 * with zero external HDR asset downloads.
 */
export function createStudioEnvironment(
  renderer: THREE.WebGLRenderer
): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x040406);

  // Overhead studio softbox
  const topStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 3),
    new THREE.MeshBasicMaterial({ color: 0xf5f5f7, side: THREE.DoubleSide })
  );
  topStrip.position.set(0, 7, 0);
  topStrip.rotation.x = Math.PI / 2;
  envScene.add(topStrip);

  // Cool silver side strip
  const leftStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(2.5, 10),
    new THREE.MeshBasicMaterial({ color: 0xc4c9d4, side: THREE.DoubleSide })
  );
  leftStrip.position.set(-7, 1.5, 2);
  leftStrip.rotation.y = Math.PI / 2;
  envScene.add(leftStrip);

  // Subtle warm vermilion rim accent
  const rightAccent = new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, 8),
    new THREE.MeshBasicMaterial({ color: 0xff4d2e, side: THREE.DoubleSide })
  );
  rightAccent.position.set(7.5, 0.5, -2.5);
  rightAccent.rotation.y = -Math.PI / 2;
  envScene.add(rightAccent);

  // Lower graphite bounce
  const floorBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.MeshBasicMaterial({ color: 0x16181f, side: THREE.DoubleSide })
  );
  floorBounce.position.set(0, -6, 0);
  floorBounce.rotation.x = -Math.PI / 2;
  envScene.add(floorBounce);

  const renderTarget = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();

  return renderTarget.texture;
}
