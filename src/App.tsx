import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useMemo, useState } from 'react'
import * as THREE from 'three'

type Hotspot={name:string;region:string;biome:string;status:string;summary:string;pressure:string;lat:number;lon:number}
const hotspots:Hotspot[]=[
{name:'Coastal Plain',region:'Southeastern North America',biome:'Grassland',status:'REFUGE',summary:'Longleaf pine savannas, wetlands and coastal landscapes hold a rich native flora. Fire and water sustain the region’s distinctive ecological patterns.',pressure:'Development and the loss of natural fire regimes reshape these habitats.',lat:31,lon:-83},
{name:'Madagascar',region:'Western Indian Ocean',biome:'Tropical forest',status:'REFUGE',summary:'Isolation produced extraordinary endemism across forests, drylands and highlands.',pressure:'Deforestation, fire and fragmented habitat threaten species found nowhere else.',lat:-19,lon:47},
{name:'Tropical Andes',region:'Northern and western South America',biome:'Alpine',status:'FRONTIER',summary:'Steep elevation gradients compress remarkable ecological variety into a narrow mountain chain.',pressure:'Roads, agriculture and warming climates change how species move between elevations.',lat:-10,lon:-75},
{name:'Atlantic Forest',region:'Eastern South America',biome:'Tropical forest',status:'REMNANT',summary:'A fragmented but exceptionally rich forest belt runs along Brazil’s Atlantic side.',pressure:'Restoration focuses on reconnecting remnants so wildlife can move between patches.',lat:-22,lon:-44},
{name:'Indo–Burma',region:'Mainland Southeast Asia',biome:'Grassland',status:'REFUGE',summary:'Rivers, forests and karst landscapes support striking biological diversity.',pressure:'Infrastructure, land conversion and wildlife trade create overlapping pressures.',lat:18,lon:103}
]
function ll(lat:number,lon:number,r=2.05){const phi=(90-lat)*Math.PI/180,theta=(lon+180)*Math.PI/180;return new THREE.Vector3(-r*Math.sin(phi)*Math.cos(theta),r*Math.cos(phi),r*Math.sin(phi)*Math.sin(theta))}
function Globe({selected,onSelect,visible,rotating}:{selected:string,onSelect:(n:string)=>void;visible:Hotspot[];rotating:boolean}){
 const dots=useMemo(()=>visible.map(h=>({h,p:ll(h.lat,h.lon)})),[visible])
 return <Canvas camera={{position:[0,0,6.6],fov:38}}>
  <ambientLight intensity={1.5}/><directionalLight position={[4,5,4]} intensity={2}/>
  <mesh><sphereGeometry args={[2,64,64]}/><meshStandardMaterial color="#d9dece" roughness={.88}/></mesh>
  <mesh><sphereGeometry args={[2.01,32,16]}/><meshBasicMaterial color="#9ba392" wireframe transparent opacity={.24}/></mesh>
  {dots.map(({h,p})=><mesh key={h.name} position={p} onClick={(e)=>{e.stopPropagation();onSelect(h.name)}} scale={selected===h.name?1.35:1}>
   <sphereGeometry args={[.07,20,20]}/><meshStandardMaterial color={selected===h.name?'#ffc83d':'#bb7c62'}/>
  </mesh>)}
  <OrbitControls enablePan={false} minDistance={4} maxDistance={8} autoRotate={rotating} autoRotateSpeed={.35}/>
 </Canvas>
}
const biomes = ['All biomes',...new Set(hotspots.map(h=>h.biome))]
export default function App(){
 const [selected,setSelected]=useState(hotspots[0].name)
 const [biome,setBiome]=useState(biomes[0])
 const [rotating,setRotating]=useState(false)
 const visible=useMemo(()=>hotspots.filter(h=>biome===biomes[0]||h.biome===biome),[biome])
 const h=visible.find(x=>x.name===selected)??visible[0]
 return <div>
  <header className="mast"><div className="brand"><span className="mark" aria-hidden="true">◎</span>jollyearth.</div><label className="filter">Biome <select className="biome" aria-label="Filter example locations by biome" value={biome} onChange={e=>{const next=e.target.value;setBiome(next);const matches=hotspots.filter(x=>next===biomes[0]||x.biome===next);if(!matches.some(x=>x.name===selected))setSelected(matches[0].name)}}>{biomes.map(b=><option key={b}>{b}</option>)}</select></label></header>
  <p className="scope">Historical five-location interactive preview. Illustrative labels and coordinates are not a validated conservation dataset.</p>
  <section className="strip" aria-label="Example locations"><div className="stripHead"><span>PLACES OF EXTRAORDINARY LIFE</span><span>{visible.length} example{visible.length===1 ? "" : "s"}</span></div><div className="places">
   {visible.map(x=><button key={x.name} aria-pressed={h.name===x.name} className={h.name===x.name?'place selected':'place'} onClick={()=>setSelected(x.name)}><span className="thumb" aria-hidden="true"/><span><b>{x.name}</b><small>{x.status} · illustrative</small></span></button>)}
  </div></section>
  <main className="atlas">
   <section className="map"><div className="eyebrow">THE BIODIVERSITY ATLAS PREVIEW</div><h1>Explore a changing planet.</h1><div className="globe"><Globe selected={h.name} onSelect={setSelected} visible={visible} rotating={rotating}/></div><button className="orbit" aria-pressed={rotating} onClick={()=>setRotating(r=>!r)}>{rotating?'Pause globe rotation':'Rotate globe'}</button></section>
   <aside className="detail" aria-live="polite"><div className="kicker">● {h.biome.toUpperCase()}</div><h2>{h.name}</h2><em>{h.region}</em><div className="chips"><span>{h.biome}</span><span>Example location</span></div><p>{h.summary}</p><p>{h.pressure}</p></aside>
  </main>
 </div>
}
