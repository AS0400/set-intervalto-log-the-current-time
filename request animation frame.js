let i = 0;
let last = performance.now();
function tick(now){
    if(now - last>=1000){
        i++;
        console.log(" tick " + i);
        last = now;
    }
    if(i <5) requestAnimationFrame(tick);
}
requestAnimationFrame(tick);