/**
 * Goutte de couleur du menu. C'est un corps mou : une rangée de perles reliées
 * par la tension du liquide. Celles de devant sont attirées plus fort vers
 * l'onglet choisi, celles de derrière traînent ; entre les deux, la matière
 * s'étire et s'amincit, puis tout se rejoint et finit de clapoter.
 *
 * Aucune dépendance au navigateur, pour pouvoir la tester seule.
 */
const BEADS = 18;
const STEP = 1 / 240; // pas fixe : même mouvement à 60 ou 120 images/s
const TENSION = 420; // retient une perle à ses voisines
const PULL = { tail: 34, head: 300 }; // attraction vers l'onglet
const DRAG = { tail: 11, head: 24 };
const THINNEST = 0.2; // part de la hauteur qui reste au plus fin de l'étirement
const BULGE = 0.75; // renflement, en part de l'espace libre au-dessus de l'onglet
const MARGIN = 2; // pixels gardés entre la goutte et le bord du menu
const RIPPLE = 2; // pixels d'ondulation pendant le trajet

const mix = (a, b, t) => a + (b - a) * t;
const round = (n) => Math.round(n * 100) / 100;

export const createLiquid = () => {
  let target = null; // { left, width, top, height, room } ; room = largeur du menu
  let beads = [];
  let spacing = 0; // écart au repos entre deux perles
  let direction = 1;
  let remainder = 0;
  let moving = false;
  let phase = 0;

  const radius = () => target.height / 2;
  const goal = (i) =>
    target.left + radius() + ((target.width - target.height) * i) / (BEADS - 1);
  const restSpacing = () => (target.width - target.height) / (BEADS - 1);

  const settle = () => {
    beads = Array.from({ length: BEADS }, (_, i) => ({ x: goal(i), speed: 0 }));
    spacing = restSpacing();
    remainder = 0;
    moving = false;
  };

  const advance = () => {
    const forces = beads.map(({ x, speed }, i) => {
      // 0 pour la dernière perle, 1 pour celle qui mène
      const rank = direction > 0 ? i / (BEADS - 1) : 1 - i / (BEADS - 1);
      const lead = rank ** 1.6;
      let force =
        (goal(i) - x) * mix(PULL.tail, PULL.head, lead) -
        speed * mix(DRAG.tail, DRAG.head, lead);
      if (i > 0) force += (beads[i - 1].x + spacing - x) * TENSION;
      if (i < BEADS - 1) force += (beads[i + 1].x - spacing - x) * TENSION;
      return force;
    });
    beads.forEach((bead, i) => {
      bead.speed += forces[i] * STEP;
      bead.x += bead.speed * STEP;
      // La goutte s'écrase contre le bord du menu au lieu d'en sortir
      const edge = radius() + MARGIN;
      const packed = spacing * 0.5; // les perles se tassent sans se croiser
      const inside = Math.min(
        Math.max(bead.x, edge + i * packed),
        target.room - edge - (BEADS - 1 - i) * packed
      );
      if (inside !== bead.x) {
        bead.x = inside;
        bead.speed *= -0.25;
      }
    });
    phase += 16 * STEP;
    spacing += (restSpacing() - spacing) * (1 - Math.exp(-9 * STEP));
  };

  const isStill = () =>
    Math.abs(spacing - restSpacing()) < 0.01 &&
    beads.every(({ x, speed }, i) => Math.abs(goal(i) - x) < 0.05 && Math.abs(speed) < 1);

  return {
    /** Nouvel onglet. Même interrompue en route, la goutte garde son élan. */
    moveTo: (next) => {
      const start = !target;
      const from = target;
      target = next;
      if (start) return settle();
      const shift = next.left + next.width / 2 - (from.left + from.width / 2);
      if (shift) direction = Math.sign(shift);
      moving = true;
    },

    /** Place la goutte directement, sans animation. */
    snapTo: (next) => {
      target = next;
      settle();
    },

    /** Avance le temps ; renvoie faux une fois la goutte immobile. */
    update: (delta) => {
      if (!moving) return false;
      remainder += Math.min(delta, 0.05);
      while (remainder >= STEP) {
        advance();
        remainder -= STEP;
      }
      if (isStill()) settle();
      return moving;
    },

    /** Points du contour : position et demi-hauteur de chaque perle. */
    profile: () => {
      const r = radius();
      const gap = (i) => beads[i + 1].x - beads[i].x;
      let radii = beads.map((_, i) => {
        const around =
          i === 0 ? gap(0) : i === BEADS - 1 ? gap(BEADS - 2) : (gap(i - 1) + gap(i)) / 2;
        // Le volume se conserve : deux fois plus long, donc plus mince
        const stretch = Math.max(around, 0.5) / spacing;
        if (stretch < 1) return r + target.top * BULGE * Math.tanh((1 / stretch - 1) * 0.6);
        return r * (THINNEST + (1 - THINNEST) / stretch ** 1.3);
      });
      // La tension arrondit la surface : aucune bosse ne reste anguleuse
      for (let pass = 0; pass < 4; pass++)
        radii = radii.map((value, i) => {
          const before = radii[i - 1] ?? value;
          const after = radii[i + 1] ?? value;
          return (before + 2 * value + after) / 4;
        });
      return beads.map(({ x, speed }, i) => ({
        x,
        y: RIPPLE * Math.sin(phase - i * 0.5) * Math.min(Math.abs(speed) / 500, 1),
        r: radii[i],
      }));
    },

    /** Contour sous forme de tracé SVG, utilisable dans clip-path. */
    outline() {
      const points = this.profile();
      const middle = target.top + radius();
      const first = points[0];
      const last = points[BEADS - 1];
      // Courbe lisse passant par toutes les perles (Catmull-Rom)
      const edge = (list, side) =>
        list
          .slice(1)
          .map((point, i) => {
            const before = list[i - 1] ?? list[i];
            const from = list[i];
            const after = list[i + 2] ?? point;
            const y = (p) => middle + p.y + side * p.r;
            return `C${[
              from.x + (point.x - before.x) / 6, y(from) + (y(point) - y(before)) / 6,
              point.x - (after.x - from.x) / 6, y(point) - (y(after) - y(from)) / 6,
              point.x, y(point),
            ].map(round).join(" ")}`;
          })
          .join("");
      const cap = ({ x, y, r }, side) =>
        `A${round(r)} ${round(r)} 0 0 1 ${round(x)} ${round(middle + y + side * r)}`;
      return (
        `M${round(first.x)} ${round(middle + first.y - first.r)}` +
        edge(points, -1) +
        cap(last, 1) +
        edge([...points].reverse(), 1) +
        cap(first, -1) +
        "Z"
      );
    },
  };
};
