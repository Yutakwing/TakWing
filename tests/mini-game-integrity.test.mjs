import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {learningCases} from '../mini-game-learning-content.mjs';
const root=path.resolve(import.meta.dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
function functionSource(source,name){
 const start=source.indexOf('function '+name+'(');assert(start>=0,name);
 let depth=0,opened=false;
 for(let i=source.indexOf('{',start);i<source.length;i++){
  if(source[i]==='{'){depth++;opened=true;}else if(source[i]==='}'&&--depth===0&&opened)return source.slice(start,i+1);
 }
 throw new Error('Unclosed function '+name);
}
const correctFrom=source=>vm.runInNewContext('('+source.match(/const correct = (\{[\s\S]*?\});/)[1]+')');
test('elbow starting label and extension endpoint agree with the actual drawing directions',()=>{
 const source=read('elbow-goniometry/game.js'),correct=correctFrom(source);
 const difference=vm.runInNewContext('('+functionSource(source,'angleDifference')+')');
 const start=Number(source.match(/const flexionStartAngle = (\d+);/)[1]);
 const endpoint=vm.runInNewContext(source.match(/const extensionMovingAngle = ([^;]+);/)[1],{correct});
 assert.equal(180-difference(correct.stationaryAngle,correct.movingAngle),start);
 assert.equal(difference(correct.stationaryAngle,endpoint),180);
});
test('ankle readout follows the model from 16 degrees plantarflexion to 20 dorsiflexion',()=>{
 const source=read('ankle-goniometry/game.js'),correct=correctFrom(source);
 const sandbox={Math,correct,state:{},angleDifference:vm.runInNewContext('('+functionSource(source,'angleDifference')+')'),footGroup:{setAttribute(){}},angleLabel:{},angleValue:{},text:{neutral:'neutral',plantarflexion:'plantar',dorsiflexion:'dorsi'},render(){}};
 const progress=vm.runInNewContext('('+functionSource(source,'setMovementProgress')+')',sandbox);
 progress(0);assert.equal(sandbox.angleLabel.textContent,'plantar');assert.equal(sandbox.angleValue.textContent,'16°');
 progress(1);assert.equal(sandbox.angleLabel.textContent,'dorsi');assert.equal(sandbox.angleValue.textContent,'20°');
});
test('floating runner obstacles hit a standing player and clear a ducking player',()=>{
 const source=read('reasoning-runner.js'),state={elapsed:10,obstacles:[]};
 const spawn=vm.runInNewContext('('+functionSource(source,'spawnObstacle')+')',{state,WIDTH:960,GROUND_Y:340,hallucinationLabels:['Example'],Math:{random:()=>.1,floor:Math.floor}});
 spawn();const obstacle={...state.obstacles[0],x:100};
 const overlaps=vm.runInNewContext('('+functionSource(source,'rectanglesOverlap')+')');
 assert(overlaps({x:100,y:276,width:46,height:64},obstacle));
 assert(!overlaps({x:100,y:301,width:46,height:39},obstacle));
});
test('typing omissions count as errors rather than producing perfect accuracy',()=>{
 const source=read('typing-test/game.js'),compare=vm.runInNewContext('('+functionSource(source,'compareWord')+')');
 const short=compare('p','physiotherapy');assert.equal(short.matching,1);assert.equal(short.incorrect,12);assert.equal(short.correct,false);
 assert.equal(compare('physiotherapy','physiotherapy').incorrect,0);
 assert.equal(compare('abcx','abc').incorrect,1);
});
test('every public game has a usable three-language reasoning prompt',()=>{
 assert.equal(learningCases.length,15);assert.equal(new Set(learningCases.map(x=>x[0])).size,15);
 for(const [file,source,variants] of learningCases){
  assert(fs.existsSync(path.join(root,file)),file);if(source)assert(source.startsWith('https://'));
  assert.equal(variants.length,3);
  for(const [question,options,correct,rationale] of variants){assert(question&&rationale);assert.equal(options.length,3);assert(Number.isInteger(correct)&&correct>=0&&correct<options.length);}
  assert.equal(new Set(variants.map(x=>x[2])).size,1);
 }
});
