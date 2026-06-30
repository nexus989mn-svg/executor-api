const queue=require("./missionQueue");
const scheduler=require("./missionScheduler");
const taskEngine=require("./taskEngine");

class Runtime{

constructor(){

this.running=false;

}

async start(){

if(this.running)return;

this.running=true;

console.log("Runtime iniciado.");

while(this.running){

if(queue.isEmpty()){

await new Promise(r=>setTimeout(r,1000));
continue;

}

const mission=scheduler.next(queue.queue);

if(!mission)continue;

try{

await taskEngine.run(mission);

}catch(e){

console.error("Erro na missão:",e.message);

}

}

}

stop(){

this.running=false;

}

}

module.exports=new Runtime();
