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
    for (let i = 0; i < 125; i++) stars.push({ x: Math.random() * w, y: Math.random() * h, r: rand(.4, 1.5), p: rand(0, TAU) });
    const cx = w * .55, cy = h * .405, rx = Math.min(w * .31, 205), ry = Math.min(h * .205, 155);
    for (let row = 0; row < 10; row++) for (let col = 0; col < 13; col++) {
      const nx = (col - 6) / 6, ny = (row - 4.5) / 4.5;
      if (nx * nx + ny * ny * 1.04 < 1.05 && Math.random() > .13) {
        blossoms.push({ x: cx + nx * rx + rand(-9, 9), y: cy + ny * ry + rand(-8, 8), r: rand(7, 13), rot: rand(0, TAU), phase: rand(0, TAU) });
      }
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
    // The tree now owns the right side of the composition, leaving the moonlit left side open.
    const trunkX = w * .76, baseY = h * .91, crownY = h * .36;
    ctx.save();
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.shadowBlur = 18; ctx.shadowColor = "rgba(226,151,190,.24)";
    ctx.strokeStyle = "#65485f"; ctx.lineWidth = Math.max(19, w * .043);
    ctx.beginPath(); ctx.moveTo(trunkX + 12, baseY);
    ctx.bezierCurveTo(trunkX - 42, h * .76, trunkX + 30, h * .59, trunkX - 10, crownY); ctx.stroke();
    ctx.strokeStyle = "#bd8aa6"; ctx.lineWidth = Math.max(4, w * .008);
    ctx.beginPath(); ctx.moveTo(trunkX + 4, baseY);
    ctx.bezierCurveTo(trunkX - 25, h * .75, trunkX + 26, h * .58, trunkX - 2, crownY + 10); ctx.stroke();
    const branches = [
      [trunkX-8,h*.68,w*.56,h*.48,w*.43,h*.31],
      [trunkX-8,h*.59,w*.60,h*.40,w*.54,h*.24],
      [trunkX-4,h*.55,w*.82,h*.43,w*.96,h*.30],
      [trunkX-3,h*.48,w*.83,h*.31,w*.91,h*.20],
      [trunkX-10,h*.43,w*.65,h*.29,w*.57,h*.17],
      [trunkX+5,h*.73,w*.91,h*.61,w*.99,h*.49],
      [trunkX-6,h*.39,w*.75,h*.23,w*.78,h*.12]
    ];
    branches.forEach((b,i) => {
      ctx.strokeStyle = i % 2 ? "#a77b96" : "#89647f";
      ctx.lineWidth = Math.max(5, w * (.014 - i*.0007));
      ctx.beginPath(); ctx.moveTo(b[0],b[1]);
      ctx.quadraticCurveTo((b[0]+b[2])/2 + Math.sin(time+i)*7,(b[1]+b[3])/2,b[4],b[5]); ctx.stroke();
    });
    ctx.restore();
    blossoms.forEach(b => {
      const sway = Math.sin(time*.7+b.phase)*3;
      const dx=pointer.x-b.x, dy=pointer.y-b.y, dist=Math.hypot(dx,dy);
      const push=dist<105&&dist>0?(1-dist/105)*6:0;
      flower(b.x+sway+(push?-dx/dist*push:0),b.y,b.r*1.08,b.rot+Math.sin(time+b.phase)*.035);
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
    ctx.beginPath(); ctx.ellipse(w*.76,h*.91,w*.25, h*.02,0,0,TAU); ctx.fill(); ctx.restore();
    ctx.strokeStyle = "rgba(191,137,169,.28)"; ctx.lineWidth = 1;
    for(let i=0;i<18;i++){const gx=w*.49+i*w*.031, gy=h*.90+Math.sin(i*2)*3;ctx.beginPath();ctx.moveTo(gx,gy);ctx.quadraticCurveTo(gx-4,gy-8,gx-7,gy-12);ctx.stroke();}
    drawSleepingCat(w*.77, h*.885, Math.min(w,h)*.00172);

    if (Math.random() < .22) petals.push({
      x: w*.73 + rand(-w*.27,w*.22), y: h*.22 + rand(-10,55),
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