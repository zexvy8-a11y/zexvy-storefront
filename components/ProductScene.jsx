'use client';
import {Suspense,useEffect,useMemo,useState} from 'react';
import {Canvas} from '@react-three/fiber';
import {useLoader} from '@react-three/fiber';
import {Bounds,Center,ContactShadows,OrbitControls,useGLTF} from '@react-three/drei';
import {ACESFilmicToneMapping,CanvasTexture,SRGBColorSpace,TextureLoader} from 'three';
import Catch3D from './Catch3D';

function PlaceholderCard({title}){
  const texture=useMemo(()=>{
    const canvas=document.createElement('canvas');
    canvas.width=768;canvas.height=960;
    const ctx=canvas.getContext('2d');
    ctx.fillStyle='#12264a';
    ctx.fillRect(0,0,768,960);
    ctx.fillStyle='#c8ff1f';
    ctx.fillRect(0,0,28,960);
    ctx.fillStyle='#eee6d6';
    ctx.font='700 72px Impact, sans-serif';
    ctx.fillText('ZEXVY',72,180);
    ctx.font='400 36px Georgia, serif';
    wrap(ctx,title||'Zexvy',72,280,620,48);
    const map=new CanvasTexture(canvas);
    map.colorSpace=SRGBColorSpace;
    return map;
  },[title]);
  useEffect(()=>()=>texture.dispose(),[texture]);
  return <CardMesh front={texture} back={texture}/>;
}

function wrap(ctx,text,x,y,max,line){
  const words=String(text).split(' ');
  let row='';
  for(const word of words){
    const next=row?`${row} ${word}`:word;
    if(ctx.measureText(next).width>max){ctx.fillText(row,x,y);row=word;y+=line}
    else row=next;
  }
  if(row) ctx.fillText(row,x,y);
}

function CardMesh({front,back}){
  return <group>
    <mesh>
      <boxGeometry args={[1.55,2.05,0.18]}/>
      <meshStandardMaterial attach="material-0" color="#c8ff1f" roughness={0.4}/>
      <meshStandardMaterial attach="material-1" color="#eee6d6" roughness={0.45}/>
      <meshStandardMaterial attach="material-2" color="#c8ff1f" roughness={0.4}/>
      <meshStandardMaterial attach="material-3" color="#12264a" roughness={0.5}/>
      <meshStandardMaterial attach="material-4" map={front} roughness={0.45} metalness={0.05}/>
      <meshStandardMaterial attach="material-5" map={back} roughness={0.5} metalness={0.04}/>
    </mesh>
  </group>;
}

function PhotoCard({images,title}){
  const frontUrl=images[0]?.url;
  const backUrl=images[1]?.url||frontUrl;
  const textures=useLoader(TextureLoader,[frontUrl,backUrl].filter(Boolean),loader=>{loader.setCrossOrigin('anonymous')});
  const list=Array.isArray(textures)?textures:[textures];
  list.forEach(t=>{if(t) t.colorSpace=SRGBColorSpace});
  if(!frontUrl) return <PlaceholderCard title={title}/>;
  return <CardMesh front={list[0]} back={list[1]||list[0]}/>;
}

function GltfModel({url}){
  const {scene}=useGLTF(url);
  const cloned=useMemo(()=>scene.clone(true),[scene]);
  return <Bounds fit clip observe margin={1.15}>
    <Center>
      <primitive object={cloned}/>
    </Center>
  </Bounds>;
}

function Stage({modelUrl,images,title,reduce,mobile,onModelFail}){
  return <>
    <ambientLight intensity={mobile?1.9:1.55}/>
    <hemisphereLight args={['#fffdf6','#2a4570',mobile?1.15:0.9]}/>
    <directionalLight position={[3,4,7]} intensity={mobile?2.8:2.25}/>
    <directionalLight position={[-4,1,3]} intensity={mobile?1.05:0.8} color="#c8ff1f"/>
    <directionalLight position={[0,2,-4]} intensity={mobile?0.85:0.6} color="#eee6d6"/>
    <pointLight position={[0,0.6,3.6]} intensity={mobile?1.45:0.95} color="#fff8ea"/>
    <Suspense fallback={null}>
      {modelUrl
        ? <Catch3D fallback={<PhotoFallback images={images} title={title} onFail={onModelFail}/>}>
            <GltfModel url={modelUrl}/>
          </Catch3D>
        : <PhotoFallback images={images} title={title}/>}
    </Suspense>
    {!mobile&&!reduce&&<ContactShadows position={[0,-1.2,0]} opacity={0.32} scale={7} blur={2.2} far={3.2}/>}
    <OrbitControls
      enablePan={false}
      enableZoom
      autoRotate={!reduce}
      autoRotateSpeed={mobile?0.45:0.85}
      minDistance={1.8}
      maxDistance={6}
      minPolarAngle={Math.PI/2.6}
      maxPolarAngle={Math.PI/1.7}
    />
  </>;
}

function PhotoFallback({images,title,onFail}){
  useEffect(()=>{onFail?.()},[onFail]);
  if(!images.length) return <PlaceholderCard title={title}/>;
  return <Catch3D fallback={<PlaceholderCard title={title}/>}>
    <PhotoCard images={images} title={title}/>
  </Catch3D>;
}

export default function ProductScene({modelUrl,images,title,reduce,mobile}){
  const [useModel,setUseModel]=useState(!!modelUrl);
  return <Canvas
    dpr={mobile?[1,1.25]:[1,1.6]}
    camera={{position:[0,0.1,3.4],fov:40}}
    gl={{antialias:!mobile,alpha:true,powerPreference:mobile?'low-power':'high-performance',toneMapping:ACESFilmicToneMapping,toneMappingExposure:mobile?1.95:1.5}}
    frameloop={reduce?'demand':'always'}
    style={{width:'100%',height:'100%',touchAction:'none'}}
  >
    <Stage
      modelUrl={useModel?modelUrl:null}
      images={images}
      title={title}
      reduce={reduce}
      mobile={mobile}
      onModelFail={()=>setUseModel(false)}
    />
  </Canvas>;
}
