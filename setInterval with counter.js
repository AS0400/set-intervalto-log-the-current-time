let i = 0;
let intervalId = setInterval(() => {
    i++;
    console.log(" tick " + i);
    if(i === 5){
        clearInterval(intervalId);
    }
},1000);