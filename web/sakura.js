(() => {
  const canvas = document.getElementById("garden");
  const ctx = canvas.getContext("2d");
  const bloomButton = document.getElementById("bloom");
  let w, h, dpr, time = 0, wind = 0, catAwakeUntil = 0, catStretchUntil = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pointer = { x: -1000, y: -1000 };
  const blossoms = [], petals = [], stars = [], fireflies = [];
  const rand = (a, b) => a + Math.random() * (b - a);
  const TAU = Math.PI * 2;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildGarden();
  }

  function buildGarden() {
    blossoms.length = 0; stars.length = 0;
    for (let i = 0; i < 145; i++) stars.push({ x: Math.random() * w, y: Math.random() * h, r: rand(.4, 1.5), p: rand(0, TAU) });
    fireflies.length = 0;
    for (let i = 0; i < 17; i++) fireflies.push({ x: w * rand(.61,.91), y: h * rand(.72,.91), p: rand(0,TAU), drift: rand(5,20), r: rand(1.2,2.4) });

    // Overlapping organic cloud shapes create a full, asymmetrical sakura crown.
    const clusters = [
      [.57,.28,.15,.16], [.68,.19,.17,.17], [.80,.20,.18,.16],
      [.91,.29,.13,.16], [.68,.36,.18,.15], [.83,.38,.18,.15],
      [.96,.40,.10,.13], [.77,.10,.13,.10]
    ];
    const count = Math.round(Math.min(330, Math.max(150, w * .19)));
    for (let i = 0; i < count; i++) {
      const c = clusters[Math.floor(Math.random() * clusters.length)];
      const a = Math.random() * TAU, radius = Math.sqrt(Math.random());
      const x = (c[0] + Math.cos(a) * c[2] * radius) * w + rand(-5,5);
      const y = (c[1] + Math.sin(a) * c[3] * radius) * h + rand(-5,5);
      blossoms.push({ x, y, r: rand(6.5, 11.5), rot: rand(0, TAU), phase: rand(0, TAU), depth: rand(.72,1.12) });
    }
  }

  function flower(x, y, r, rot, alpha = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = alpha;
    ctx.shadowBlur = r * 1.6; ctx.shadowColor = "rgba(255,123,183,.85)";
    for (let i = 0; i < 5; i++) {
      ctx.rotate(TAU / 5); ctx.beginPath(); ctx.ellipse(0, -r * .42, r * .31, r * .53, 0, 0, TAU);
      const g = ctx.createLinearGradient(0, -r, 0, r * .2);
      g.addColorStop(0, "rgba(255,232,245,.96)"); g.addColorStop(.55, "rgba(255,145,195,.86)"); g.addColorStop(1, "rgba(205,78,143,.58)");
      ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "rgba(255,224,241,.85)"; ctx.lineWidth = .7; ctx.stroke();
    }
    ctx.shadowBlur = r * .7; ctx.fillStyle = "#ffe1ac"; ctx.beginPath(); ctx.arc(0, 0, r * .13, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function petal(x, y, scale, rotation, alpha = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rotation); ctx.globalAlpha = alpha;
    ctx.shadowBlur = 11; ctx.shadowColor = "#ff8fbd";
    ctx.beginPath(); ctx.ellipse(0, 0, scale * 1.9, scale, 0, 0, TAU);
    ctx.fillStyle = "#f7a1c9"; ctx.fill(); ctx.strokeStyle = "#ffe4f0"; ctx.lineWidth = .6; ctx.stroke();
    ctx.restore();
  }

  function addBurst() {
    for (let i = 0; i < 90; i++) petals.push({
      x: w * .55 + rand(-100, 100), y: h * .43 + rand(-55, 45),
      vx: rand(-3.2, 3.2), vy: rand(-3.8, -.3), r: rand(2, 5),
      a: 1, rot: rand(0, TAU), spin: rand(-.1, .1), life: rand(100, 210)
    });
  }

  function drawTree() {
    // The sakura canopy and sculpted branches are rendered by the layered SVG artwork.
    // Canvas is reserved for atmosphere, interaction, falling petals, and the sleeping cat.
  }

  function drawSleepingCat(x, y, s) {
    ctx.save(); ctx.translate(x, y);
    const stretch = time < catStretchUntil ? Math.sin((1 - (catStretchUntil - time) / .72) * Math.PI) : 0;
    const breathe = reducedMotion ? 0 : Math.sin(time * 1.15) * .018;
    ctx.scale(s * (1 + stretch * .12), s * (1 + breathe + stretch * .055));
    ctx.shadowBlur = 18; ctx.shadowColor = "rgba(255,174,211,.34)";
    // Curled body and tucked tail
    ctx.fillStyle = "#c8a9ba"; ctx.strokeStyle = "#f0d8e5"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 43, 25, -.08, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-4, -2, 28, 17, -.18, Math.PI*.08, Math.PI*1.82); ctx.stroke();
    // Head, ears and soft muzzle
    ctx.beginPath(); ctx.arc(28, -16, 18, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(15,-27); ctx.lineTo(17,-44); ctx.lineTo(29,-32); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(34,-32); ctx.lineTo(47,-43); ctx.lineTo(47,-22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d98da9";
    ctx.beginPath(); ctx.moveTo(19,-29); ctx.lineTo(19,-37); ctx.lineTo(25,-31); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(38,-31); ctx.lineTo(44,-37); ctx.lineTo(43,-27); ctx.closePath(); ctx.fill();
    // Closed eyes and nose
    ctx.strokeStyle = "#65475b"; ctx.lineWidth = 2.2; ctx.lineCap = "round";
    if (time < catAwakeUntil) {
      ctx.fillStyle = '#65475b'; ctx.beginPath(); ctx.ellipse(26,-16,2.2,4,0,0,TAU); ctx.ellipse(41,-16,2.2,4,0,0,TAU); ctx.fill();
    } else {
      ctx.beginPath(); ctx.moveTo(22,-16); ctx.quadraticCurveTo(26,-12,30,-16); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(37,-16); ctx.quadraticCurveTo(41,-12,45,-16); ctx.stroke();
    }
    ctx.fillStyle = "#9b607c"; ctx.beginPath(); ctx.arc(34,-9,2,0,TAU); ctx.fill();
    // paws and tail tip
    ctx.strokeStyle = "#f0d8e5"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(5,17); ctx.quadraticCurveTo(20,27,30,13); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-30,12); ctx.quadraticCurveTo(-54,18 + Math.sin(time*.8)*4,-48,0 + Math.sin(time*.8)*3); ctx.quadraticCurveTo(-46,-12 + Math.sin(time*.8)*3,-35,-12); ctx.stroke();
    // tiny sleepy Zs
    ctx.shadowBlur = 0; ctx.fillStyle = "rgba(255,210,231,.8)";
    if (time < catAwakeUntil) { ctx.font = "16px Georgia"; ctx.fillStyle = "#ffc5df"; ctx.fillText("♡", 51, -48); }
    else { ctx.font = "italic 17px Georgia"; ctx.fillText("z", 48, -43); ctx.font = "italic 12px Georgia"; ctx.fillText("z", 60, -56); }
    ctx.restore();
  }

  function draw() {
    time += reducedMotion ? .006 : .012; wind = reducedMotion ? 0 : Math.sin(time*.34)*.20 + Math.sin(time*.11)*.11 + Math.pow(Math.max(0,Math.sin(time*.19-1.2)),8)*.62; ctx.clearRect(0, 0, w, h);
    const bg = ctx.createRadialGradient(w*.5, h*.44, 10, w*.5, h*.44, Math.max(w,h)*.72);
    bg.addColorStop(0, "rgba(91,38,77,.23)"); bg.addColorStop(1, "rgba(4,5,14,.1)");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    stars.forEach(s => {
      const a = .25 + .55 * (.5 + .5 * Math.sin(time*2+s.p));
      ctx.globalAlpha = a; ctx.fillStyle = "#f8d9ed"; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,TAU); ctx.fill();
    });
    ctx.globalAlpha = 1;
    drawTree();
    // Ground shadow and a little grass beneath the tree
    ctx.save(); ctx.fillStyle = "rgba(5,4,12,.5)"; ctx.shadowBlur = 24; ctx.shadowColor = "#090711";
    ctx.beginPath(); ctx.ellipse(w*.77,h*.92,w*.27, h*.022,0,0,TAU); ctx.fill(); ctx.restore();
    ctx.strokeStyle = "rgba(191,137,169,.28)"; ctx.lineWidth = 1;
    for(let i=0;i<18;i++){const gx=w*.49+i*w*.031, gy=h*.90+Math.sin(i*2)*3;ctx.beginPath();ctx.moveTo(gx,gy);ctx.quadraticCurveTo(gx-4,gy-8,gx-7,gy-12);ctx.stroke();}
    fireflies.forEach(f => {
      const fx=f.x+Math.sin(time*.65+f.p)*f.drift, fy=f.y+Math.cos(time*.48+f.p)*f.drift*.55;
      const glow=.25+.65*(.5+.5*Math.sin(time*2.1+f.p));
      ctx.save(); ctx.globalAlpha=glow; ctx.shadowBlur=15; ctx.shadowColor='#ffd78c'; ctx.fillStyle='#ffe8a8';
      ctx.beginPath(); ctx.arc(fx,fy,f.r,0,TAU); ctx.fill(); ctx.restore();
    });
    // Cat is rendered once as an SVG layer in index.html.

    if (Math.random() < (reducedMotion ? .035 : .105)) petals.push({
      x: w*.73 + rand(-w*.29,w*.23), y: h*.19 + rand(-10,55),
      vx: rand(-.25,.25), vy: rand(.42,1.05), r: rand(1.8,3.6), a: rand(.55,.95),
      rot: rand(0,TAU), spin: rand(-.035,.035), life: 650
    });
    petals.forEach(p => {
      p.x += p.vx + wind + Math.sin(time*1.8+p.rot)*.34; p.y += p.vy + Math.abs(wind)*.08;
      if (pointer.x > 0 && pointer.x < w) { const dx=p.x-pointer.x, dy=p.y-pointer.y, d=Math.hypot(dx,dy); if(d<85 && d>0) p.x += dx/d*(1-d/85)*.8; }
      p.rot += p.spin; p.life--; p.a = Math.min(p.a,p.life/40);
      petal(p.x,p.y,p.r,p.rot,p.a);
    });
    for(let i=petals.length-1;i>=0;i--) if(petals[i].life<=0 || petals[i].y>h+30) petals.splice(i,1);
    requestAnimationFrame(draw);
  }

  canvas.addEventListener("pointermove", e => {
    const r=canvas.getBoundingClientRect(); pointer.x=e.clientX-r.left; pointer.y=e.clientY-r.top;
  });
  canvas.addEventListener("pointerleave", () => { pointer.x=-1000; pointer.y=-1000; });
  bloomButton.addEventListener('click', addBurst);
  const catButton = document.getElementById('cat-toggle');
  const catHeart = document.getElementById('cat-heart');
  let heartTimer;
  let audioContext;
  catButton.addEventListener('click', () => {
    const cat = document.querySelector('.garden-cat');
    cat.classList.add('cat-awake');
    catHeart.classList.remove('pop');
    void catHeart.offsetWidth;
    catHeart.classList.add('pop');
    window.clearTimeout(heartTimer);
    heartTimer = window.setTimeout(() => {
      cat.classList.remove('cat-awake');
      catHeart.classList.remove('pop');
    }, 1450);
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioContext = audioContext || new AudioCtx();
        if (audioContext.state === 'suspended') audioContext.resume();
        const now = audioContext.currentTime;
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const wobble = audioContext.createOscillator();
        const wobbleGain = audioContext.createGain();
        osc.type = 'sine'; osc.frequency.setValueAtTime(112, now);
        wobble.type = 'sine'; wobble.frequency.value = 24; wobbleGain.gain.value = 7;
        wobble.connect(wobbleGain); wobbleGain.connect(osc.frequency);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.035, now + .08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + .62);
        osc.connect(gain); gain.connect(audioContext.destination);
        osc.start(now); wobble.start(now); osc.stop(now + .65); wobble.stop(now + .65);
      }
    } catch (_) { /* heart still works if audio is unavailable */ }
  });
  window.addEventListener("resize", resize);
  resize(); draw();
})();