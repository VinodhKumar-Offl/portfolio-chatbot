'use client';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const cameras = [
  { position: [8.6, 5.3, 10.5], target: [0, 1.1, 0] },
  { position: [7.2, 2.6, 6.5], target: [0, 1.4, 0] },
  { position: [-5.7, 4.2, 7], target: [0, 1.8, 0] },
  { position: [1.8, 9.8, 7.8], target: [0, .7, 0] },
  { position: [6, 4.1, 7.5], target: [0, 1.35, 0] },
];

export default function QuietScene({ view = 0, blueprint = false }) {
  const host = useRef(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const settings = useRef({ view, blueprint, reduced, paused });
  useEffect(() => { settings.current = { view, blueprint, reduced, paused }; }, [view, blueprint, reduced, paused]);

  useEffect(() => {
    const element = host.current;
    let disposed = false;
    let cleanup = () => {};
    async function setup() {
      const THREE = await import('three');
      if (disposed) return;
      let renderer;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); }
      catch { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setClearColor(0x000000, 0);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.autoUpdate = false;
      renderer.shadowMap.needsUpdate = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      renderer.domElement.setAttribute('aria-hidden', 'true');
      element.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, .1, 80);
      camera.position.set(...cameras[0].position);
      const target = new THREE.Vector3(...cameras[0].target);
      const desired = new THREE.Vector3();
      const desiredTarget = new THREE.Vector3();
      const building = new THREE.Group();
      scene.add(building);
      scene.add(new THREE.HemisphereLight('#b5e5ff', '#101528', 2.2));
      const key = new THREE.DirectionalLight('#d4e8ff', 4);
      key.position.set(3, 9, 6); key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: .5, far: 30 });
      key.shadow.normalBias = .025;
      scene.add(key);
      const warmLight = new THREE.PointLight('#f4bc85', 28, 12, 2);
      warmLight.position.set(-1, 2.5, 2); scene.add(warmLight);
      const rim = new THREE.DirectionalLight('#48c7e3', 3);
      rim.position.set(-6, 4, -4); scene.add(rim);
      const materials = [];
      const material = (options) => { const m = new THREE.MeshStandardMaterial(options); materials.push(m); return m; };
      const stone = material({ color: '#283845', roughness: .6, metalness: .4 });
      const trim = material({ color: '#708791', roughness: .3, metalness: .65 });
      const dark = material({ color: '#091821', roughness: .28, metalness: .55 });
      const glass = material({ color: '#24778a', roughness: .18, metalness: .55, transparent: true, opacity: .42 });
      const cyan = material({ color: '#92efff', emissive: '#43c5dc', emissiveIntensity: 2 });
      const amber = material({ color: '#ffdfb7', emissive: '#efad65', emissiveIntensity: 1.2 });
      const edgeMaterial = new THREE.LineBasicMaterial({ color: '#6adeff', transparent: true, opacity: .85 });
      const edges = new THREE.Group(); edges.visible = false; building.add(edges);
      function mesh(geometry, mat, position, rotation) {
        const object = new THREE.Mesh(geometry, mat);
        object.position.set(...position);
        if (rotation) object.rotation.set(...rotation);
        object.castShadow = true; object.receiveShadow = true; building.add(object);
        if (mat !== cyan && mat !== amber) {
          const edge = new THREE.LineSegments(new THREE.EdgesGeometry(geometry), edgeMaterial);
          edge.position.copy(object.position); edge.rotation.copy(object.rotation); edges.add(edge);
        }
        return object;
      }
      const box = (size, mat, pos) => mesh(new THREE.BoxGeometry(...size), mat, pos);
      // A semantic compute graph: intelligence at the center, services around it.
      const core = mesh(new THREE.IcosahedronGeometry(.85, 1), glass, [0,1.6,0]);
      const crown = mesh(new THREE.IcosahedronGeometry(.6, 1), cyan, [0,1.6,0]);
      const coreWire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.06,1)), edgeMaterial);
      coreWire.position.set(0,1.6,0);building.add(coreWire);
      const halo = mesh(new THREE.TorusGeometry(1.4,.012,8,120), cyan, [0,1.6,0], [1.1,.2,.4]);
      mesh(new THREE.TorusGeometry(1.7,.008,8,120), trim, [0,1.6,0], [.2,1.1,.8]);
      const satellites = [
        { label:'AWS CLOUD', position:[-2.7,2.5,.1], kind:'cloud' },
        { label:'DATA PIPELINES', position:[2.6,.45,.7], kind:'data' },
        { label:'AUTOMATION', position:[2.5,2.7,-.3], kind:'code' },
        { label:'SECURITY', position:[-2.3,.2,1.2], kind:'security' },
        { label:'RAG / CONTEXT', position:[.2,3.7,-1], kind:'context' },
      ];
      const labelTextures=[];const labelMaterials=[];const packets=[];
      function label(text, position) {
        const canvas=document.createElement('canvas');canvas.width=768;canvas.height=112;
        const ctx=canvas.getContext('2d');if(!ctx)return;
        ctx.fillStyle='#0b1d2ce8';ctx.fillRect(90,12,588,80);ctx.fillStyle='#c3e6ed';ctx.font='500 34px monospace';ctx.textAlign='center';ctx.fillText(text,384,65);
        const texture=new THREE.CanvasTexture(canvas);labelTextures.push(texture);
        const mat=new THREE.SpriteMaterial({map:texture,transparent:true,depthTest:false});labelMaterials.push(mat);
        const sprite=new THREE.Sprite(mat);sprite.position.set(...position);sprite.scale.set(2.5,.365,1);scene.add(sprite);
      }
      label('APPLIED AI',[0,.35,0]);
      for(const {label:text,position:p,kind} of satellites){
        const [x,y,z]=p;
        if(kind==='data'){
          for(let i=0;i<3;i++){
            mesh(new THREE.CylinderGeometry(.43,.43,.24,40),dark,[x,y+i*.28,z]);
            mesh(new THREE.TorusGeometry(.43,.015,8,48),cyan,[x,y+i*.28+.12,z],[Math.PI/2,0,0]);
          }
        }else if(kind==='cloud'){
          for(const [dx,dy,r] of [[-.42,0,.34],[0,.18,.48],[.42,0,.32]])mesh(new THREE.SphereGeometry(r,24,16),glass,[x+dx,y+dy,z]);
          box([1.05,.18,.35],trim,[x,y-.22,z]);
        }else if(kind==='security'){
          mesh(new THREE.OctahedronGeometry(.5),trim,p);
          mesh(new THREE.TorusGeometry(.65,.018,8,60),cyan,p,[.4,.7,0]);
        }else{
          box([.95,.65,.16],dark,p);
          for(let j=0;j<3;j++)box([.65-j*.12,.025,.025],kind==='code'?amber:cyan,[x-.05,y+.18-j*.16,z+.1]);
          box([1.08,.025,.2],trim,[x,y-.36,z]);
        }
        label(text,[x,y-.65,z]);
        const start=new THREE.Vector3(0,1.6,0),end=new THREE.Vector3(...p);
        const mid=start.clone().lerp(end,.5);mid.y+=.35;
        const curve=new THREE.QuadraticBezierCurve3(start,mid,end);
        const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(48)),edgeMaterial);scene.add(line);
        const packet=mesh(new THREE.SphereGeometry(.045,10,8),cyan,[0,1.6,0]);
        packets.push({packet,curve,offset:packets.length*.17});
      }
      const grid = new THREE.GridHelper(26,32,'#163548','#0a1c29');grid.position.y=-1.25;grid.material.transparent=true;grid.material.opacity=.12;scene.add(grid);
      const particleGeometry = new THREE.BufferGeometry();
      const positions = [];
      // Deterministic placement keeps the composition repeatable.
      for(let i=0;i<90;i++) positions.push(Math.sin(i*127.1)*12, .6+(i%17)*.35, Math.cos(i*31.7)*10);
      particleGeometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
      const particleMaterial = new THREE.PointsMaterial({color:'#a8ddeb',size:.023,transparent:true,opacity:.5});
      const particles = new THREE.Points(particleGeometry,particleMaterial);scene.add(particles);
      let frame=0, visible=true, time=0, last=0, pointerX=0, pointerY=0, dirty=true;
      let previousView=-1, previousBlueprint=false, previousMotion=false;
      function render(stamp) {
        frame=requestAnimationFrame(render);
        const dt=Math.min((stamp-last)/1000||0,.05);last=stamp;
        if(!visible || document.hidden) return;
        const {view: index,blueprint: wire,reduced: reduce,paused: pause}=settings.current;
        const animate=!reduce&&!pause;
        if(index!==previousView||wire!==previousBlueprint||animate!==previousMotion) dirty=true;
        if(!animate&&!dirty) return;
        const preset=cameras[index] || cameras[0];
        desired.set(...preset.position);desiredTarget.set(...preset.target);
        if(animate){time+=dt;desired.x+=pointerX*.45;desired.y+=pointerY*.25;}
        const blend=animate?1-Math.exp(-dt*2.4):1;
        camera.position.lerp(desired,blend); target.lerp(desiredTarget,blend);camera.lookAt(target);
        crown.rotation.y=time*.16;core.rotation.y=-time*.06;coreWire.rotation.y=-time*.06;halo.rotation.z=time*.025;
        packets.forEach(({packet,curve,offset})=>packet.position.copy(curve.getPoint((time*.12+offset)%1)));
        particles.rotation.y=time*.006;
        edges.visible=wire;
        if(wire!==previousBlueprint) renderer.shadowMap.needsUpdate=true;
        materials.forEach(m=>{ if(m!==cyan&&m!==amber){m.wireframe=wire;} });
        renderer.render(scene,camera);
        element.dataset.view=String(index); element.dataset.blueprint=String(wire);
        previousView=index;previousBlueprint=wire;previousMotion=animate;dirty=false;
      }
      const resize=new ResizeObserver(()=>{
        const {width,height}=element.getBoundingClientRect();
        renderer.setSize(width,height);camera.aspect=width/height;camera.updateProjectionMatrix();dirty=true;
      });resize.observe(element);
      const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;dirty=true;});observer.observe(element);
      const move=e=>{if(e.pointerType!=='mouse')return;const r=element.getBoundingClientRect();pointerX=(e.clientX-r.left)/r.width-.5;pointerY=(e.clientY-r.top)/r.height-.5;};
      const leave=()=>{pointerX=0;pointerY=0;};
      const contextLost=e=>{e.preventDefault();setReady(false);};
      element.addEventListener('pointermove',move);element.addEventListener('pointerleave',leave);
      renderer.domElement.addEventListener('webglcontextlost',contextLost);
      frame=requestAnimationFrame(render);setReady(true);
      cleanup=()=>{
        cancelAnimationFrame(frame);resize.disconnect();observer.disconnect();
        element.removeEventListener('pointermove',move);element.removeEventListener('pointerleave',leave);
        renderer.domElement.removeEventListener('webglcontextlost',contextLost);
        scene.traverse(o=>{o.geometry?.dispose();});
        materials.forEach(m=>m.dispose());labelTextures.forEach(t=>t.dispose());labelMaterials.forEach(m=>m.dispose());edgeMaterial.dispose();particleMaterial.dispose();grid.material.dispose();
        renderer.dispose();renderer.domElement.remove();
      };
    }
    setup().catch(()=>{});
    return()=>{disposed=true;cleanup();};
  },[]);

  return <figure className="quiet-scene cinematic-scene" aria-label="Interactive cloud and AI network: AWS, data pipelines, automation, security, and RAG context connected to an intelligence core.">
    <div className="scene-canvas" ref={host} data-ready={ready}>
      <svg className="scene-fallback" viewBox="0 0 800 700" aria-hidden="true"><g fill="none" stroke="#72b8ca" strokeWidth="1.5"><circle cx="400" cy="340" r="80"/><ellipse cx="400" cy="340" rx="118" ry="44" transform="rotate(-30 400 340)"/>{[[170,200],[640,200],[640,490],[180,490],[400,120]].map(([x,y])=><g key={x+','+y}><path d={`M400 340L${x} ${y}`}/><circle cx={x} cy={y} r="36"/></g>)}</g><g fill="#c3e6ed" fontFamily="monospace" fontSize="17" textAnchor="middle"><text x="400" y="345">APPLIED AI</text><text x="170" y="260">AWS CLOUD</text><text x="640" y="260">AUTOMATION</text><text x="640" y="550">DATA PIPELINES</text><text x="180" y="550">SECURITY</text><text x="400" y="65">RAG / CONTEXT</text></g></svg>
    </div>
    <div className="scene-caption"><span>CLOUD + AI / CONNECTED SYSTEMS</span>{ready&&!reduced&&<button type="button" aria-pressed={paused} onClick={()=>setPaused(v=>!v)}>{paused?'Resume motion':'Pause motion'}</button>}</div>
  </figure>;
}
