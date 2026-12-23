const PATIENCE = 3000; // millisecondes

/**
 * Compile les matières en arrière-plan, sans bloquer la page. Équivalent de
 * `gl.compileAsync`, qui échoue sans prévenir si une matière est libérée
 * pendant l'attente. Au bout de quelques secondes on affiche quand même :
 * mieux vaut une image saccadée qu'une scène qui n'apparaît jamais.
 */
export const prepareRender = (gl, object, camera, scene) => {
  const waiting = gl.compile(object, camera, scene);
  const start = performance.now();
  return new Promise((resolve) => {
    const check = () => {
      for (const material of waiting) {
        const { currentProgram } = gl.properties.get(material);
        if (!currentProgram || currentProgram.isReady()) waiting.delete(material);
      }
      if (!waiting.size || performance.now() - start > PATIENCE) resolve();
      else setTimeout(check, 10);
    };
    // Laisse au pilote graphique le temps de lancer la compilation
    setTimeout(check, 10);
  });
};
