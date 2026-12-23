/**
 * Graphe dirigé par des forces : les points se repoussent, les liens les
 * rapprochent, et l'ensemble se stabilise tout seul. Sans affichage, pour
 * pouvoir le tester.
 */
const REPULSION = 30000;
const LINK_STRENGTH = 13;
const GRAVITY = 7;
const LABEL_HEIGHT = 17;
const FRICTION = 5;
const COOLING = 0.45; // par seconde
const REST = 0.02; // en dessous, le graphe s'endort
const STEP = 1 / 120;

export const createForceGraph = (nodes, links) => {
  const graph = { nodes, links, heat: 1, width: 1, height: 1 };
  const byId = new Map(nodes.map((node) => [node.id, node]));
  graph.edges = links.map(([a, b]) => ({ a: byId.get(a), b: byId.get(b) }));

  /** Rassemble tout au centre : le graphe se déploie ensuite. */
  graph.scatter = () => {
    nodes.forEach((node, i) => {
      const angle = i * 2.39996; // angle d'or : répartition sans alignement
      const radius = 6 + Math.sqrt(i) * 9;
      node.x = graph.width / 2 + Math.cos(angle) * radius;
      node.y = graph.height / 2 + Math.sin(angle) * radius;
      node.vx = node.vy = 0;
    });
    graph.heat = 1;
  };

  graph.resize = (width, height) => {
    const [sx, sy] = [width / graph.width, height / graph.height];
    nodes.forEach((node) => {
      node.x *= sx;
      node.y *= sy;
    });
    Object.assign(graph, { width, height });
    graph.reheat(0.6);
  };

  graph.reheat = (heat = 0.5) => {
    graph.heat = Math.max(graph.heat, heat);
  };

  // Les noms sont écrits sous les points : ils s'écartent aussi, en hauteur
  const separateLabels = (a, b, dt) => {
    const half = ((a.labelWidth ?? a.radius * 2) + (b.labelWidth ?? b.radius * 2)) / 2;
    if (!(a.labelWidth || b.labelWidth) || Math.abs(b.x - a.x) > half) return;
    const [top, low] = a.y < b.y ? [a, b] : [b, a];
    const room = top.radius + (top.labelWidth ? LABEL_HEIGHT : 0) + low.radius + 3;
    const overlap = room - (low.y - top.y);
    if (overlap <= 0) return;
    top.vy -= overlap * 45 * dt;
    low.vy += overlap * 45 * dt;
  };

  const advance = (dt) => {
    const { width, height, heat } = graph;
    const spread = Math.sqrt((width * height) / 430000); // selon la place
    const push = REPULSION * spread * spread * heat;

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      // Le cadre est plus large que haut : on resserre surtout en hauteur
      a.vx += (width / 2 - a.x) * GRAVITY * (height / width) ** 2 * heat * dt;
      a.vy += (height / 2 - a.y) * GRAVITY * heat * dt;
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = b.x - a.x || 0.01;
        const dy = b.y - a.y || 0.01;
        const d = Math.hypot(dx, dy);
        const gap = a.radius + b.radius + 14;
        const force = (push / Math.max(d, 12)) * dt + (d < gap ? (gap - d) * 60 * dt : 0);
        const [fx, fy] = [(dx / d) * force, (dy / d) * force];
        a.vx -= fx;
        a.vy -= fy;
        b.vx += fx;
        b.vy += fy;
        separateLabels(a, b, dt);
      }
    }

    for (const { a, b } of graph.edges) {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 0.01;
      const force = (d - 78 * spread) * LINK_STRENGTH * heat * dt;
      const [fx, fy] = [(dx / d) * force, (dy / d) * force];
      a.vx += fx;
      a.vy += fy;
      b.vx -= fx;
      b.vy -= fy;
    }

    const slow = Math.exp(-FRICTION * dt);
    for (const node of nodes) {
      if (node.held) {
        node.vx = node.vy = 0;
        continue;
      }
      node.vx *= slow;
      node.vy *= slow;
      const margin = node.radius + 6;
      const foot = margin + (node.labelWidth ? LABEL_HEIGHT : 0);
      const side = Math.max(margin, (node.labelWidth ?? 0) / 2);
      node.x = Math.min(Math.max(node.x + node.vx * dt, side), width - side);
      node.y = Math.min(Math.max(node.y + node.vy * dt, margin), height - foot);
    }
    graph.heat *= Math.exp(-COOLING * dt);
  };

  let remainder = 0;
  /** Avance la simulation ; renvoie false quand elle est au repos. */
  graph.update = (delta) => {
    remainder += Math.min(delta, 0.05);
    while (remainder >= STEP) {
      advance(STEP);
      remainder -= STEP;
    }
    return graph.heat > REST || nodes.some((node) => node.held);
  };

  graph.at = (x, y, reach = 10) =>
    nodes.findLast((node) => Math.hypot(node.x - x, node.y - y) < node.radius + reach);

  graph.neighbours = (node) =>
    new Set(graph.edges.flatMap(({ a, b }) => (a === node ? [b] : b === node ? [a] : [])));

  return graph;
};
