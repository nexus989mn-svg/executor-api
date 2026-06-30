const mission=require("./mission");
const planner=require("./planner");
const executor=require("./executor");
const reporter=require("./reporter");
const memory=require("./memory");
const browser=require("./browser");

class TaskEngine{

async run(data){

await browser.start();

const m=mission.create(data);

mission.log(m,"Missão recebida pela Nexus.",5);
await reporter.send(m);

const plan=await planner.create(data);

memory.start(plan);

mission.log(m,"Plano criado.",15);
await reporter.send(m);

const result=await executor.execute(plan);

mission.log(m,"Executor concluiu a missão.",90);
await reporter.send(m);

const output=memory.finish(result);

m.status="completed";

mission.log(m,"Missão finalizada.",100);
await reporter.send(m);

return output;

}

}

module.exports=new TaskEngine();
