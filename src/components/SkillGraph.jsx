import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { skills } from "../constants";
import { projectsUsing } from "../constants/projects";
import { createForceGraph } from "../utils/forceGraph";
import { prefersReducedMotion } from "../utils/motion";
import { techUrl } from "./TechLink";

const COLORS = { Mobile: "#2b77e7", Jeux: "#7a5cff", Web: "#00a7dd" };
const NAVY = "#1D2235";
// Utilisés partout : reliés à tout, ils cacheraient les vrais liens
const EVERYWHERE = ["Git", "GitHub"];

const buildGraph = (compact) => {
  const shown = skills.filter(({ name }) => !EVERYWHERE.includes(name));
  const links = shown.flatMap(({ name }) =>
    projectsUsing(name).map(({ slug }) => [name, slug])
  );
  const linked = [...new Set(shown.flatMap(({ name }) => projectsUsing(name)))];
  return createForceGraph(
    [
      ...linked.map(({ slug, name, category }) => ({
        id: slug, name, category, radius: compact ? 6 : 8,
        // Largeur approchée du nom ; sur téléphone il n'est pas affiché
        labelWidth: compact ? 0 : name.length * 6.9 + 10,
      })),
      ...shown.map(({ name, imageUrl }) => {
        const icon = new Image();
        icon.src = imageUrl;
        return { id: name, name, icon, radius: compact ? 17 : 25 };
      }),
    ],
    links
  );
};

const draw = (ctx, graph, focus, time, compact) => {
  const { width, height, nodes, edges } = graph;
  const near = focus && graph.neighbours(focus);
  const isLit = (node) => !focus || node === focus || near.has(node);
  ctx.clearRect(0, 0, width, height);
  ctx.lineCap = "round";

  for (const { a, b } of edges) {
    const active = focus && (a === focus || b === focus);
    ctx.globalAlpha = focus ? (active ? 1 : 0.15) : 0.6;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = active ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
    if (!active) continue;
    // Impulsions qui partent du point choisi vers ce à quoi il est relié
    const [from, to] = a === focus ? [a, b] : [b, a];
    const t = (time * 0.9) % 1;
    ctx.fillStyle = "#0a4fd0";
    ctx.globalAlpha = Math.sin(t * Math.PI);
    ctx.beginPath();
    ctx.arc(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t, 3.5, 0, 7);
    ctx.fill();
  }

  for (const node of nodes) {
    const { x, y, radius, icon, category, name } = node;
    const grown = radius * (node === focus ? 1.18 : 1);
    ctx.globalAlpha = isLit(node) ? 1 : 0.28;
    ctx.fillStyle = icon ? "#ffffff" : COLORS[category];
    ctx.shadowColor = "rgb(20 60 140 / 25%)";
    ctx.shadowBlur = icon ? 14 : 6;
    ctx.shadowOffsetY = 3;
    ctx.beginPath();
    ctx.arc(x, y, grown, 0, 7);
    ctx.fill();
    ctx.shadowColor = "transparent";
    if (icon?.complete && icon.naturalWidth) {
      const box = grown * 1.15;
      const ratio = icon.naturalWidth / icon.naturalHeight || 1;
      const [w, h] = ratio > 1 ? [box, box / ratio] : [box * ratio, box];
      ctx.drawImage(icon, x - w / 2, y - h / 2, w, h);
    } else if (!icon) {
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#ffffff";
      ctx.stroke();
    }
    // Sur téléphone, seuls les noms utiles sont affichés, faute de place
    if (icon ? node === focus || near?.has(node) : focus ? isLit(node) : !compact) {
      ctx.font = `600 ${compact ? 11 : 12.5}px "Work Sans", sans-serif`;
      ctx.textAlign = "center";
      const half = ctx.measureText(name).width / 2 + 4;
      const tx = Math.min(Math.max(x, half), width - half);
      const ty = y + grown + (compact ? 12 : 15);
      ctx.lineWidth = 4;
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgb(214 233 255 / 85%)";
      ctx.strokeText(name, tx, ty);
      ctx.fillStyle = NAVY;
      ctx.fillText(name, tx, ty);
    }
  }
  ctx.globalAlpha = 1;
};

/** Ce que le graphe montre, en texte et en liens. */
const Caption = ({ node, graph }) => {
  if (!node)
    return <p className='text-slate-500'>Choisissez un point pour voir ses liens, ou attrapez-le pour le déplacer.</p>;
  const near = [...graph.neighbours(node)];
  return (
    <div className='flex flex-wrap items-center gap-2'>
      <Link
        to={node.icon ? techUrl(node.name) : `/projects/${node.id}`}
        className='mr-1 font-semibold text-blue-500 hover:underline'
      >
        {node.name}
      </Link>
      {near.map(({ id, name, icon }) => (
        <Link
          key={id}
          to={icon ? techUrl(name) : `/projects/${id}`}
          className='rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 transition-colors hover:bg-blue-500 hover:text-white'
        >
          {name}
        </Link>
      ))}
    </div>
  );
};

