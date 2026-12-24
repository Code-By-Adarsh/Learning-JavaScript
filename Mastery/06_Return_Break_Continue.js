/*
In JavaScript, continue skips one loop iteration, break exits the entire loop or switch statement, and return exits the entire function.


Quick Comparison


Statement	Scope	What it does	Code after the loop?
continue	Loops only (for, while, etc.)	Skips the rest of the current iteration and jumps to the next one.	Runs after the loop finishes.
break	Loops and switch blocks	Stops the loop immediately and jumps out of it.	Runs immediately after breaking out.
return	Functions only	Exits the whole function immediately and optionally sends back a value.	Does not run (the function is done).

*/

//-------------------------------------------------

//1. continue (Skip one step)
//Use continue when you want to ignore a specific item and keep looping:

function demoContinue() {
  for (let i = 1; i <= 5; i++) {
    if (i === 3) {
      continue; // Skips 3, moves to 4
    }
    console.log(i);
  }
  console.log("Loop finished"); // Still runs
}
// Output: 1, 2, 4, 5, "Loop finished"

demoContinue();

//--------------------------------------------------

//2. break (Stop the loop early)
//Use break when you have found what you need and no longer need the loop to continue:

function demoBreak() {
  for (let i = 1; i <= 5; i++) {
    if (i === 3) {
      break; // Stops the loop completely
    }
    console.log(i);
  }
  console.log("Loop finished"); // Still runs
}
// Output: 1, 2, "Loop finished"
demoBreak();

//-------------------------------------------------

//3. return (Stop the entire function)
//Use return when you are ready to leave the function altogether:

function demoReturn() {
  for (let i = 1; i <= 5; i++) {
    if (i === 3) {
      return "Stopped at 3"; // Exits both the loop and the function
    }
    console.log(i);
  }
  console.log("Loop finished"); // Never runs
}
// Output: 1, 2 (and returns "Stopped at 3")
demoReturn();

//-------------------------------------------------

//Most Important:
//Outside a function (Global scope): Using return in a loop that is not inside a function throws a SyntaxError: Illegal return statement.