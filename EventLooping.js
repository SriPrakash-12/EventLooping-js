// Event Looping in JavaScript

// The Event Loop is a mechanism that allows JavaScript (single-threaded) to perform non-blocking asynchronous operations.

// JavaScript has:

// One Call Stack

// One Thread

// But can handle async tasks using Event Loop

//  How Event Loop Works (Step-by-Step)

// Browser Environment
// -----------------------------------
// | JS Engine (V8)                  |
// |   - Call Stack                  |
// |   - Memory Heap                 |
// |                                 |
// | Web APIs                        |
// |   - setTimeout                  |
// |   - DOM                         |
// |   - fetch                       |
// |                                 |
// | Task Queue                      |
// | Event Loop                      |
// -----------------------------------

// What all are need to run the js code in the browser?

// call stack, web APIs, callback queue (or) Task Queue, event loop

// 🧠 Components:

// 1. Call Stack: Where function calls are made and executed.

// 2. Web APIs: Browser-provided APIs for handling async tasks (e.g., setTimeout, fetch).

// 3. Callback Queue: Where callbacks from async tasks are queued for execution.

// 4. Event Loop: Continuously checks the Call Stack and Callback Queue to manage execution.

// What is Mean by single threaded?

// Single-threaded means that JavaScript can only execute one piece of code at a time. It processes tasks sequentially, which can lead to blocking if a task takes too long to complete. However, with the help of the Event Loop and asynchronous programming, JavaScript can handle multiple tasks without blocking the main thread, allowing for a responsive user experience.


// 🔵 1️⃣ Synchronous Function (Blocking)

// ✅ Definition

// A synchronous function executes line by line and blocks the next code until it finishes.

// 🔹 Key Points

// Runs in the Call Stack

// Executes one task at a time

// Blocks further execution

// Slower for I/O operations  (input--Data coming into your program) (output--Data going out from your program)

// Simple to understand ()

// No Web API involvement

// Used for small quick operations

// 🟢 2️⃣ Asynchronous Function (Non-Blocking)

// ✅ Definition

// An asynchronous function allows long-running tasks to execute in the background without blocking the main thread.

// 🔹 Key Points

// Uses Web APIs (Browser) or Node APIs

// Does not block the Call Stack

// Uses Event Loop

// Callback goes to Task Queue

// Better performance for I/O

// Used for API calls, DB, File reading

// More complex than sync


// 1️⃣ Call Stack:-

// Where functions are executed.

// Works in LIFO (Last In First Out).

// 2️⃣ Web APIs (Browser / Node APIs)

// Handles async tasks like:

// setTimeout

// fetch

// DOM events

// 3️⃣ Callback Queue (Task Queue)

// Stores completed async callbacks.

// 4️⃣ Event Loop

// Checks:

// If Call Stack is empty

// Then pushes tasks from Queue → Stack

// Synchronous :-

function heavyTask() {
    console.log(" task started");  // goes to the call stack and execute it first

    const start = Date.now();   // register to the web API 

    while(Date.now() - start < 2000){

    }
    console.log(" task completed"); // Moves to the Task queue 
    
};         // Event Loops like a traffic controller, it checks the call stack and if it's empty, it will take the element from the task queue and push it to the call stack for execution.

console.log("start");
heavyTask();
console.log("end");

// Asynchronous :-

function Task() {  

    console.log(" Task Stated"); // goes to the call stack and execute it first
    setTimeout(()=>{

        console.log("Task Completed"); // register to the web API and after 2 seconds it will move to the task queue and

        //  wait for the call stack to be empty, then it will move to the call stack for execution.
        
    },2000) // setTimeout is a web API that allows us to execute a function after a specified delay (in milliseconds). 

    // In this case, the callback function will be executed after 2000 milliseconds (2 seconds).
    
};

console.log("start");
Task();
console.log("end");


// Microtask vs Macrotask in JavaScript

// In the Event Loop, tasks are processed in two main queues:

// 1. Microtask Queue (High Priority)
// 2. Macrotask Queue (Normal Priority)

// JavaScript always executes:
// - All Microtasks first
// - Then one Macrotask

// This behavior exists in environments like Node.js and browsers like Chrome.



// 1. Microtask

// What goes into the Microtask Queue?

// Promise.then()
// Promise.catch()
// Promise.finally()
// queueMicrotask()
// MutationObserver


// Example code:

// Microtask Queue

console.log("start");

Promise.resolve().then(() => {
    console.log("microtask");
});

console.log("end");

function p() {
    let success = true;

    const promise = new Promise((resolve, reject) => {
        if (success) {
            resolve("Task");
        } else {
            reject("Error");
        }
    });

    promise
        .then((result) => {
            console.log(result, "finished");
        })
        .catch((error) => {
            console.log(error, "task incomplete");
        });
}

p();


// 2. Macrotask Queue (Normal Priority)

// What goes here?

// setTimeout
// setInterval
// setImmediate (Node.js)
// I/O operations
// DOM events


// Macrotask example:

console.log("Start");

setTimeout(() => {
  console.log("Macrotask");
}, 0);

console.log("End");

function set() {
  setInterval(() => {
    console.log("this will print every 2 seconds");
  }, 2000);
}

set();