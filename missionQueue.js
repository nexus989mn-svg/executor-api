class MissionQueue{

constructor(){

this.queue=[];
this.running=false;

}

add(mission){

this.queue.push(mission);

}

next(){

return this.queue.shift();

}

size(){

return this.queue.length;

}

isEmpty(){

return this.queue.length===0;

}

}

module.exports=new MissionQueue();
