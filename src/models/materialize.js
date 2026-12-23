import { Color, ShaderMaterial, SkinnedMesh, BufferGeometry } from "three";

const CYAN = new Color("#00c6ff");

// Bruit bon marché : donne un front irrégulier plutôt qu'une ligne droite
const HASH = `
  float hash(vec3 p) {
    p = fract(p * vec3(443.897, 441.423, 437.195));
    p += dot(p, p.yzx + 19.19);
    return fract((p.x + p.y) * p.z);
  }`;

/** Valeurs partagées par toutes les matières : une seule écriture par image. */
export const createReveal = () => ({
  assemble: { value: 0 }, // 0 → 1 : les particules rejoignent leur place
  solid: { value: 0 }, // 0 → 1 : la matière remplace les particules
  base: { value: 0 }, // hauteur des pieds
  time: { value: 0 },
  scale: { value: 1 }, // hauteur du canvas, pour la taille des particules
  glow: { value: CYAN },
});

/** Ajoute à une matière three.js un front lumineux qui la fait apparaître. */
export const revealMaterial = (material, reveal) => {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, {
      uSolid: reveal.solid,
      uBase: reveal.base,
      uGlow: reveal.glow,
    });
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vWorld;")
      .replace(
        "#include <project_vertex>",
        "#include <project_vertex>\nvWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;"
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uSolid;
        uniform float uBase;
        uniform vec3 uGlow;
        varying vec3 vWorld;
        ${HASH}`
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        float front = uSolid * 2.3 - (vWorld.y - uBase) - hash(floor(vWorld * 90.0)) * 0.13;
        if (front < 0.0) discard;
        totalEmissiveRadiance += uGlow * (1.0 - smoothstep(0.0, 0.2, front)) * 2.4;`
      );
  };
  material.needsUpdate = true;
};

const particleShader = {
  vertexShader: `
    #include <common>
    #include <skinning_pars_vertex>
    uniform float uAssemble, uSolid, uBase, uTime, uScale;
    varying vec3 vColor;
    varying float vAlpha;
    ${HASH}
    void main() {
      #include <skinbase_vertex>
      #include <begin_vertex>
      #include <skinning_vertex>
      vec3 goal = (modelMatrix * vec4(transformed, 1.0)).xyz;
      float tall = clamp((goal.y - uBase) / 1.9, 0.0, 1.0);
      float a = hash(position * 7.1), b = hash(position * 13.7), c = hash(position * 23.3);

      // Chaque particule part du bord du socle et monte en spirale jusqu'au
      // point du corps qu'elle doit former ; les pieds se forment en premier
      float t = clamp((uAssemble - tall * 0.42 - a * 0.16) / 0.42, 0.0, 1.0);
      float e = t * t * (3.0 - 2.0 * t);
      float angle = atan(goal.z, goal.x) - (1.0 - e) * (2.5 + b * 3.5) - (1.0 - e) * uTime * 0.6;
      float radius = mix(0.8 + c * 0.5, length(goal.xz), e) + sin(e * PI) * 0.22 * b;
      float y = mix(uBase + b * 0.12, goal.y, e * e);
      vec3 point = mix(vec3(cos(angle) * radius, y, sin(angle) * radius), goal, step(1.0, t));

      vec4 view = viewMatrix * vec4(point, 1.0);
      gl_Position = projectionMatrix * view;
      gl_PointSize = uScale * mix(0.013, 0.0075, e) * (0.6 + c * 0.8) / -view.z;

      vColor = c < 0.45 ? vec3(1.0) : c < 0.75 ? vec3(0.0, 0.56, 1.0) : vec3(0.02, 0.18, 0.8);
      float front = uSolid * 2.3 - (goal.y - uBase);
      vAlpha = smoothstep(0.0, 0.25, t) * (1.0 - smoothstep(0.0, 0.3, front));
    }`,
  fragmentShader: `
    varying vec3 vColor;
    varying float vAlpha;
    void main() {
      float d = length(gl_PointCoord - 0.5);
      float alpha = vAlpha * (1.0 - smoothstep(0.3, 0.5, d));
      if (alpha < 0.01) discard;
      gl_FragColor = vec4(vColor, alpha);
      #include <colorspace_fragment>
    }`,
};

export const particleMaterial = (reveal) =>
  new ShaderMaterial({
    ...particleShader,
    uniforms: {
      uAssemble: reveal.assemble,
      uSolid: reveal.solid,
      uBase: reveal.base,
      uTime: reveal.time,
      uScale: reveal.scale,
    },
    transparent: true,
    depthWrite: false,
  });

/**
 * Les sommets d'un modèle animé, dessinés comme des points. three.js ne sait
 * pas animer des points avec un squelette : on lui présente donc un
 * SkinnedMesh en lui demandant de dessiner des points à la place des faces.
 */
export const skinnedPoints = (mesh, material) => {
  const geometry = new BufferGeometry();
  for (const name of ["position", "skinIndex", "skinWeight"])
    geometry.setAttribute(name, mesh.geometry.getAttribute(name));
  const points = new SkinnedMesh(geometry, material);
  points.isMesh = false;
  points.isPoints = true;
  points.frustumCulled = false;
  points.renderOrder = 3;
  points.raycast = () => {};
  points.position.copy(mesh.position);
  points.quaternion.copy(mesh.quaternion);
  points.scale.copy(mesh.scale);
  points.bind(mesh.skeleton, mesh.bindMatrix);
  return points;
};
