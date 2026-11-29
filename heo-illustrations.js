(() => {
  const ink = '#284d53', teal = '#167a69', blue = '#417fac', gold = '#bd7638';
  const palette = ['#397caf','#249583','#d99a4e','#7672ae','#b86b64'];

  function draw(canvas) {
    const ctx = canvas.getContext('2d');
    ctx.scale(2, 2);
    const line = (points, color = ink, width = 1.5) => {
      ctx.beginPath();
      points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    const box = (x,y,w,h,color,radius=4) => {
      ctx.beginPath();
      ctx.roundRect(x,y,w,h,radius);
      ctx.fillStyle=color;
      ctx.fill();
    };
    const sphere = (x,y,r,color) => {
      const fill=ctx.createRadialGradient(x-r*.35,y-r*.4,0,x,y,r);
      fill.addColorStop(0,'#ffffff');
      fill.addColorStop(.68,color);
      fill.addColorStop(1,color);
      ctx.beginPath();
      ctx.arc(x,y,r,0,2*Math.PI);
      ctx.fillStyle=fill;
      ctx.fill();
    };
    const label = (value,x,y,color=ink) => {
      ctx.fillStyle=color;
      ctx.font='600 10px system-ui, sans-serif';
      ctx.textAlign='center';
      ctx.fillText(value,x,y);
    };
    const drawArrow = (x,y,length) => {
      line([[x,y],[x+length,y]],ink,1.5);
      line([[x+length-4,y-3],[x+length,y],[x+length-4,y+3]],ink,1.5);
    };
    const stack = (x,y,w,h) => {
      const proportions=[.36,.24,.19,.13,.08];
      proportions.reduce((left,p,i)=>{
        box(left,y,p*w,h,palette[i],1.5);
        return left+p*w;
      },x);
    };
    const bars = (x,y,w,h,weights) => {
      line([[x,y-h],[x,y],[x+w,y]],'#76938f');
      const slot=(w-9)/weights.length;
      weights.forEach((v,i)=>box(x+5+i*slot,y-h*v-1,Math.max(2,slot-3),h*v, i<3?teal:'#80b8aa',1.5));
    };
    const lattice = (x,y,colors) => {
      ctx.beginPath();
      ctx.moveTo(x-8,y+3);
      ctx.lineTo(x+40,y-14);
      ctx.lineTo(x+79,y+3);
      ctx.lineTo(x+32,y+22);
      ctx.closePath();
      ctx.fillStyle='#dbe9e3';
      ctx.fill();
      colors.forEach((color,i)=>{
        const row=Math.floor(i/4), col=i%4;
        sphere(x+col*15+row*10,y+row*6-col*4,6,palette[color]);
      });
    };
    const spectrum = (y,color,shift=0) => {
      const points=Array.from({length:92},(_,i)=>{
        const x=i/91;
        const peak=(center,width,amplitude)=>amplitude*Math.exp(-(((x-center-shift)/width)**2));
        const height=12/(1+Math.exp(-(x-.27)*47))+peak(.36,.045,16)+peak(.57,.082,7)+peak(.77,.085,4);
        return [32+x*130,y-height];
      });
      line(points,color,2);
    };
    const bottle = (x,name,color,light) => {
      box(x+9,19,23,10,ink,2.5);
      box(x+10,28,21,10,'#cbdcda',3);
      box(x,35,41,38,'#dce9e5',8);
      box(x+3,49,35,21,color,5);
      box(x+7,42,3,20,'#ffffff',1);
      label(name,x+20,87,light);
    };

    switch(canvas.dataset.heoArt) {
      case 'composition':
        line([[32,42],[160,42]],'#829a96');
        line([[34,40],[49,38],[58,39],[64,26],[66,38],[78,37],[88,17],[93,36],[106,37],[115,30],[120,37],[138,38],[145,26],[149,38],[159,37]],blue,2);
        stack(35,58,122,13);
        label('XRD',49,18);
        label('ICP / XPS',97,87);
        break;
      case 'structures':
        lattice(63,69,[0,1,2,3,4,0,2,1,1,4,0,3]);
        lattice(60,49,[3,2,0,1,4,1,3,2,0,2,1,0]);
        lattice(57,29,[1,2,0,3,4,0,2,1,3,1,4,0]);
        break;
      case 'spectra':
        line([[32,15],[32,77],[162,77]],'#76938f');
        spectrum(62,blue);
        ctx.setLineDash([3,3]);
        spectrum(65,teal,.012);
        ctx.setLineDash([]);
        spectrum(76,gold,-.02);
        label('E',165,88);
        break;
      case 'probability':
        bars(28,73,137,56,[.92,.69,.55,.42,.31,.27,.21,.16,.12,.07,.04]);
        label('pᵢ',20,21);
        label('i',171,83);
        break;
      case 'inputs':
        bars(24,62,71,37,[.95,.67,.51,.31,.14]);
        label('pᵢ',24,17);
        label('+',106,48);
        stack(120,37,55,13);
        label('ICP',148,66);
        break;
      case 'features':
        for(let row=0;row<3;row++){
          for(let col=0;col<5;col++){
            box(53+col*18,21+row*17,15,13,palette[(row*2+col*(row+1))%palette.length],2);
          }
        }
        label('Σᵢ pᵢ fᵢ',96,85);
        break;
      case 'models':
        box(21,38,24,22,'#c6ded5');
        label('x',33,53);
        line([[45,49],[68,49],[68,29],[81,29]],ink);
        line([[68,49],[68,69],[81,69]],ink);
        box(81,17,51,24,'#d6e5ef');
        box(81,57,51,24,'#f0e0cc');
        label('f₁(x)',106,33);
        label('f₂(x)',106,73);
        drawArrow(137,29,18);
        drawArrow(137,69,18);
        break;
      case 'adsorption':
        lattice(59,60,[0,1,2,3,4,0,2,1,1,4,0,3]);
        line([[71,43],[71,29],[84,23]],ink,2);
        sphere(71,32,6,ink);
        sphere(84,23,6,'#b05249');
        line([[118,48],[118,35],[132,25],[142,33]],ink,2);
        sphere(118,36,6,ink);
        sphere(131,26,6,ink);
        sphere(142,33,6,'#b05249');
        label('CO',62,20);
        label('CH₃CHO',138,16);
        break;
      case 'charge':
        line([[33,18],[33,73],[162,73]],'#76938f');
        ctx.beginPath();
        ctx.moveTo(53,72);
        ctx.lineTo(53,37);
        ctx.bezierCurveTo(82,32,107,48,143,41);
        ctx.lineTo(143,72);
        ctx.closePath();
        ctx.fillStyle='#afd7e8';
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(35,49);
        ctx.bezierCurveTo(64,21,107,48,160,37);
        ctx.strokeStyle=blue;
        ctx.lineWidth=2;
        ctx.stroke();
        label('I',22,23);
        label('t',166,84);
        label('Q = ∫ I dt',99,64);
        break;
      case 'nmr':
        line([[34,24],[34,72],[159,72]],'#76938f');
        line([[38,65],[49,65],[53,46],[57,65],[63,65],[66,36],[70,65],[91,65],[96,47],[99,65],[108,65],[112,25],[116,65],[124,65],[127,42],[132,65],[157,65]],blue,1.7);
        label('NMR',144,30);
        label('δ',163,85);
        break;
      case 'ratio':
        box(57,15,79,63,'#d9e7ee',8);
        label('z × F × n',96,35);
        line([[67,46],[125,46]],ink,1.4);
        label('Q',96,62);
        label('× 100',157,50);
        break;
      case 'compare':
        line([[34,13],[34,77],[159,77]],'#76938f');
        ctx.setLineDash([4,4]);
        line([[38,73],[151,18]],'#81749a',1.7);
        ctx.setLineDash([]);
        [[50,66],[68,53],[86,58],[106,38],[124,36],[141,23]].forEach(([x,y],i)=>sphere(x,y,3,i%2?blue:teal));
        label('FE',145,91);
        break;
      case 'products':
        bottle(45,'EtOH',blue,ink);
        bottle(106,'n-PrOH',gold,ink);
        break;
    }
  }

  window.bindHeoIllustrations = () => {
    const details=document.querySelector('#heo-disclosure');
    if (!details) return;
    details.addEventListener('toggle', () => {
      if (!details.open || details.dataset.drawn) return;
      details.querySelectorAll('[data-heo-art]').forEach(draw);
      details.dataset.drawn='true';
    });
  };
})();
