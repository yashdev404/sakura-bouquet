(() => {
  const canvas = document.getElementById('garden');
  const ctx = canvas.getContext('2d');
  const bloomButton = document.getElementById('bloom');
  let w, h, dpr, pointer = { x: -1000, y: -1000 }, time = 0;
  const blossoms = [], petals = [], stars = [];
  const rand = (a,b) => a + Math.random()*(b-a);
  const TAU = Math.PI*2;

  function resize(){
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.floor(w*dpr); canvas.height = Math.floor(h*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    buildGarden();
  }
  function buildGarden(){
    blossoms.length=0; stars.length=0;
    for(let i=0;i<100;i++) stars.push({x:Math.random()*w,y:Math.random()*h,r:rand(.4,1.5),p:rand(0,TAU)});
    const cx=w*.52, cy=h*.43, rx=Math.min(w*.28,170), ry=Math.min(h*.17,130);
    for(let row=0;row<7;row++) for(let col=0;col<9;col++){
      const nx=(col-4)/4, ny=(row-3)/3;
      if(nx*nx+ny*ny*1.1<1.12) blossoms.push({x:cx+nx*rx+rand(-8,8),y:cy+ny*ry+rand(-7,7),r:rand(10,17),rot:rand(0,TAU),phase:rand(0,TAU)});
    }
  }
  function flower(x,y,r,rot,alpha=1){
    ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.globalAlpha=alpha;
    ctx.shadowBlur=r*1.5;ctx.shadowColor='rgba(255,123,183,.8)';
    for(let i=0;i<5;i++){
      ctx.rotate(TAU/5);ctx.beginPath();ctx.ellipse(0,-r*.42,r*.31,r*.53,0,0,TAU);
      const g=ctx.createLinearGradient(0,-r,0,r*.2);g.addColorStop(0,'rgba(255,226,241,.9)');g.addColorStop(.55,'rgba(255,137,190,.78)');g.addColorStop(1,'rgba(205,78,143,.48)');
      ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(255,224,241,.85)';ctx.lineWidth=.8;ctx.stroke();
    }
    ctx.shadowBlur=r*.7;ctx.fillStyle='#ffe1ac';ctx.beginPath();ctx.arc(0,0,r*.13,0,TAU);ctx.fill();
    ctx.restore();
  }
  function petal(x,y,scale,rotation,alpha=1){
    ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.globalAlpha=alpha;ctx.shadowBlur=12;ctx.shadowColor='#ff8fbd';
    ctx.beginPath();ctx.ellipse(0,0,scale*1.9,scale,0,0,TAU);ctx.fillStyle='#f7a1c9';ctx.fill();ctx.strokeStyle='#ffe4f0';ctx.lineWidth=.6;ctx.stroke();ctx.restore();
  }
  function burst(){for(let i=0;i<75;i++) petals.push({x:w*.5+rand(-30,30),y:h*.56+rand(-20,20),vx:rand(-3.5,3.5),vy:rand(-5,-.5),r:rand(2,5),a:1,rot:rand(0,TAU),spin:rand(-.1,.1),life:rand(90,180)});}
  function draw(){
    time+=.012;ctx.clearRect(0,0,w,h);
    const bg=ctx.createRadialGradient(w*.5,h*.44,10,w*.5,h*.44,Math.max(w,h)*.72);bg.addColorStop(0,'rgba(91,38,77,.23)');bg.addColorStop(1,'rgba(4,5,14,.1)');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    stars.forEach(s=>{const a=.25+.55*(.5+.5*Math.sin(time*2+s.p));ctx.globalAlpha=a;ctx.fillStyle='#f8d9ed';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,TAU);ctx.fill();});ctx.globalAlpha=1;
    const mx=w*.23,my=h*.28,mr=Math.min(w,h)*.075;ctx.save();ctx.shadowBlur=45;ctx.shadowColor='rgba(255,195,220,.65)';ctx.fillStyle='rgba(244,222,224,.86)';ctx.beginPath();ctx.arc(mx,my,mr,0,TAU);ctx.fill();ctx.restore();
    ctx.fillStyle='rgba(140,119,142,.16)';[[.2,.2,.13],[.55,-.12,.1],[-.3,.42,.17]].forEach(([x,y,r])=>{ctx.beginPath();ctx.arc(mx+x*mr,my+y*mr,r*mr,0,TAU);ctx.fill();});
    const knotX=w*.53,knotY=h*.77;
    ctx.lineWidth=1;for(let i=0;i<24;i++){const b=blossoms[i%blossoms.length],sway=Math.sin(time+i)*5;ctx.beginPath();ctx.moveTo(knotX,knotY);ctx.quadraticCurveTo(knotX+sway,h*.58,b.x,b.y);ctx.strokeStyle='rgba(235,176,207,.28)';ctx.stroke();}
    blossoms.forEach(b=>{const sway=Math.sin(time*.8+b.phase)*2.2;const dx=pointer.x-b.x,dy=pointer.y-b.y,dist=Math.hypot(dx,dy);const push=dist<115&&dist>0?(1-dist/115)*8:0;flower(b.x+sway+(push?-dx/dist*push:0),b.y,b.r,b.rot+Math.sin(time+b.phase)*.04);});
    ctx.save();ctx.translate(knotX,knotY);ctx.shadowBlur=15;ctx.shadowColor='#ff86b8';ctx.lineWidth=3;ctx.strokeStyle='rgba(255,132,184,.9)';
    ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-45,-38,-104,-45,-85,0);ctx.bezierCurveTo(-72,28,-32,16,0,0);ctx.bezierCurveTo(45,-38,104,-45,85,0);ctx.bezierCurveTo(72,28,32,16,0,0);ctx.stroke();ctx.fillStyle='#f49bc3';ctx.fillRect(-10,-6,20,12);ctx.restore();
    if(Math.random()<.13) petals.push({x:rand(0,w),y:-10,vx:rand(-.45,.45),vy:rand(.5,1.4),r:rand(2,4),a:rand(.4,.9),rot:rand(0,TAU),spin:rand(-.025,.025),life:500});
    petals.forEach(p=>{p.x+=p.vx+Math.sin(time*2+p.rot)*.35;p.y+=p.vy;p.rot+=p.spin;p.life--;p.a=Math.min(p.a,p.life/35);petal(p.x,p.y,p.r,p.rot,p.a);});
    for(let i=petals.length-1;i>=0;i--)if(petals[i].life<=0||petals[i].y>h+30)petals.splice(i,1);
    requestAnimationFrame(draw);
  }
  canvas.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();pointer={x:e.clientX-r.left,y:e.clientY-r.top};});
  canvas.addEventListener('pointerleave',()=>pointer={x:-1000,y:-1000});
  bloomButton.addEventListener('click',()=>{for(let i=0;i<75;i++) petals.push({x:w*.5+rand(-30,30),y:h*.56+rand(-20,20),vx:rand(-3.5,3.5),vy:rand(-5,-.5),r:rand(2,5),a:1,rot:rand(0,TAU),spin:rand(-.1,.1),life:rand(90,180)});});
  window.addEventListener('resize',resize);
  resize();draw();
})();
