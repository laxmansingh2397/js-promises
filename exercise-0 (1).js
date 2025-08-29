/*
    1. Print out "Program started" at the start of your code
    2. Create a Promise that resolves after 3 seconds
    3. Log out the promise while it's pending
    4. Print out "Program in progress..." as well
    5. Print out "Program complete" when the promise completes after 3 seconds

    HINT: Use setTimeout for the delay
*/

console.log("Program started");

const myPromise = new Promise((res, rej) => {
    setTimeout(() => {
        res("Hello")
    }, 3000);
    
})

console.log(myPromise);
console.log("Program in progress...");


myPromise.then((data) => console.log(data))
.catch((err) => console.error("Error:", err))
.finally(() => console.log("Program complete"))
