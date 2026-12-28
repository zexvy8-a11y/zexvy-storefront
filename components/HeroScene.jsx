'use client';
import {Suspense,useEffect,useRef} from 'react';
import {Canvas,useFrame} from '@react-three/fiber';
import {Center,ContactShadows,Text3D} from '@react-three/drei';

function Wordmark({reduce,mobile}){
  const group=useRef();
  const pointer=useRef({x:0,y:0});

  useEffect(()=>{
    const onMove=e=>{
      pointer.current.x=(e.clientX/window.innerWidth)*2-1;
      pointer.current.y=-((e.clientY/window.innerHeight)*2-1);
    };
    window.addEventListener('pointermove',onMove,{passive:true});
    return ()=>window.removeEventListener('pointermove',onMove);
  },[]);

  useFrame(state=>{
    if(!group.current||reduce) return;
    const t=state.clock.elapsedTime;
    group.current.rotation.y=Math.sin(t*0.55)*0.42+pointer.current.x*0.38;
    group.current.rotation.x=Math.sin(t*0.4)*0.08+pointer.current.y*0.22;
    group.current.position.y=Math.sin(t*0.9)*0.06;
  });

  const dripSize=mobile?0.92:1.28;
  const klassySize=mobile?0.84:1.16;
  const depth=mobile?0.14:0.24;

  return <group ref={group}>
    <Center>
      <group>
        <Text3D
          font="/fonts/anton.typeface.json"
          size={dripSize}
          height={depth}
          bevelEnabled={!mobile}
          bevelThickness={0.018}
          bevelSize={0.012}
          bevelSegments={mobile?1:3}
          curveSegments={mobile?4:8}
          letterSpacing={0.02}
          position={[-2.35,-0.42,0]}
          rotation={[0,0,-0.08]}
        >
          ZEX
          <meshStandardMaterial color="#c8ff1f" metalness={0.12} roughness={0.28} emissive="#c8ff1f" emissiveIntensity={0.22}/>
        </Text3D>
        <mesh position={[0.02,0.02,0.04]}>
          <boxGeometry args={[0.045,0.72,0.08]}/>
          <meshStandardMaterial color="#c8ff1f" emissive="#c8ff1f" emissiveIntensity={0.2}/>
        </mesh>
        <Text3D
          font="/fonts/playfair.typeface.json"
          size={klassySize}
          height={depth*0.9}
          bevelEnabled={!mobile}
          bevelThickness={0.014}
          bevelSize={0.01}
          bevelSegments={mobile?1:3}
          curveSegments={mobile?5:10}
          letterSpacing={0.01}
          position={[0.22,-0.38,0]}
        >
          VY
          <meshStandardMaterial color="#eee6d6" metalness={0.18} roughness={0.38}/>
        </Text3D>
      </group>
    </Center>
  </group>;
}

export default function HeroScene({reduce,mobile}){
  return <Canvas
    dpr={mobile?1:[1,1.5]}
    camera={{position:[0,0,5.1],fov:34}}
    gl={{antialias:!mobile,alpha:true,powerPreference:mobile?'low-power':'high-performance'}}
    frameloop={reduce?'demand':'always'}
    style={{width:'100%',height:'100%',pointerEvents:'none'}}
  >
    <ambientLight intensity={1.05}/>
    <directionalLight position={[2.5,3.5,4]} intensity={1.85} color="#ffffff"/>
    <directionalLight position={[-3,-0.5,2]} intensity={0.7} color="#c8ff1f"/>
    <Suspense fallback={null}>
      <Wordmark reduce={reduce} mobile={mobile}/>
    </Suspense>
    {!mobile&&!reduce&&<ContactShadows position={[0,-0.85,0]} opacity={0.28} scale={7} blur={2.2} far={2.4}/>}
  </Canvas>;
}
