let i = 0;
function tick(){
    i++;
    console.log(" tick " + i);
    if(i===5){
        return;
    }
    setTimeout(tick , 1000);
}
tick();