/** Compétences et projets reliés entre eux, à attraper et à lancer. */
const SkillGraph = () => {
  const canvasRef = useRef(null);
  const graphRef = useRef(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const compact = canvas.clientWidth < 640;
    const graph = (graphRef.current = buildGraph(compact));
    const reduced = prefersReducedMotion();
    let frame = 0;
    let last = 0;
    let onScreen = false;
    let deployed = false;
    let hovered = null;
    let pinned = null;
    let grab = null;

    const render = (time) => {
      const awake = graph.update((time - last) / 1000);
      last = time;
      const focus = grab?.node ?? hovered ?? pinned;
      draw(ctx, graph, focus, time / 1000, compact);
      // Au repos et sans rien à animer, plus aucun calcul
      frame = onScreen && (awake || (focus && !reduced)) ? requestAnimationFrame(render) : 0;
    };
    const wake = () => {
      if (frame || !onScreen) return;
      last = performance.now();
      frame = requestAnimationFrame(render);
    };

    const resize = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = canvas;
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = clientWidth * dpr;
      canvas.height = clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      graph.resize(clientWidth, clientHeight);
      if (!deployed) graph.scatter();
      wake();
    });
    resize.observe(canvas);

    // Le graphe ne se déploie qu'une fois visible, et se met en pause ensuite
    const visibility = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        onScreen = isIntersecting;
        if (onScreen && !deployed) {
          deployed = true;
          graph.scatter();
          if (reduced) for (let i = 0; i < 900; i++) graph.update(1 / 60);
        }
        wake();
      },
      { threshold: 0.25 }
    );
    visibility.observe(canvas);
    graph.nodes.forEach(({ icon }) => icon?.addEventListener("load", wake));

    const locate = (e) => {
      const { left, top } = canvas.getBoundingClientRect();
      return [e.clientX - left, e.clientY - top];
    };
    const onDown = (e) => {
      const [x, y] = locate(e);
      const node = graph.at(x, y);
      if (!node) {
        pinned = null;
        setSelected(null);
        return wake();
      }
      canvas.setPointerCapture(e.pointerId);
      node.held = true;
      grab = { node, x, y, time: e.timeStamp };
      pinned = node;
      setSelected(node);
      graph.reheat(0.3);
      wake();
    };
    const onMove = (e) => {
      const [x, y] = locate(e);
      if (grab) {
        const dt = Math.max(e.timeStamp - grab.time, 8) / 1000;
        grab.vx = (x - grab.x) / dt;
        grab.vy = (y - grab.y) / dt;
        Object.assign(grab, { x, y, time: e.timeStamp });
        grab.node.x = Math.min(Math.max(x, 12), graph.width - 12);
        grab.node.y = Math.min(Math.max(y, 12), graph.height - 12);
        graph.reheat(0.55);
      } else {
        hovered = e.pointerType === "mouse" ? graph.at(x, y, 6) ?? null : null;
        canvas.style.cursor = hovered ? "grab" : "";
      }
      wake();
    };
    const onUp = (e) => {
      if (!grab) return;
      const { node, vx = 0, vy = 0, time } = grab;
      node.held = false;
      // Lancé, il garde son élan
      if (e.timeStamp - time < 80) {
        const speed = Math.min(1, 1400 / (Math.hypot(vx, vy) || 1));
        node.vx = vx * speed;
        node.vy = vy * speed;
      }
      grab = null;
      wake();
    };
    const onLeave = () => {
      hovered = null;
      wake();
    };

    const events = {
      pointerdown: onDown, pointermove: onMove, pointerup: onUp,
      pointercancel: onUp, pointerleave: onLeave,
    };
    Object.entries(events).forEach(([name, handler]) => canvas.addEventListener(name, handler));
    return () => {
      cancelAnimationFrame(frame);
      onScreen = false;
      resize.disconnect();
      visibility.disconnect();
      Object.entries(events).forEach(([name, handler]) => canvas.removeEventListener(name, handler));
    };
  }, []);

  return (
    <div className='mt-6'>
      <canvas
        ref={canvasRef}
        role='img'
        aria-label='Graphe reliant chaque technologie aux projets qui l’utilisent. Les mêmes liens figurent dans la liste ci-dessous.'
        className='skill-graph block h-[440px] w-full rounded-2xl sm:h-[500px]'
      />
      <div className='mt-4 flex min-h-[64px] flex-wrap items-start justify-between gap-x-8 gap-y-3'>
        <div className='flex-1 basis-72' aria-live='polite'>
          <Caption node={selected} graph={graphRef.current} />
        </div>
        <ul className='flex gap-4 text-sm text-slate-600'>
          {Object.entries(COLORS).map(([category, color]) => (
            <li key={category} className='flex items-center gap-1.5'>
              <span className='h-2.5 w-2.5 rounded-full' style={{ background: color }} />
              {category === "Jeux" ? "Jeux vidéo" : category}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SkillGraph;
