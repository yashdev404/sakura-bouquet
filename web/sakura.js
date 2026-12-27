(() => {
  const canvas = document.getElementById("garden");
  const ctx = canvas.getContext("2d");
  const bloomButton = document.getElementById("bloom");
  let w, h, dpr, time = 0;
  const pointer = { x: -1000, y: -1000 };
  const blossoms = [], petals = [], stars = [];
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
    const tx = w * .77, ground = h * .92;
    ctx.save();
    ctx.lineCap = "round"; ctx.lineJoin = "round";

    // A broad, gently twisting trunk with tapered-looking roots.
    ctx.shadowBlur = 20; ctx.shadowColor = "rgba(226,151,190,.2)";
    ctx.strokeStyle = "#60475a"; ctx.lineWidth = Math.max(24, w * .048);
    ctx.beginPath();
    ctx.moveTo(tx + 7, ground);
    ctx.bezierCurveTo(tx - 35, h*.78, tx + 30, h*.64, tx - 5, h*.49);
    ctx.bezierCurveTo(tx - 28, h*.39, tx + 13, h*.28, tx + 3, h*.19);
    ctx.stroke();

    // Main limbs curve outward instead of radiating as straight spokes.
    const limbs = [
      [tx-4,h*.62, w*.65,h*.48, w*.48,h*.30, 12],
      [tx-6,h*.52, w*.66,h*.36, w*.57,h*.20, 10],
      [tx+1,h*.48, w*.85,h*.35, w*.98,h*.25, 11],
      [tx+1,h*.39, w*.88,h*.25, w*.96,h*.13, 8],
      [tx-3,h*.34, w*.69,h*.22, w*.61,h*.12, 8],
      [tx+8,h*.70, w*.91,h*.58, w*.99,h*.46, 8],
      [tx-7,h*.43, w*.79,h*.25, w*.82,h*.08, 7],
      [tx-5,h*.58, w*.54,h*.43, w*.43,h*.39, 7]
    ];
    limbs.forEach((b,i) => {
      ctx.strokeStyle = i%2 ? "#a47b91" : "#826078";
      ctx.lineWidth = Math.max(4,b[6]*w/1200);
      ctx.beginPath(); ctx.moveTo(b[0],b[1]);
      ctx.bezierCurveTo((b[0]+b[2])*.5,(b[1]+b[3])*.5-18,(b[2]+b[4])*.5,(b[3]+b[5])*.5+12,b[4],b[5]);
      ctx.stroke();
    });
    ctx.restore();

    // Soft blossom masses sit behind individual flowers, giving the canopy depth.
    const clouds = [
      [.57,.28,.14,.13], [.68,.19,.16,.14], [.81,.20,.17,.14],
      [.92,.29,.12,.14], [.67,.37,.16,.12], [.83,.38,.17,.13], [.97,.41,.09,.11]
    ];
    clouds.forEach((c,i) => {
      const x=c[0]*w, y=c[1]*h, rx=c[2]*w, ry=c[3]*h;
      const g=ctx.createRadialGradient(x,y,2,x,y,Math.max(rx,ry));
      g.addColorStop(0, i%2 ? "rgba(255,153,203,.23)" : "rgba(255,184,218,.25)");
      g.addColorStop(.72,"rgba(223,112,170,.14)");
      g.addColorStop(1,"rgba(193,83,145,0)");
      ctx.fillStyle=g; ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,TAU); ctx.fill();
    });

    blossoms.forEach(b => {
      const sway=Math.sin(time*.55+b.phase)*3.2;
      const dx=pointer.x-b.x,dy=pointer.y-b.y,dist=Math.hypot(dx,dy);
      const push=dist<115&&dist>0?(1-dist/115)*5:0;
      flower(b.x+sway+(push?-dx/dist*push:0),b.y,b.r*b.depth,b.rot+Math.sin(time+b.phase)*.035);
    });
  }

  function drawSleepingCat(x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (1 + Math.sin(time * 1.15) * .018));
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
    ctx.beginPath(); ctx.moveTo(22,-16); ctx.quadraticCurveTo(26,-12,30,-16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(37,-16); ctx.quadraticCurveTo(41,-12,45,-16); ctx.stroke();
    ctx.fillStyle = "#9b607c"; ctx.beginPath(); ctx.arc(34,-9,2,0,TAU); ctx.fill();
    // paws and tail tip
    ctx.strokeStyle = "#f0d8e5"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(5,17); ctx.quadraticCurveTo(20,27,30,13); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-30,12); ctx.quadraticCurveTo(-54,18 + Math.sin(time*.8)*4,-48,0 + Math.sin(time*.8)*3); ctx.quadraticCurveTo(-46,-12 + Math.sin(time*.8)*3,-35,-12); ctx.stroke();
    // tiny sleepy Zs
    ctx.shadowBlur = 0; ctx.fillStyle = "rgba(255,210,231,.8)";
    ctx.font = "italic 17px Georgia"; ctx.fillText("z", 48, -43); ctx.font = "italic 12px Georgia"; ctx.fillText("z", 60, -56);
    ctx.restore();
  }

  function draw() {
    time += .012; ctx.clearRect(0, 0, w, h);
    const bg = ctx.createRadialGradient(w*.5, h*.44, 10, w*.5, h*.44, Math.max(w,h)*.72);
    bg.addColorStop(0, "rgba(91,38,77,.23)"); bg.addColorStop(1, "rgba(4,5,14,.1)");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);
    stars.forEach(s => {
      const a = .25 + .55 * (.5 + .5 * Math.sin(time*2+s.p));
      ctx.globalAlpha = a; ctx.fillStyle = "#f8d9ed"; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,TAU); ctx.fill();
    });
    ctx.globalAlpha = 1;
    const mx=w*.22, my=h*.27, mr=Math.min(w,h)*.071;
    ctx.save(); ctx.shadowBlur=48; ctx.shadowColor="rgba(255,195,220,.65)";
    ctx.fillStyle="rgba(244,222,224,.86)"; ctx.beginPath(); ctx.arc(mx,my,mr,0,TAU); ctx.fill(); ctx.restore();
    ctx.fillStyle="rgba(140,119,142,.16)";
    [[.2,.2,.13],[.55,-.12,.1],[-.3,.42,.17]].forEach(([x,y,r]) => {
      ctx.beginPath(); ctx.arc(mx+x*mr,my+y*mr,r*mr,0,TAU); ctx.fill();
    });

    drawTree();
    // Ground shadow and a little grass beneath the tree
    ctx.save(); ctx.fillStyle = "rgba(5,4,12,.5)"; ctx.shadowBlur = 24; ctx.shadowColor = "#090711";
    ctx.beginPath(); ctx.ellipse(w*.77,h*.92,w*.27, h*.022,0,0,TAU); ctx.fill(); ctx.restore();
    ctx.strokeStyle = "rgba(191,137,169,.28)"; ctx.lineWidth = 1;
    for(let i=0;i<18;i++){const gx=w*.49+i*w*.031, gy=h*.90+Math.sin(i*2)*3;ctx.beginPath();ctx.moveTo(gx,gy);ctx.quadraticCurveTo(gx-4,gy-8,gx-7,gy-12);ctx.stroke();}
    drawSleepingCat(w*.785, h*.89, Math.min(w,h)*.00148);

    if (Math.random() < .22) petals.push({
      x: w*.73 + rand(-w*.29,w*.23), y: h*.19 + rand(-10,55),
      vx: rand(-.5,.5), vy: rand(.55,1.5), r: rand(2,4), a: rand(.55,.95),
      rot: rand(0,TAU), spin: rand(-.035,.035), life: 650
    });
    petals.forEach(p => {
      p.x += p.vx + Math.sin(time*1.8+p.rot)*.42; p.y += p.vy;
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
  bloomButton.addEventListener("click", addBurst);
  window.addEventListener("resize", resize);
  resize(); draw();
})();