//repeat krne ko loop khte hai
//1 1 1 1 1 1 1 1 1 1 1 1
//1 2 3 4 5 6 7 8 9 10 11 12

// kaha se jana hai -> kaha tak jana hai -> kese jana hai
// for loop

// for(initialization; condition; increment/decrement){
//     //code to be executed
// }

// for ( let i = 1; i<=50; i++){
//     console.log(`I Love You ${i} times`);
// }

//-----------------------------------------------------------------

// kaha se jana hai -> kaha rukna hai -> kese jana hai
// while loop

//initialization
//while(condition){
//code to be executed
//incrment/decrement
//}

let i = 1;
while(i<=33){
    if(i==32){
        console.log(i+ " I will stop now.");
        break;
    }
    console.log(i+" I will not stop.")
    i++;
}

for(let j=1; j<=50; j++){
    if(j==32){
        console.log(j+" I will stop now.");
        break;
    }
    console.log(j+" I will not stop.")
}

//----------------------------------------------------------------

//do while loop
//initialization
//do{
//code to be executed
//incrment/decrement
//}while(condition)

let k = 12;
do{
    console.log(k+" I will run at least once.")
    k++;
}while(k<=2);

//------------------------------------------------

//break statement --> 
//Stop the loop early)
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

//-----------------------------------------------

//continue statement -->
//(Skip one step)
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

//-------------------------------------------------

//program to count the digit of number

let user = 123456789;
let count = 0;
for( let i=user; i>0; i=Math.floor(i/10)){
    count++;
}
console.log("Number of digits in "+user+" is : "+count);