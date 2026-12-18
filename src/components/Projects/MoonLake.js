import React, {useEffect,useRef} from 'react';

// Draw once per size at a deliberately low resolution for crisp pixel edges.
export default function MoonLake(){
  const canvas=useRef(null);
  useEffect(()=>{
    const el=canvas.current;
    function paint(){
      const w=el.width=Math.round(el.clientWidth/2.5),h=el.height=Math.round(el.clientHeight/2.5);
      if(!w||!h)return;
      const c=el.getContext('2d');
      let seed=112;
      const rand=()=> (seed=seed*16807%2147483647)/2147483647;
      const rect=(x,y,a,b,color)=>{
        c.fillStyle=color;
        c.fillRect(Math.round(x),Math.round(y),Math.round(a),Math.round(b));
      };
      const horizon=Math.round(h*.72), moon=Math.round(w*.73), cy=Math.round(h*.38);
      const sky=c.createLinearGradient(0,0,0,h);
      ['#0d1330','#263567','#7063a0','#ffa899','#494577','#12152e'].forEach((v,i)=>sky.addColorStop([0,.32,.56,.72,.78,1][i],v));
      rect(0,0,w,h,sky);
      for(let i=0;i<w*.8;i++){
        const x=rand()*w,y=rand()*h*.57;
        rect(x,y,1,1,i%3?'#fff5e288':'#fff5e2');
        if(i%22===0){rect(x-1,y,3,1,'#ffecda');rect(x,y-2,1,5,'#fff3e1');}
      }
      const radius=Math.round(Math.min(w,h)*.085);
      for(let y=-radius;y<=radius;y++){
        const dx=Math.round(Math.sqrt(radius*radius-y*y));
        rect(moon-dx,cy+y,dx*2+1,1,'#fff2cb');
      }
      for(let i=0;i<48;i++)rect(rand()*w,h*(.4+rand()*.28),rand()*35+3,1,'#ffceca38');
      for(let i=0;i<w*2;i++){
        const d=rand()*(h-horizon);
        rect(rand()*w,horizon+d,rand()*10+1,1,'#c8bafa2e');
        if(i%5===0)rect(moon+(rand()-.5)*(radius*1.4+d*.67),horizon+d,rand()*9+1,1,'#ffd8b991');
      }
      function pine(x,y,size,color){
        rect(x,y-size,1,size,color);
        for(let j=2;j<size*.9;j++){
          const r=Math.floor(j*(.12+rand()*.14));
          rect(x-r,y-size+j,r*2+1,1,color);
        }
      }
      ['#514674','#312e59','#191d40','#0e1229'].forEach((color,k)=>{
        let noise=0;
        for(let x=0;x<w;x++){
          const dist=Math.abs(x-moon)/w;
          noise=noise*.92+rand()*2-1;
          const y=horizon+h*(k*.067-.04-dist*.53)+Math.sin(x*.055+k*4)*4+Math.cos(x*.097)*2+noise;
          const base=horizon+k*2;
          if(y>base)continue;
          rect(x,y,1,base-y+1,color);
          if(k>0&&rand()<.29)pine(x,y+1,3+rand()*k*5,color);
        }
      });
      for(let i=0;i<w;i++){
        const x=rand()*w, edge=Math.abs(x/w-.68);
        const y=h+18-edge*h*.34+rand()*8;
        pine(x,y,12+rand()*edge*h*.51,'#090e22');
      }
    }
    const observer=new ResizeObserver(paint);
    observer.observe(el);
    return ()=>observer.disconnect();
  },[]);
  return <canvas className="moon-lake" aria-hidden="true" ref={canvas}/>;
}
