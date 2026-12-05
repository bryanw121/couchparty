// Geometry/rig fixture, not a browser render. Native Blender verifies textures.
import fs from 'node:fs';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {build} from 'esbuild';
await build({entryPoints:['web/kart/game/driverGrip.ts'],bundle:true,platform:'node',format:'esm',packages:'external',outfile:'dist/driver-grip-test-module.mjs'});
export const {DriverGrip,configureDriverWheel}=await import('../dist/driver-grip-test-module.mjs');
export async function loadDriver(who){
 const bytes=fs.readFileSync('public/models/drivers/'+who+'.glb');
 const loader=new GLTFLoader();loader.register(parser=>({name:'OFFLINE_RIG_TEXTURE_STUB',beforeRoot(){parser.loadTextureImage=()=>Promise.resolve(new THREE.Texture());}}));
 const gltf=await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
 return gltf.scene;
}
export function wheelFor(who){
 const wheel=new THREE.Mesh(new THREE.TorusGeometry(.155,.026),new THREE.MeshBasicMaterial()),column=new THREE.Mesh(),hub=new THREE.Mesh();
 const body=new THREE.Group();body.add(wheel,column,hub);configureDriverWheel(wheel,column,hub,who);return {body,wheel};
}
