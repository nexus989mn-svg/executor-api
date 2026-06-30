class BrowserOrchestrator{

constructor(browserManager){

this.browserManager=browserManager;

this.currentBrowser=null;
this.currentTool=null;
this.busy=false;
this.queue=[];

}

async getPage(tool){

const browser=
tool.browser||
"chromium";

this.currentBrowser=browser;
this.currentTool=tool;

return await this.browserManager.getBestPage(tool);

}

isBusy(){

return this.busy;

}

setBusy(state){

this.busy=state;

}

enqueue(task){

this.queue.push(task);

}

dequeue(){

return this.queue.shift();

}

getCurrentBrowser(){

return this.currentBrowser;

}

getCurrentTool(){

return this.currentTool;

}

status(){

return{

busy:this.busy,
browser:this.currentBrowser,
tool:this.currentTool,
queue:this.queue.length

};

}

}

module.exports=(browserManager)=>new BrowserOrchestrator(browserManager);
