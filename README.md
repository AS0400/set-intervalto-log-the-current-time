In the first method we have to use the setinterval function with a counter.
firstly we will create a variable called i and initialize it with 0.
then we will use setinterval to execute a function repeatedly after every 1000 milliseconds.
inside the interval function, we will increase the i by 1.
after increasing the i, we will print the current tick using console.log().
the output will start from Tick 1 and continue until Tick 5.
after printing Tick 5, we will check whether the i is equal to 5.
if the condition is true, we will use clearinterval and pass the interval id to stop the interval.
the interval id is stored in a variable so that the same interval can be stopped later.
the time complexity of each interval operation is o(1).

In the second method we have to use settimeout recursively instead of setinterval.
firstly we will create a i and initialize it with 0.
then we will create a function called tick.
inside the function, we will increase the i by 1 and print the current tick.
after printing the tick, we will check whether the i has reached 5.
if the i is 5, we will stop the function by using return.
if the i is not 5, we will call settimeout and schedule the same tick function again after 1000 milliseconds.
this process will continue until Tick 5 is printed.
setinterval this method does not require clearinterval because the next timeout is only scheduled when the i is less than 5.
the time complexity of each operation is o(1).

In the third method we have to use request animation frame.
request animation frame is a browser api that runs a function before the browser renders the next frame.
firstly we will create a i and initialize it with 0.
then we will store the starting time using performance.now.
after that we will create a function called tick that receives the current frame time by now.
inside the function, we will calculate the elapsed time by subtracting the now from the last time.
when the elapsed time reaches 1000 milliseconds, we will increase the i and print the current tick.
then we will update the starting time so that the next one-second period can be measured.
when the counter reaches 5, we will use return to stop requesting new animation frames.
otherwise, we will call request animation frame again.
this method should be tested in a browser because request animation frame is a browser api.
the time complexity of each frame check is o(1).

