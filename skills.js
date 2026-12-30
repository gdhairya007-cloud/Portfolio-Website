// The ordinary list is built by app.js and stays available without the physics UI.
(() => {
  const view = $(".skill-view");
  const playground = $("#playground");
  const list = $("#skill-list");
  const tabs = $(".skill-tabs");
  const field = $(".skill-field");
  const layer = $(".skill-nodes");
  const lines = $(".constellation");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const groups = profile.skills.map(([name, skills]) => ({name, skills, lit:new Set()}));
  if (!groups.length) return;

  let group = groups[0], nodes = [], edges = [], drag = null;
  let width = 0, height = 0, frame = 0, last = 0;
  let visible = false, floating = false;

  const clamp = (v, min, max) => Math.max(min, Math.min(v, max));
  const svgNS = "http://www.w3.org/2000/svg";
  const badge = () => {
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox","0 0 24 24");
    svg.setAttribute("aria-hidden","true");
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", [
      "M8 6 2 12l6 6m8-12 6 6-6 6M14 3l-4 18",
      "M5 5h14v14H5zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3M9 9h6v6H9z",
      "M3 3h13v7H3zM3 14h7v7H3zM14 14l8 3-4 1-1 4z",
      "M3 20V4m0 16h18M7 15l5-6 4 3 5-7",
      "M3 8l9-5 9 5-9 5zM3 12l9 5 9-5M3 16l9 5 9-5"
    ][groups.indexOf(group)] || "M4 12h16M12 4v16");
    svg.append(path);
    return svg;
  };

  for (let i=0; i<42; i++) {
    const star = icon("star");
    star.style.left = (2 + i*37.8 % 96) + "%";
    star.style.top = (4 + i*i*13.55 % 90) + "%";
    $(".stars").append(star);
  }

  function updateScore() {
    const complete = group.lit.size === nodes.length;
    $("#score").textContent = group.lit.size + " / " + nodes.length + (complete ? " · All lit!" : " lit");
    field.classList.toggle("complete", complete);
    for (const n of nodes) n.el.setAttribute("aria-pressed", String(group.lit.has(n.label)));
    for (const {a,b,line} of edges) {
      line.classList.toggle("lit", group.lit.has(a.label) && group.lit.has(b.label));
    }
  }

  function light(n, toggle = false) {
    if (toggle && group.lit.has(n.label)) group.lit.delete(n.label);
    else group.lit.add(n.label);
    updateScore();
  }

  function draw() {
    for (const n of nodes) {
      n.el.style.transform = "translate(" + (n.x - n.w/2) + "px," + (n.y - n.h/2) + "px)";
    }
    for (const edge of edges) {
      const {a,b,line} = edge;
      line.setAttribute("x1",a.x);
      line.setAttribute("y1",a.y);
      line.setAttribute("x2",b.x);
      line.setAttribute("y2",b.y);
    }
  }

  // Keep the labels readable on small screens by measuring them before placing them.
  function layout() {
    if (playground.hidden || !nodes.length) return;
    drag = null;
    width = field.clientWidth;
    if (!width) return;
    for (const n of nodes) {
      n.w = n.el.offsetWidth;
      n.h = n.el.offsetHeight;
    }
    const widest = Math.max(...nodes.map(n => n.w));
    const columns = Math.max(1, Math.min(Math.ceil(nodes.length/2), Math.floor(width/(widest+(width < 500 ? 15 : 24)))));
    const rows = Math.ceil(nodes.length/columns);
    const preferred = width > 700 ? clamp(window.innerHeight-484, 240, 340) : 282;
    height = Math.max(preferred, rows * (columns === 1 ? 59 : 84) + 24);
    field.style.height = height + "px";
    const spacing = height / rows;
    const rowSize = Math.ceil(nodes.length/rows);
    edges = [];
    lines.replaceChildren();
    function connect(a,b) {
      if (!a || !b) return;
      const line = document.createElementNS(svgNS,"line");
      lines.append(line);
      edges.push({a,b,line});
    }
    nodes.forEach((n,i) => {
      const row = Math.floor(i/rowSize), col = i % rowSize;
      const count = Math.min(rowSize, nodes.length-row*rowSize);
      const step = width/count;
      const offset = (row % 2 ? 1 : -1) * Math.min(step * .12, (step-n.w-24)*.46);
      n.homeX = n.x = (col+.5)*step + offset;
      n.homeY = n.y = (row+.5)*spacing + (columns===1 ? 0 : Math.cos(i*2.5) * spacing*.17);
      n.vx = n.vy = 0;
      if (col) connect(nodes[i-1],n);
      if (row) {
        connect(nodes[i-rowSize],n);
        const neighbor = col + (row % 2 ? 1 : -1);
        if (neighbor >= 0 && neighbor < rowSize) connect(nodes[(row-1)*rowSize+neighbor],n);
      }
    });
    updateScore();
    draw();
    if (floating) pulse();
  }

  function bounds(n) {
    for (const key of ["x","y"]) {
      const padding = (key === "x" ? n.w : n.h)/2+7;
      const pos = clamp(n[key], padding, (key === "x" ? width : height)-padding);
      if (pos !== n[key]) {
        n[key] = pos;
        n["v"+key] *= floating ? -1 : -.64;
      }
    }
  }

  // Separate colliding label boxes along their shallowest axis. The held one stays under the pointer.
  function collide(a,b) {
    const dx = (a.w+b.w)/2+7-Math.abs(a.x-b.x);
    const dy = (a.h+b.h)/2+6-Math.abs(a.y-b.y);
    if (dx<=0 || dy<=0) return;
    const key = dx < dy ? "x" : "y";
    const v = "v"+key;
    const sign = a[key] < b[key] ? -1 : 1;
    const overlap = Math.min(dx,dy)*sign;
    const impulse = Math.min(0, (a[v]-b[v])*sign)*sign;
    if (drag?.node !== a) {
      a[key] += overlap*(drag?.node === b ? 1 : .5);
      a[v] -= impulse;
    }
    if (drag?.node !== b) {
      b[key] -= overlap*(drag?.node === a ? 1 : .5);
      b[v] += impulse;
    }
  }

  function tick(time) {
    frame = 0;
    if (!visible || playground.hidden || document.hidden) return;
    const dt = Math.min((time-last)/1000, .032);
    last = time;
    let moving = floating || !!drag;
    for (const n of nodes) {
      if (n === drag?.node) continue;
      if (!floating) {
        const decay = Math.exp(-5*dt);
        n.vx = (n.vx + (n.homeX-n.x)*24*dt)*decay;
        n.vy = (n.vy + (n.homeY-n.y)*24*dt)*decay;
      }
      n.x += n.vx*dt;
      n.y += n.vy*dt;
    }
    for (let i=0; i<nodes.length; i++) {
      for (let j=i+1; j<nodes.length; j++) collide(nodes[i],nodes[j]);
    }
    for (const n of nodes) {
      bounds(n);
      if (Math.abs(n.vx)+Math.abs(n.vy)+Math.abs(n.x-n.homeX)+Math.abs(n.y-n.homeY) > .35) moving = true;
    }
    draw();
    if (moving) frame = requestAnimationFrame(tick);
  }
  function start() {
    if (frame || !visible || playground.hidden || document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function pulse() {
    if (reduced.matches && !floating) {
      // A user-triggered pulse in reduced-motion mode gives a new static arrangement.
      nodes.push(nodes.shift());
      layout();
      return;
    }
    for (const n of nodes) {
      const angle = Math.atan2(n.y-height/2,n.x-width/2) + Math.random()*.7-.35;
      const speed = floating ? 65+Math.random()*36 : 275+Math.random()*190;
      n.vx = Math.cos(angle)*speed;
      n.vy = Math.sin(angle)*speed;
    }
    start();
  }

  function makeNode(label) {
    const el = element("button","skill-node",label);
    el.prepend(badge());
    layer.append(el);
    const n = {label,el};
    let tossed = false;
    el.onclick = e => {
      if (!tossed || e.detail===0) light(n,true);
      tossed = false;
    };
    el.onpointerdown = e => {
      if (e.button !== 0 || drag) return;
      tossed = false;
      el.setPointerCapture(e.pointerId);
      drag = {node:n, id:e.pointerId, px:e.clientX, py:e.clientY, time:e.timeStamp, x:n.x, y:n.y};
      n.vx = n.vy = 0;
    };
    el.onpointermove = e => {
      if (drag?.id !== e.pointerId || drag.node !== n) return;
      const dx = e.clientX-drag.px, dy = e.clientY-drag.py;
      if (!tossed && Math.hypot(dx,dy)<5) return;
      if (!tossed) light(n);
      tossed = true;
      const dt = Math.max(8, e.timeStamp-drag.time);
      const speed = floating ? 250 : 1100;
      n.vx = clamp((drag.x+dx-n.x)*1000/dt,-speed,speed);
      n.vy = clamp((drag.y+dy-n.y)*1000/dt,-speed,speed);
      n.x = drag.x+dx;
      n.y = drag.y+dy;
      drag.time = e.timeStamp;
      bounds(n);
      start();
    };
    el.onlostpointercapture = e => {
      if (drag?.id !== e.pointerId || drag.node !== n) return;
      if (!tossed || e.timeStamp-drag.time>100) n.vx = n.vy = 0;
      drag = null;
      if (reduced.matches && !floating) layout();
      else start();
    };
    return n;
  }

  function select(next) {
    group = next;
    layer.replaceChildren();
    nodes = group.skills.map(makeNode);
    for (const g of groups) g.tab.setAttribute("aria-pressed", String(g===group));
    field.setAttribute("aria-label",group.name+" skills");
    layout();
  }
  for (const g of groups) {
    g.tab = element("button","",g.name);
    g.tab.onclick = () => select(g);
    tabs.append(g.tab);
  }
  function setView(play) {
    list.hidden = play;
    playground.hidden = !play;
    for (const button of view.children) {
      const target = document.getElementById(button.getAttribute("aria-controls"));
      button.setAttribute("aria-pressed",String(!target.hidden));
    }
    if (play) layout();
  }
  for (const button of view.children) button.onclick = () => setView(button.getAttribute("aria-controls")==="playground");
  $("#pulse").onclick = pulse;
  $("#float").onclick = () => {
    floating = !floating;
    $("#float").setAttribute("aria-pressed",String(floating));
    if (floating) pulse();
    else if (reduced.matches) layout();
    else start();
  };
  $("#reset-skills").onclick = () => {
    floating = false;
    $("#float").setAttribute("aria-pressed","false");
    group.lit.clear();
    select(group);
  };
  view.hidden = false;
  select(group);
  setView(true);
  new ResizeObserver(() => {
    if (field.clientWidth !== width) layout();
  }).observe(field);
  document.fonts.ready.then(() => {
    layout();
    // Web fonts can change the height of sections above a direct Skills link.
    if (location.hash === "#skills") $("#skills").scrollIntoView({behavior:"instant"});
  });
  new IntersectionObserver(([event]) => {
    visible = event.isIntersecting;
    if (visible) start();
  }).observe(field);
  document.addEventListener("visibilitychange",start);
})();
