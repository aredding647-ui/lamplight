/* Lamplight intro: the desk lamp hops in, switches on, tosses its light along the word and lands it on the i.
   LamplightIntro.play({ caption, onDone }) shows it full screen with a Skip button. Built from brand-preview/source/intro.tpl. */
(function () {
  var SVG = '<svg id="lli-st" viewBox="0 0 1000 340" aria-label="Lamplight">\n <defs><linearGradient id="lli-beam" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#FFC24B" stop-opacity=".85"/><stop offset="1" stop-color="#FFC24B" stop-opacity="0"/></linearGradient>\n <radialGradient id="lli-halo"><stop offset="0" stop-color="#FFC24B" stop-opacity=".55"/><stop offset="1" stop-color="#FFC24B" stop-opacity="0"/></radialGradient></defs>\n <line x1="0" y1="250" x2="1000" y2="250" stroke="#232A45" stroke-width="2"/>\n <g id="lli-word" transform="translate(330 250) scale(0.126976 -0.126976)"><path class="ltr" transform="translate(0 0)" d="M84 0Q73 0 66.0 7.5Q59 15 59 25V685Q59 696 66.0 703.0Q73 710 84 710H202Q213 710 220.0 703.0Q227 696 227 685V25Q227 15 220.0 7.5Q213 0 202 0Z"/><path class="ltr" transform="translate(261 0)" d="M215 -10Q161 -10 118.5 10.5Q76 31 51.0 66.0Q26 101 26 145Q26 216 84.0 257.5Q142 299 238 314L363 333V347Q363 383 348.0 402.0Q333 421 293 421Q265 421 247.5 410.0Q230 399 220 380Q211 367 195 367H83Q72 367 66.0 373.5Q60 380 61 389Q61 407 74.5 430.5Q88 454 116.0 477.0Q144 500 188.0 515.0Q232 530 295 530Q359 530 405.0 515.0Q451 500 480.0 473.0Q509 446 522.5 409.5Q536 373 536 329V25Q536 15 528.5 7.5Q521 0 511 0H395Q384 0 377.0 7.5Q370 15 370 25V60Q357 41 335.0 25.0Q313 9 283.5 -0.5Q254 -10 215 -10ZM262 104Q291 104 314.5 116.5Q338 129 351.5 155.5Q365 182 365 222V236L280 221Q233 213 211.5 196.5Q190 180 190 158Q190 141 200.0 129.0Q210 117 226.5 110.5Q243 104 262 104Z"/><path class="ltr" transform="translate(826 0)" d="M84 0Q73 0 66.0 7.5Q59 15 59 25V495Q59 506 66.0 513.0Q73 520 84 520H193Q204 520 211.0 513.0Q218 506 218 495V461Q238 488 274.0 508.5Q310 529 359 530Q475 533 518 444Q541 482 583.5 506.0Q626 530 677 530Q729 530 770.5 506.5Q812 483 837.0 434.5Q862 386 862 309V25Q862 15 855.0 7.5Q848 0 837 0H721Q710 0 702.5 7.5Q695 15 695 25V302Q695 337 685.0 357.5Q675 378 658.0 387.0Q641 396 619 396Q601 396 583.5 387.0Q566 378 555.5 357.5Q545 337 545 302V25Q545 15 538.0 7.5Q531 0 520 0H404Q393 0 386.0 7.5Q379 15 379 25V302Q379 337 368.0 357.5Q357 378 340.0 387.0Q323 396 303 396Q284 396 266.5 387.0Q249 378 238.5 357.5Q228 337 228 303V25Q228 15 220.5 7.5Q213 0 203 0Z"/><path class="ltr" transform="translate(1717 0)" d="M84 -190Q73 -190 66.0 -182.5Q59 -175 59 -165V495Q59 506 66.0 513.0Q73 520 84 520H197Q207 520 214.5 513.0Q222 506 222 495V459Q246 489 284.0 509.5Q322 530 377 530Q427 530 465.0 514.5Q503 499 530.5 469.0Q558 439 573.0 396.0Q588 353 590 297Q591 277 591.0 260.0Q591 243 590 223Q588 169 573.0 126.0Q558 83 531.0 53.0Q504 23 465.5 6.5Q427 -10 377 -10Q328 -10 291.5 7.5Q255 25 231 57V-165Q231 -175 224.0 -182.5Q217 -190 206 -190ZM323 124Q357 124 376.0 138.0Q395 152 403.5 176.0Q412 200 414 229Q416 260 414 291Q412 320 403.5 344.0Q395 368 376.0 382.0Q357 396 323 396Q291 396 271.0 381.5Q251 367 242.0 344.0Q233 321 231 294Q230 275 230.0 257.0Q230 239 231 219Q232 194 242.0 172.5Q252 151 272.0 137.5Q292 124 323 124Z"/><path class="ltr" transform="translate(2323 0)" d="M84 0Q73 0 66.0 7.5Q59 15 59 25V685Q59 696 66.0 703.0Q73 710 84 710H202Q213 710 220.0 703.0Q227 696 227 685V25Q227 15 220.0 7.5Q213 0 202 0Z"/><path class="ltr" transform="translate(2584 0)" d="M84 0Q73 0 66.0 7.5Q59 15 59 25V495Q59 506 66.0 513.0Q73 520 84 520H202Q213 520 220.0 513.0Q227 506 227 495V25Q227 15 220.0 7.5Q213 0 202 0Z"/><path class="ltr" transform="translate(2845 0)" d="M314 -220Q237 -220 186.5 -200.0Q136 -180 106.5 -152.0Q77 -124 64.0 -96.5Q51 -69 50 -53Q49 -42 57.0 -34.5Q65 -27 76 -27H203Q213 -27 219.0 -32.0Q225 -37 229 -48Q235 -59 243.0 -70.5Q251 -82 266.5 -90.0Q282 -98 309 -98Q339 -98 359.0 -88.5Q379 -79 389.0 -57.5Q399 -36 399 0V67Q376 42 340.0 26.5Q304 11 253 11Q202 11 163.0 26.0Q124 41 98.0 71.0Q72 101 57.5 144.0Q43 187 40 243Q39 269 40 296Q43 349 57.0 392.5Q71 436 97.5 466.5Q124 497 163.0 513.5Q202 530 253 530Q307 530 345.5 509.5Q384 489 409 458V495Q409 505 416.0 512.5Q423 520 434 520H549Q560 520 567.5 512.5Q575 505 575 495V14Q575 -62 544.5 -114.0Q514 -166 455.5 -193.0Q397 -220 314 -220ZM307 141Q339 141 359.0 155.0Q379 169 388.5 191.0Q398 213 399 238Q400 249 400.0 269.0Q400 289 399 299Q398 325 388.5 347.0Q379 369 359.0 382.5Q339 396 307 396Q274 396 254.5 382.0Q235 368 226.5 344.0Q218 320 216 291Q215 269 216 246Q218 217 226.5 193.0Q235 169 254.5 155.0Q274 141 307 141Z"/><path class="ltr" transform="translate(3454 0)" d="M84 0Q73 0 66.0 7.5Q59 15 59 25V685Q59 696 66.0 703.0Q73 710 84 710H212Q223 710 230.0 703.0Q237 696 237 685V462Q264 493 303.5 511.5Q343 530 395 530Q453 530 498.5 504.0Q544 478 570.0 428.0Q596 378 596 304V25Q596 15 589.0 7.5Q582 0 571 0H442Q432 0 424.5 7.5Q417 15 417 25V298Q417 345 394.5 370.5Q372 396 329 396Q287 396 262.0 370.5Q237 345 237 298V25Q237 15 230.0 7.5Q223 0 212 0Z"/><path class="ltr" transform="translate(4079 0)" d="M325 0Q261 0 214.5 20.5Q168 41 143.0 84.5Q118 128 118 197V389H40Q29 389 21.5 396.0Q14 403 14 414V495Q14 506 21.5 513.0Q29 520 40 520H118V685Q118 696 125.5 703.0Q133 710 143 710H259Q270 710 277.0 703.0Q284 696 284 685V520H409Q420 520 427.5 513.0Q435 506 435 495V414Q435 403 427.5 396.0Q420 389 409 389H284V211Q284 177 297.0 157.0Q310 137 341 137H418Q429 137 436.0 130.0Q443 123 443 112V25Q443 15 436.0 7.5Q429 0 418 0Z"/></g>\n <g id="lli-lamp">\n  <g id="lli-head">\n   <path id="lli-beamp" d="M33.5 31.5 43 22 66 59H27Z" fill="url(#lli-beam)" opacity="0"/>\n   <path d="M23 16.5 27.5 12 45.5 22.5Q40 31 33 34.5Z" fill="#EEF0F5" stroke="#EEF0F5" stroke-width="2.5" stroke-linejoin="round"/>\n   <circle id="lli-bulb" cx="38.5" cy="29.5" r="3.2" fill="#3A4160"/>\n  </g>\n  <rect x="5" y="54" width="24" height="5" rx="2.5" fill="#EEF0F5"/>\n  <path d="M15 55 10 36 25 21" fill="none" stroke="#EEF0F5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>\n  <circle cx="10" cy="36" r="3.4" fill="#EEF0F5"/>\n </g>\n <circle id="lli-halo" r="0" fill="url(#lli-halo)"/>\n <ellipse id="lli-dot" rx="0" ry="0" fill="#FFC24B"/>\n</svg>';
  function play(opts) {
    opts = opts || {};
    if (document.getElementById('lli-overlay')) return;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var ov = document.createElement('div');
    ov.id = 'lli-overlay';
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Lamplight');
    ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#12172A;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;transition:opacity .5s ease;padding:0 max(16px,env(safe-area-inset-left,0px))';
    ov.innerHTML = '<div style="width:min(92vw,900px)">' + SVG.replace('<svg ', '<svg style="width:100%;height:auto;display:block" ') + '</div>' +
      (opts.caption ? '<p id="lli-cap" style="margin:0;font:600 clamp(18px,2.4vw,24px)/1.3 Rubik,system-ui,sans-serif;color:#EEF0F5;opacity:0;transition:opacity .6s ease;text-align:center"></p>' : '') +
      '<button type="button" id="lli-skip" style="position:absolute;right:max(20px,env(safe-area-inset-right,0px));bottom:calc(20px + env(safe-area-inset-bottom,0px));font:600 14px system-ui,sans-serif;color:#C3C8D6;background:transparent;border:1.5px solid #3A4366;border-radius:999px;padding:9px 18px;cursor:pointer">Skip</button>';
    document.body.appendChild(ov);
    if (opts.caption) document.getElementById('lli-cap').textContent = opts.caption;
    var finished = false, raf = null, t0 = null;
    function close() {
      if (finished) return; finished = true; cancelAnimationFrame(raf);
      ov.style.opacity = '0';
      setTimeout(function () { ov.remove(); if (opts.onDone) opts.onDone(); }, 520);
    }
    document.getElementById('lli-skip').addEventListener('click', close);
    const LS=2.9, BASE=250, LX=150, LY=BASE-59*LS, BX=LX+17*LS;
    const DOT={x:330+2727.0*0.126976, y:BASE-684.2765625*0.126976, r:100.8*0.126976};
    const lamp=document.getElementById('lli-lamp'), head=document.getElementById('lli-head'), bulb=document.getElementById('lli-bulb'),
          beam=document.getElementById('lli-beamp'), dot=document.getElementById('lli-dot'), halo=document.getElementById('lli-halo'),
          ltrs=[...document.querySelectorAll('#lli-word .ltr')];
    const UNLIT=[42,49,80], LIT=[238,240,245];
    const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), seg=(t,a,b)=>clamp((t-a)/(b-a));
    const eo=t=>1-Math.pow(1-t,3), eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
    const mix=(a,b,k)=>'rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')+')';
    const TOPS=[{"ch": "l", "cx": 143.0, "top": 710}, {"ch": "a", "cx": 542.0, "top": 530}, {"ch": "m", "cx": 1286.5, "top": 530.0978260869565}, {"ch": "p", "cx": 2042.0, "top": 530}, {"ch": "l", "cx": 2466.0, "top": 710}, {"ch": "i", "cx": 2727.0, "top": 520}, {"ch": "g", "cx": 3152.25, "top": 530}, {"ch": "h", "cx": 3781.5, "top": 710}, {"ch": "t", "cx": 4307.5, "top": 710}].map(o=>({x:330+o.cx*0.126976, y:BASE-o.top*0.126976-DOT.r, cx:o.cx}));
    const T0=1.92, T1=2.55, HOP=.24, LAST=.36, LAND=[0,1,2,3,4].map(k=>T1+k*HOP), TI=LAND[4]+LAST, END=TI+1.1;
    const HOPS=[[0.15,.65,-330,-150,95],[.65,1.1,-150,-45,62],[1.1,1.48,-45,0,34]];
    function lampPose(t){
      let x=-330,y=0,sx=1,sy=1;
      if(t<HOPS[0][0]){ const k=seg(t,0,.15); sy=1-.14*Math.sin(k*Math.PI/2); sx=1+.06*Math.sin(k*Math.PI/2); }
      for(const [a,b,fx,tx,h] of HOPS){
        if(t>=a&&t<b){ const k=(t-a)/(b-a); x=fx+(tx-fx)*k; y=-h*4*k*(1-k); sy=1+.10*Math.sin(Math.PI*k); sx=1-.04*Math.sin(Math.PI*k); }
        if(t>=b) x=tx;
      }
      for(const [a,b] of HOPS){ const k=seg(t,b,b+.16); if(t>=b&&k<1){ const q=Math.sin(k*Math.PI); sy=Math.min(sy,1-.2*q); sx=Math.max(sx,1+.08*q); } }
      return {x,y,sx,sy};
    }
    function headAngle(t){
      let a=0;
      if(t<1.5) a=-8*Math.sin(t*9)*(1-seg(t,0,1.5));
      a+= -34*eo(seg(t,1.82,1.96));                 /* flick up: tosses the light out */
      a+= 38*eio(seg(t,2.1,2.5));                   /* follows the dot down to the word */
      a+= -4*eio(seg(t,2.5,2.7));
      a+= 9*Math.sin(Math.PI*seg(t,TI+.2,TI+.6));   /* little nod once the dot lands */
      return a;
    }
    function bulbPos(a){ const r=a*Math.PI/180, px=38.5-25, py=29.5-21;
      return {x:LX+(25+px*Math.cos(r)-py*Math.sin(r))*LS, y:LY+(21+px*Math.sin(r)+py*Math.cos(r))*LS}; }
    const arc=(p,q,k,h)=>({x:p.x+(q.x-p.x)*k, y:p.y+(q.y-p.y)*k-h*4*k*(1-k)});
    function dotAt(t,a){
      if(t<T0) return null;
      const b=bulbPos(a);
      if(t<T1){ const k=seg(t,T0,T1), s0=bulbPos(headAngle(T0)); return {...arc(s0,TOPS[0],k,118), r:DOT.r*(.5+.5*Math.min(1,k*3))}; }
      for(let k=0;k<4;k++) if(t<LAND[k+1]) return {...arc(TOPS[k],TOPS[k+1],seg(t,LAND[k],LAND[k+1]),42), r:DOT.r};
      if(t<TI) return {...arc(TOPS[4],DOT,eio(seg(t,LAND[4],TI)),70), r:DOT.r};
      return {x:DOT.x,y:DOT.y,r:DOT.r};
    }
    function squashAt(t){ let q=0; for(const L of LAND.concat([TI])){ const k=seg(t,L,L+.12); if(t>=L&&k<1) q=Math.max(q,Math.sin(Math.PI*k)); } return q; }
    function render(t){
      const p=lampPose(t), a=headAngle(t);
      lamp.setAttribute('transform',`translate(${p.x} ${p.y}) translate(${BX} ${BASE}) scale(${p.sx} ${p.sy}) translate(${-BX} ${-BASE}) translate(${LX} ${LY}) scale(${LS})`);
      head.setAttribute('transform',`rotate(${a} 25 21)`);
      const on = t>1.72 ? 1 : t>1.66 ? 0 : t>1.6 ? 1 : 0;
      bulb.setAttribute('fill', on? '#FFC24B':'#3A4160');
      beam.setAttribute('opacity', on? (.4+.6*eo(seg(t,1.72,1.95))).toFixed(3) : 0);
      /* each letter lights when the spark lands on it; the i lights on the last landing, then g, h, t follow */
      const litAt=[...LAND, TI, TI+.08, TI+.16, TI+.24];
      ltrs.forEach((l,i)=>{ const k=eo(seg(t,litAt[i],litAt[i]+.18)); l.setAttribute('fill',mix(UNLIT,LIT,k));
        const d=seg(t,litAt[i],litAt[i]+.14), dip=(t>=litAt[i]&&d<1&&i<6)?23*Math.sin(Math.PI*d):0;
        l.setAttribute('transform',`translate(${TOPS[i].cx-[143.0, 281.0, 460.5, 325.0, 143.0, 143.0, 307.25, 327.5, 228.5][i]} ${-dip})`.replace('NaN','0')); });
      const D=dotAt(t,a);
      if(!D){ dot.setAttribute('rx',0); dot.setAttribute('ry',0); halo.setAttribute('r',0); }
      else { const q=squashAt(t), rx=D.r*(1+.28*q), ry=D.r*(1-.28*q);
        dot.setAttribute('cx',D.x); dot.setAttribute('cy',D.y+D.r*.28*q); dot.setAttribute('rx',rx.toFixed(2)); dot.setAttribute('ry',ry.toFixed(2));
        halo.setAttribute('cx',D.x); halo.setAttribute('cy',D.y); halo.setAttribute('r',(D.r*(t<TI?2.4:2.4-1.0*seg(t,TI,TI+.4))).toFixed(2)); }
    }
    function frame(now) {
      if (finished) return;
      if (t0 === null) t0 = now;
      var t = (now - t0) / 1000; render(t);
      if (opts.caption && t > TI + .3) document.getElementById('lli-cap').style.opacity = '1';
      if (t < END + (opts.caption ? 1.2 : .4)) raf = requestAnimationFrame(frame); else close();
    }
    if (reduce) { render(END); if (opts.caption) document.getElementById('lli-cap').style.opacity = '1'; setTimeout(close, 1800); }
    else { render(0); setTimeout(function () { raf = requestAnimationFrame(frame); }, 250); }
  }
  window.LamplightIntro = { play: play };
})();
