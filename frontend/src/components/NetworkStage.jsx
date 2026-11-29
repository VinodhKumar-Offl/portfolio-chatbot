import { useEffect, useRef, useState } from 'react';

const satellites = { cloud: [-2.8, .65, -1.65], ai: [2.65, .65, -1.7], data: [2.7, .65, 1.85], security: [-2.7, .65, 1.9] };
const positions = { web: [0, .65, 0], ...satellites };
const names = { web: 'Web & apps', cloud: 'Cloud', ai: 'AI', data: 'Data', security: 'Security' };

export default function NetworkStage({ active, onSelect, blueprint, paused, reduced, progress }) {
  const host = useRef(null);
  const labels = useRef({});
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const settings = useRef({ active, onSelect, blueprint, paused, reduced, progress });
  useEffect(() => { settings.current = { active, onSelect, blueprint, paused, reduced, progress }; }, [active, onSelect, blueprint, paused, reduced, progress]);

  useEffect(() => {
    const element = host.current;
    let disposed = false;
    let cleanup = () => {};
    async function setup() {
      const [THREE, { RoundedBoxGeometry }, { RoomEnvironment }] = await Promise.all([
        import('three'), import('three/examples/jsm/geometries/RoundedBoxGeometry.js'), import('three/examples/jsm/environments/RoomEnvironment.js'),
      ]);
      if (disposed) return;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      renderer.setClearColor(0, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.3;
      renderer.domElement.setAttribute('aria-hidden', 'true');
      element.prepend(renderer.domElement);
      const scene = new THREE.Scene();
      const environment = new RoomEnvironment();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envMap = pmrem.fromScene(environment, .04);
      scene.environment = envMap.texture;
      scene.environmentIntensity = .65;
      environment.dispose(); pmrem.dispose();
      const camera = new THREE.PerspectiveCamera(35, 1, .1, 80);
      camera.position.set(9, 9, 13);
      const look = new THREE.Vector3(0, .65, 0);
      const desiredCamera = new THREE.Vector3();
      const desiredLook = new THREE.Vector3();
      const keyLight = new THREE.DirectionalLight('#eee9ff', 2);
      keyLight.position.set(3, 8, 5);scene.add(keyLight);
      const rim = new THREE.DirectionalLight('#a99aff', 2.5);rim.position.set(-4, 4, -4);scene.add(rim);
      scene.add(new THREE.HemisphereLight('#eef0ff', '#4d4461', 1.8));
      const materials = [];
      function material(color, metalness = .4, roughness = .3) {
        const m = new THREE.MeshStandardMaterial({ color, metalness, roughness });materials.push(m);return m;
      }
      const ceramic = material('#eeeaf6', .35, .25);
      const metal = material('#68617e', .85, .24);
      const dark = material('#242137', .6, .3);
      const accent = material('#8270d6', .55, .2);
      const glow = material('#b8a4ff', .2, .25);glow.emissive.set('#8062dc');glow.emissiveIntensity = 1;
      const board = material('#d6d0e3', .45, .4);
      const surface = material('#d0c8dd', .35, .45);
      const baseMat = material('#aaa2bb', .6, .35);
      const interactive = [];
      const modules = {};
      const allMeshes = [];
      const add = (parent, geometry, mat, position = [0, 0, 0]) => {
        const mesh = new THREE.Mesh(geometry, mat);mesh.position.set(...position);parent.add(mesh);allMeshes.push(mesh);return mesh;
      };
      const box = (parent, size, mat, position, radius = .06) => add(parent, new RoundedBoxGeometry(...size, 3, radius), mat, position);
      const disc = (parent, radius, height, mat, position) => add(parent, new THREE.CylinderGeometry(radius, radius, height, 80), mat, position);
      const torus = (parent, radius, tube, mat, position) => { const m = add(parent, new THREE.TorusGeometry(radius, tube, 10, 96), mat, position);m.rotation.x = Math.PI / 2;return m; };
      const platform = new THREE.Group();scene.add(platform);
      box(platform, [8.1, .24, 6.1], baseMat, [0, -.02, 0], .12);
      box(platform, [7.95, .16, 5.95], board, [0, .16, 0], .1);
      box(platform, [7.7, .025, 5.7], surface, [0, .255, 0], .09);
      // The main application processor and its connector pins.
      box(scene, [1.9, .18, 1.9], dark, [0, .38, 0]);
      box(scene, [1.55, .18, 1.55], metal, [0, .56, 0]);
      box(scene, [1.27, .19, 1.27], accent, [0, .74, 0]);
      box(scene, [1.03, .035, 1.03], ceramic, [0, .855, 0]);
      for (let side = 0; side < 4; side++) for (let j = 0; j < 8; j++) {
        const angle = side * Math.PI / 2;
        const pin = box(scene, [.055, .055, .22], metal, [0, .45, 0], .01);
        pin.position.x = Math.cos(angle) * (j * .18 - .63) - Math.sin(angle) * 1.01;
        pin.position.z = Math.sin(angle) * (j * .18 - .63) + Math.cos(angle) * 1.01;
        pin.rotation.y = angle;
      }
      for (let j = 0; j < 3; j++) box(scene, [.52 - j * .12, .014, .035], accent, [-.1, .88, -.2 + j * .17], .005);
      const processorHit = add(scene, new THREE.BoxGeometry(2, .7, 2), new THREE.MeshBasicMaterial({ visible: false }), [0, .6, 0]);
      processorHit.userData.domain = 'web';interactive.push(processorHit);
      // Four tangible components share the same surface and connectors.
      for (const [id, p] of Object.entries(satellites)) {
        const group = new THREE.Group();group.position.set(...p);group.userData.domain = id;scene.add(group);modules[id] = group;
        disc(group, .75, .1, metal, [0, -.28, 0]);
        disc(group, .7, .075, dark, [0, -.2, 0]);
        torus(group, .69, .018, glow, [0, -.145, 0]);
        const hit = add(group, new THREE.CylinderGeometry(.78, .78, 1.6, 16), new THREE.MeshBasicMaterial({ visible: false }), [0, .4, 0]);
        hit.userData.domain = id;interactive.push(hit);
      }
      // Three floating server blades make the cloud infrastructure tangible.
      const cloudRack = new THREE.Group();cloudRack.rotation.y = .42;modules.cloud.add(cloudRack);
      for (let tier = 0; tier < 3; tier++) {
        const blade = new THREE.Group();blade.position.y = .03 + tier * .32;cloudRack.add(blade);
        box(blade, [1.14, .22, .68], ceramic, [0, 0, 0], .05);
        box(blade, [1.02, .14, .035], dark, [0, 0, .35], .025);
        for (let vent = 0; vent < 7; vent++) box(blade, [.025, .075, .012], metal, [-.4 + vent * .075, 0, .375], .005);
        for (const x of [.31, .43]) add(blade, new THREE.SphereGeometry(.022, 12, 8), glow, [x, 0, .378]);
        box(blade, [.78, .008, .028], accent, [0, .114, -.12], .004);
        box(blade, [.78, .008, .028], metal, [0, .114, .02], .004);
        for (const side of [-1, 1]) box(blade, [.035, .12, .12], metal, [side * .577, 0, .23], .01);
      }
      // A compact assistant robot: a clear silhouette with a lit visor and articulated arms.
      const robot = new THREE.Group();robot.rotation.y = .42;modules.ai.add(robot);
      box(robot, [.56, .43, .4], ceramic, [0, .4, 0], .09);
      box(robot, [.34, .21, .045], dark, [0, .41, .215], .035);
      box(robot, [.16, .025, .02], glow, [0, .44, .245], .008);
      box(robot, [.09, .025, .02], accent, [0, .37, .245], .008);
      disc(robot, .1, .12, metal, [0, .68, 0]);
      const robotHead = new THREE.Group();robotHead.position.set(0, .98, 0);robot.add(robotHead);
      box(robotHead, [.83, .57, .56], ceramic, [0, 0, 0], .12);
      box(robotHead, [.68, .29, .045], dark, [0, -.005, .29], .065);
      const eyes = [-.16, .16].map(x => box(robotHead, [.11, .085, .025], glow, [x, .015, .323], .025));
      box(robotHead, [.16, .018, .025], metal, [0, -.095, .323], .007);
      disc(robotHead, .018, .17, metal, [0, .36, 0]);
      add(robotHead, new THREE.SphereGeometry(.055, 16, 12), glow, [0, .47, 0]);
      for (const side of [-1, 1]) {
        add(robot, new THREE.SphereGeometry(.09, 16, 12), metal, [side * .35, .52, 0]);
        const arm = box(robot, [.13, .31, .17], ceramic, [side * .4, .35, 0], .055);arm.rotation.z = side * .15;
        add(robot, new THREE.SphereGeometry(.075, 16, 12), accent, [side * .42, .16, 0]);
        box(robot, [.13, .18, .16], metal, [side * .15, .08, 0], .025);
        box(robot, [.22, .11, .3], ceramic, [side * .15, -.065, .05], .035);
      }
      const data = modules.data;
      for (let i = 0; i < 3; i++) {
        disc(data, .49, .23, ceramic, [0, .04 + i * .29, 0]);
        torus(data, .485, .018, accent, [0, .16 + i * .29, 0]);
        const led = add(data, new THREE.SphereGeometry(.035, 10, 8), glow, [.2, .04 + i * .29, .45]);led.name = 'indicator';
      }
      const shieldShape = new THREE.Shape();shieldShape.moveTo(-.45, .8);shieldShape.lineTo(0, 1);shieldShape.lineTo(.45, .8);shieldShape.lineTo(.39, .22);shieldShape.quadraticCurveTo(.3, -.02, 0, -.23);shieldShape.quadraticCurveTo(-.3, -.02, -.39, .22);shieldShape.closePath();
      const shield = add(modules.security, new THREE.ExtrudeGeometry(shieldShape, { depth: .13, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: .045, bevelThickness: .04 }), ceramic, [0, .13, 0]);shield.rotation.y = .45;
      const lock = box(modules.security, [.27, .25, .09], accent, [.1, .55, .2], .04);lock.rotation.y = .45;
      const lockLoop = add(modules.security, new THREE.TorusGeometry(.1, .025, 10, 24, Math.PI), metal, [.1, .7, .2]);lockLoop.rotation.y = .45;
      const paths = [], packets = [];
      for (const [id, p] of Object.entries(satellites)) {
        const points = [new THREE.Vector3(Math.sign(p[0]) * .9, .3, Math.sign(p[2]) * .3), new THREE.Vector3(p[0] * .5, .3, Math.sign(p[2]) * .3), new THREE.Vector3(p[0] * .5, .3, p[2]), new THREE.Vector3(p[0], .3, p[2])];
        const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', .12);
        const pathMaterial = material('#a095ba', .45, .3);
        add(scene, new THREE.TubeGeometry(curve, 56, .024, 8, false), pathMaterial);
        paths.push({ id, material: pathMaterial });
        const packet = add(scene, new THREE.SphereGeometry(.055, 12, 8), glow);
        packets.push({ mesh: packet, curve, offset: packets.length * .23 });
      }
      const wireMaterial = new THREE.LineBasicMaterial({ color:'#9b87e8',transparent:true,opacity:.65 });
      const wire = new THREE.Group();scene.add(wire);wire.visible = false;
      scene.updateMatrixWorld(true);
      allMeshes.filter(mesh => mesh.material.visible !== false).forEach(mesh => { const edges = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 25), wireMaterial);edges.applyMatrix4(mesh.matrixWorld);wire.add(edges); });
      const scan = add(scene, new THREE.PlaneGeometry(8, 6), new THREE.MeshBasicMaterial({ color:'#9f83fa', transparent:true, opacity:.08, side:THREE.DoubleSide, depthWrite:false }), [0, 1, 0]);scan.rotation.x = -Math.PI / 2;scan.visible = false;
      // A soft contact shadow grounds the hardware without a heavy postprocessing pass.
      const shadowCanvas = document.createElement('canvas');shadowCanvas.width=128;shadowCanvas.height=128;
      const ctx = shadowCanvas.getContext('2d');const gradient = ctx.createRadialGradient(64,64,8,64,64,64);gradient.addColorStop(0,'rgba(15,9,31,.32)');gradient.addColorStop(1,'rgba(15,9,31,0)');ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
      const shadowTexture = new THREE.CanvasTexture(shadowCanvas);const shadowMaterial = new THREE.MeshBasicMaterial({ map:shadowTexture, transparent:true, depthWrite:false });
      const shadow = add(scene, new THREE.PlaneGeometry(13,11), shadowMaterial, [0,-.17,0]);shadow.rotation.x=-Math.PI/2;
      let visible = true, dirty = true, frame = 0, last = 0, time = 0, previous = '', drag = null, yaw = 0, pitch = 0, pointerX = 0, pointerY = 0;
      const themeRoot = element.closest('.studio-portfolio');
      function applyTheme() {
        const isDark = themeRoot.classList.contains('theme-dark');
        ceramic.color.set(isDark ? '#9c95b2' : '#d9d3e3');board.color.set(isDark ? '#262336' : '#bdb3ce');baseMat.color.set(isDark ? '#343044' : '#aba1bc');surface.color.set(isDark ? '#282335' : '#c9c0d7');
        dark.color.set(isDark ? '#151322' : '#393249');metal.color.set(isDark ? '#746b8b' : '#746b83');
        renderer.toneMappingExposure = isDark ? .95 : 1.05;dirty=true;
      }
      applyTheme();const mutation = new MutationObserver(applyTheme);mutation.observe(themeRoot,{attributes:true,attributeFilter:['class']});
      const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2(), projection = new THREE.Vector3();
      function hitAt(event) { const r=element.getBoundingClientRect();pointer.set((event.clientX-r.left)/r.width*2-1,-(event.clientY-r.top)/r.height*2+1);raycaster.setFromCamera(pointer,camera);return raycaster.intersectObjects(interactive,false)[0]?.object.userData.domain; }
      const down = event => { if(event.target !== renderer.domElement)return;drag={x:event.clientX,y:event.clientY,startX:event.clientX,startY:event.clientY,moved:false};if(event.pointerType==='mouse')renderer.domElement.setPointerCapture(event.pointerId); };
      const move = event => {
        const r=element.getBoundingClientRect();pointerX=(event.clientX-r.left)/r.width-.5;pointerY=(event.clientY-r.top)/r.height-.5;
        if(drag){const dx=event.clientX-drag.x,dy=event.clientY-drag.y;if(event.pointerType==='mouse'){yaw+=dx*.005;pitch=Math.max(-.3,Math.min(.3,pitch+dy*.003));}drag.x=event.clientX;drag.y=event.clientY;drag.moved ||= Math.hypot(event.clientX-drag.startX,event.clientY-drag.startY)>5;dirty=true;}
        renderer.domElement.style.cursor=drag?'grabbing':hitAt(event)?'pointer':'grab';
      };
      const up = event => { if(event.type!=='pointercancel'&&drag&&!drag.moved){const hit=hitAt(event);if(hit)settings.current.onSelect(hit);}drag=null;renderer.domElement.style.cursor='grab'; };
      const leave = () => {pointerX=0;pointerY=0;};
      element.addEventListener('pointerdown',down);element.addEventListener('pointermove',move);element.addEventListener('pointerup',up);element.addEventListener('pointercancel',up);element.addEventListener('pointerleave',leave);
      const resize = new ResizeObserver(() => {const {width,height}=element.getBoundingClientRect();if(!width||!height)return;renderer.setSize(width,height);camera.aspect=width/height;camera.updateProjectionMatrix();dirty=true;});resize.observe(element);
      const visibility = new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;dirty=true;},{rootMargin:'100px'});visibility.observe(element);
      const unsubscribe = progress.on('change',()=>{dirty=true;});
      function render(stamp) {
        frame=requestAnimationFrame(render);const dt=Math.min((stamp-last)/1000||0,.05);last=stamp;
        if(!visible||document.hidden)return;
        const state=settings.current;const animate=!state.reduced&&!state.paused;
        const signature=`${state.active}/${state.blueprint}/${animate}`;
        if(signature!==previous){dirty=true;if(state.active==='overview'){yaw=0;pitch=0;}}
        if(!animate&&!dirty)return;
        if(animate)time+=dt;
        const scroll=state.reduced ? .5 : state.progress.get();
        const selected=positions[state.active];
        const mobile=camera.aspect<1;
        if(selected){desiredLook.set(selected[0],.85,selected[2]);desiredCamera.set(selected[0]+4.5,4.5,selected[2]+6.5);}
        else{desiredLook.set(0,.65,0);desiredCamera.set(8.2-scroll*2,8.5-scroll*2.5,12-scroll*1.5);}
        if(mobile)desiredCamera.sub(desiredLook).multiplyScalar(1.5).add(desiredLook);
        const horizontal=Math.atan2(desiredCamera.x,desiredCamera.z)+yaw;
        const radius=Math.hypot(desiredCamera.x,desiredCamera.z);desiredCamera.x=Math.sin(horizontal)*radius;desiredCamera.z=Math.cos(horizontal)*radius;desiredCamera.y+=pitch*10;
        if(animate&&!drag){desiredCamera.x+=pointerX*.55;desiredCamera.y+=pointerY*.3;}
        const blend=state.reduced?1:1-Math.exp(-dt*3.5);camera.position.lerp(desiredCamera,blend);look.lerp(desiredLook,blend);camera.lookAt(look);
        robotHead.rotation.y=state.blueprint?0:Math.sin(time*.6)*.12;
        cloudRack.position.y=state.blueprint?0:Math.sin(time*.7)*.025;
        eyes.forEach(eye=>{eye.scale.y=state.blueprint?1:(time%5.7>5.52 ? .12 : 1);});
        packets.forEach(({mesh,curve,offset})=>mesh.position.copy(curve.getPoint((time*.16+offset)%1)));
        paths.forEach(path=>path.material.color.set(state.active===path.id?'#a786ff':'#80748f'));
        if(signature!==previous){
          wire.visible=state.blueprint;scan.visible=state.blueprint;
          allMeshes.forEach(mesh=>{if(mesh!==scan&&mesh!==shadow&&mesh.material.visible!==false)mesh.visible=!state.blueprint||mesh.material===glow;});
        }
        if(state.blueprint)scan.position.y=.3+(Math.sin(time*.8)+1)*.65;
        renderer.render(scene,camera);
        for(const [id,p] of Object.entries(positions)){
          const label=labels.current[id];if(!label)continue;
          projection.set(p[0],p[1]+(id==='ai'?1.65:id==='web' ? .65 : 1.2),p[2]).project(camera);
          const left=projection.x*.5+.5,top=-projection.y*.5+.5,margin=50/element.clientWidth;
          label.style.left=`${left*100}%`;label.style.top=`${top*100}%`;
          label.style.visibility=left>margin&&left<1-margin&&top>.14&&top<.85?'visible':'hidden';
        }
        element.dataset.camera=camera.position.toArray().map(v=>v.toFixed(3)).join(',');element.dataset.view=state.active;element.dataset.blueprint=String(state.blueprint);
        previous=signature;dirty=!state.reduced&&(camera.position.distanceTo(desiredCamera)>.002||look.distanceTo(desiredLook)>.002);
      }
      const lost=event=>{event.preventDefault();setReady(false);setUnavailable(true);};renderer.domElement.addEventListener('webglcontextlost',lost);
      frame=requestAnimationFrame(render);setReady(true);
      cleanup=()=>{cancelAnimationFrame(frame);resize.disconnect();visibility.disconnect();mutation.disconnect();unsubscribe();element.removeEventListener('pointerdown',down);element.removeEventListener('pointermove',move);element.removeEventListener('pointerup',up);element.removeEventListener('pointercancel',up);element.removeEventListener('pointerleave',leave);renderer.domElement.removeEventListener('webglcontextlost',lost);const geos=new Set(),mats=new Set();scene.traverse(o=>{if(o.geometry)geos.add(o.geometry);if(o.material)mats.add(o.material);});geos.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());shadowTexture.dispose();envMap.dispose();renderer.dispose();renderer.domElement.remove();};
    }
    setup().catch(()=>{if(!disposed)setUnavailable(true);});
    return()=>{disposed=true;cleanup();};
  },[]);

  return <div className="network-stage" ref={host} data-ready={ready} role="group" aria-label="Interactive 3D skills scene: web processor, AI robot, cloud servers, data, and security">
    {!ready&&<div className="network-loading">{unavailable?'Explore the connected system using the component controls below.':'Preparing the connected system…'}</div>}
    <div className="network-labels" aria-hidden={!ready}>{Object.keys(positions).map(id=><button key={id} type="button" tabIndex={ready?0:-1} className={active===id?'network-label active':'network-label'} ref={node=>{labels.current[id]=node;}} onClick={()=>onSelect(id)} aria-pressed={active===id} aria-controls="network-skills-panel">{names[id]} <span>↗</span></button>)}</div>
  </div>;
}
