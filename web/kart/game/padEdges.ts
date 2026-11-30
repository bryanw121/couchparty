import type {PadInput} from './couchEngine';
export interface PadEdges { itemEdges?:{down:boolean;aim?:'front'|'back'}[];driftTap?:boolean; }
export function queuePadEdges(human:PadEdges & {pad:PadInput},pad:Partial<PadInput>){
 if(pad.item!==undefined&&pad.item!==human.pad.item){
  human.itemEdges??=[];const edge={down:!!pad.item,aim:pad.aim??human.pad.aim};
  if(human.itemEdges.length<32)human.itemEdges.push(edge);else human.itemEdges[31]=edge;
 }
 if(pad.drift&&!human.pad.drift)human.driftTap=true;
}
export function consumeItemEdges(human:PadEdges & {pad:PadInput;itemWas:boolean},dispatch:(down:boolean,aim?:'front'|'back')=>void){
 const edges=human.itemEdges?.splice(0)||[];
 if(edges.length)for(const edge of edges)dispatch(edge.down,edge.aim);
 else if(human.pad.item!==human.itemWas)dispatch(human.pad.item,human.pad.aim);
 human.itemWas=human.pad.item;
}
