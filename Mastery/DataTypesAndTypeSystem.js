//Data types -> data ke types
// 1.Premitive and 2.Reference

//1.Premitive -> asi sari values jinko copy krne par tumhe ek real copy mil jaye
//for ex: string, number, boolean, null, undefined, symbol, bigint

//for ex:
var a = 10;
var b = a;

a = a + 20;
console.log(b); //10
console.log(a); //30

//2.Reference -> asi sari values jinko copy krne par tumhe copy nhi milegi but reference milega parent ka
//for ex: object {}, array [], function ()

var a = [1,2,3];
var b = a;

console.log(b); //[1,2,3]

a.push(4);

console.log(b); //[1,2,3,4]
console.log(a); //[1,2,3,4]


//------------------------------------------------------------

//Symbol -> unique immutable value
//future me hum koi liberaries use krenge and agar hum usme kuchh present fields ko apne bhi bana dete hai to vo uss library ke original fields ko vo change kr deta hai

let obj = {
    uid:1,
    name:"Adarsh",
    email:"test1@gmail.com",
    age:21
}

let u1 = Symbol("uid");
obj[u1] = 123;


//------------------------------------------------------------

//BigInt -> ye ek new data type hai jo ki large numbers ko store krne ke liye use hota hai kyonki js me Number.MAX_SAFE_INTEGER (9007199254740991) se zyada ka number store krne pe precision error aane lagte hai to uske liye hum bigint ka use krte hai

//for ex:
let num = 9007199254740991n;
console.log(num+2n); //9007199254740993n


//---------------------------------------------------------

//Dynamic typing -> js me hum variable ko declare karte hai to usme hum koi bhi type ka value assign kar sakte hai aur baad me usko change bhi kar sakte hai


//--------------------------------------------------------

//typeof keyword -> used for checking type of variable
//some quirks:
//typeof null -> object
//typeof undefined -> undefined
//typeof NaN -> number
//typeof function(){} -> function
//typeof [] -> object
//typeof {} -> object

//---------------------------------------------------------

//type coercion -> js me hum kisi bhi type ka value ko dusre type me convert kar sakte hai aur ye automatic bhi ho jata hai
//for ex:

// "1" + 1 = "11" //reason if any operand is string then in + it will be concatenation
// "5" - 1 = 4
// "10" - "4" + "2" = "62" //left-to-right evaluation

//-------------------------------------------------------------

//truthy vs falsy values -> js me kuchh values ko false consider kiya jata hai aur kuchh values ko true consider kiya jata hai (trick for checking use ahead !! for ex : !!NaN)
//falsy -> null,undefined,NaN,0,"",false,document.all,-0,0n
//truthy -> "0","false",[],{},function(){},new Date(),-1,Infinity

//-----------------------------------------------------------------

//Practice:
//true+false -> 1 + 0 -> 1
//null + 1 -> 0 + 1 -> 1
//5+"5" -> 5 + "5" -> "55"
//!!undefined -> !!false -> false


//When we change undefined to number it become NaN unlike null which become 0 when we change it to number