// var let const
// declaration and initialization

// var
// window me add hota hai
// function scoped hota hai
// can be redeclared and reinitialized

// let
// block{} scoped hota hai
// can be reinitialized but cannot be redeclared

// const
// block{} scoped hota hai
// cannot be reinitialized and cannot be redeclared

// tdz - Temporal Dead Zone
// utna area jitne me js value access nhi kr skta hai
// for ex: for a tdz is line 1 to first initialization of a

// console.log(a); //refference error: cannot access 'a' before initialization

let a = 10;

// hoisting
// jab hum js me koi var se variable banate hai to vo do me toot jata hai phla declare uppar chla jata hai and initialize neeche chla jata hai
// for ex:

console.log(b); //undefined

var b = 20;

console.log(b); //20

// hoist tino me hota hai
// var->hoist->undefined
// let->hoist->tdz
// const->hoist->tdz

const data = {
    first : "Adarsh",
    last : "Mishra"
}

data.first = "Ayush"; // allowed

data = { // typeerror: Assignment to constant variable.  // not allowed
    roll : "123"
}

console.log(data);