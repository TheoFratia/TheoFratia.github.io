import assert from "node:assert/strict";
import { test } from "node:test";

import { createForceGraph } from "../src/utils/forceGraph.js";

const build = (width = 900, height = 480) => {
  const nodes = Array.from({ length: 33 }, (_, i) => ({ id: i, radius: i < 15 ? 22 : 8 }));
  const links = nodes.slice(15).flatMap(({ id }) => [[id % 15, id], [(id * 7) % 15, id]]);
  const graph = createForceGraph(nodes, links);
  graph.resize(width, height);
  graph.scatter();
  return graph;
};
const settle = (graph) => {
  let seconds = 0;
  while (graph.update(1 / 60) && seconds < 30) seconds += 1 / 60;
  return seconds;
};

for (const [width, height] of [[900, 480], [326, 440]])
  test(`le graphe se stabilise dans son cadre (${width} × ${height})`, () => {
    const graph = build(width, height);
    const seconds = settle(graph);
    assert.ok(seconds < 12, `${seconds} s`);
    for (const { x, y, radius } of graph.nodes) {
      assert.ok(x >= radius && x <= width - radius, `x ${x}`);
      assert.ok(y >= radius && y <= height - radius, `y ${y}`);
    }
  });

test("aucun point n'en recouvre un autre au repos", () => {
  const graph = build();
  settle(graph);
  graph.nodes.forEach((a, i) =>
    graph.nodes.slice(i + 1).forEach((b) => {
      const gap = Math.hypot(a.x - b.x, a.y - b.y) - a.radius - b.radius;
      assert.ok(gap > 0, `${a.id} et ${b.id} : ${gap.toFixed(1)}`);
    })
  );
});

test("un point tenu ne bouge pas et garde le graphe éveillé", () => {
  const graph = build();
  settle(graph);
  Object.assign(graph.nodes[0], { held: true, x: 100, y: 100 });
  assert.equal(graph.update(1 / 60), true);
  assert.deepEqual([graph.nodes[0].x, graph.nodes[0].y], [100, 100]);
});
