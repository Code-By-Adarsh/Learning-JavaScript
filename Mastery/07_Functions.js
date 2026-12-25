//Jab hum kuchh bhi code likhte hai to vo turant chal jata hai. Lekin agar hum chahte hai ki kuchh code tabhi chale jab hum usko call kare to hum function ka use karte hai. Function ek block of code hota hai jo ek specific task perform karta hai.

//Use cases of functions:
//1. Jab chahe tab chalaye
//2. Jitna chahe utni baar chalaye

//Function declaration
function hny1(){
    console.log("Happy New Year 1");
};

//Function Expression
let hny2 = function(){
    console.log("Happy New Year 2");
};

//Fat Arrow Function
let hny3 = () => {
    console.log("Happy New Year 3");
};

hny1();
hny2();
hny3();

//-------------------------------------------------------------------

//Parameters and Arguments
//Parameters are the names listed in the function definition. Arguments are the real values passed to the function.

function add(num1, num2){ //Parameters are num1 and num2
    console.log(num1 + num2);
};

add(10,20); //Arguments are 10 and 20

//-------------------------------------------------------------------

//Default Parameters
//Default parameters allow named parameters to be initialized with default values if no value or undefined is passed.

function hny4(p1="Alice",p2="Bob"){
    console.log(`Happy New Year ${p1} and ${p2}`);
};

hny4(); //Happy New Year Alice and Bob
hny4("Charlie"); //Happy New Year Charlie and Bob
hny4("Me","Vo"); //Happy New Year Me and Vo

//Rest Parameters
//Rest parameters allow us to represent an indefinite number of arguments as an array.

function hny5(p1,p2,...names){
    console.log(`Happy New Year ${p1} and ${p2}`);
    console.log(`Happy New Year ${names.join(", ")}`);
};

hny5("Me","Vo","Alice","Bob","Charlie"); //Happy New Year Alice, Bob, Charlie

//--------------------------------------------------------------------

//Return Statement
//The return statement stops the execution of a function and returns a value from that function.

function hny6(p1,p2){
    return `Happy New Year ${p1} and ${p2}`;
    console.log("This line will not be executed"); //This line will not be executed
};

let message = hny6("Alice", "Bob"); //Here we are storing the return value of the function in a variable called message and if we expect that we get value here then we are thinking wrong kyoki hum abhi function ke return value ko bas store kiye hai print ke liye hume uss variable ke sath deal krna padega

console.log(message); //Happy New Year Alice and Bob

//--------------------------------------------------------------------

//First-Class Functions
//In JavaScript, functions are first-class citizens. This means that functions can be treated like any other variable. They can be assigned to variables, passed as arguments to other functions, and returned from functions.

function hny7(){
    console.log("Happy New Year 2027,7");
};

function hny8(v1){
    return v1;
};

//------------------------------------------------------------------------

//Higher-Order Functions
//A higher-order function is a function that takes another function as an argument, or returns a function as a result.

hny8(hny7()); //Happy New Year 2027,7
//here hny8 is a higher-order function because it takes another function hny7 as an argument and calls it inside its body.

//------------------------------------------------------------------------

//Pure and Impure Functions
//A pure function is a function that, given the same input, will always return the same output and does not have any side effects. An impure function is a function that may produce different outputs for the same input or has side effects.

let adarsh = 10;

function pureFunction(){
    return adarsh * 2; //This function is pure because it always returns the same output for the same input and does not have any side effects.
};

function impureFunction(){
    adarsh++; //This function is impure because it has a side effect of changing the value of adarsh.
};

//------------------------------------------------------------------------

//Closure
//ek function jo return kre ek aur function and return hone vala function use kre apne outer function ke variable ko

function outerFunction(){
    let count = 0; //ye variable hai
    function innerFunction(){
        count++; //inner function isko "yaad" rakhta hai
        console.log(count);
    }

    return innerFunction;
};

let Counter = outerFunction(); //outerFunction() run ho chuka, khatam bhi ho gya
Counter(); //1
Counter(); //2

//------------------------------------------------------------------------

//Lexical Scoping
//Lexical scoping means that the scope of a variable is determined by its position in the source code. In other words, a variable defined in a function is only accessible within that function and its nested functions.

function hny9(){
    let a = 10;
    function hny10(){
        let b = 20;
        function hny11(){
            let c = 30;
        }
    }
};

//here we can see a sbhi function me accessible hoga, b sirf hny10 and hny11 me hoga hny9 ke outer space me nhi hoga and c sirf hny11 me accessible hoga. This is lexical scoping.

//------------------------------------------------------------------------

//IIFE (Immediately Invoked Function Expression)
//An IIFE is a function that is defined and immediately invoked. It is often used to create a new scope and avoid polluting the global scope.

(function(){
    console.log("Happy New Year 2027, Me apne aap chal jaunga kyoki me IIFE hu")
})();

(function nameValaIIFE(){
    console.log("Happy New Year 2027, Me apne aap chal jaunga kyoki me bhi IIFE hu")
})();

//Use case of IIFE:
let shery = (function(){
    let score = 0;
    return {
        getScore: function(){
            console.log(score);
        },
        setScore: function(newScore){
            score = newScore;
            console.log(score);
        }
    }
})();

//------------------------------------------------------------------------

//Hoisting In Functions:
//Hoisting is a JavaScript mechanism where variables and function declarations are moved to the top of their containing scope during the compilation phase. This means that you can use a function before it is declared in the code.

hny12(); //Me declared function hu isiliye me defined se phle bhi chal skta hu.

function hny12(){
    console.log("Me declared function hu isiliye me defined se phle bhi chal skta hu.")
};

//It works only in function declarations, not in function expressions or arrow functions inme referenceError : cannot accessed before initialization aata hai.Var ke case me hoisting to hoti hai but uppar undefined chla jata hai normal variable ke hoisting ki tarah jisse jab hum call krte hai upper to typeError: is not a function aata hai.

//var hny13 = undefined; hoga
//hny13(); //typeError ayega

var hny13 = function(){
    console.log("We run.")
};

//------------------------------------------------------------------------

function discountCalculator(discount){
    return function(price){
        return price-price*(discount/100);
    }
}

let tenCalculator = discountCalculator(10);
let thirtyCalculator = discountCalculator(30);

