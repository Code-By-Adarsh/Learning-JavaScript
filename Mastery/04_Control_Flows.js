//If,else,else if statement

// If Statements
let age = 22;
if(age >= 18){
    console.log("Ja hira bete dede vote.");
}

if(age < 18){
    console.log("Tu nhi vote de skta bete.");
}

// If-Else Statements
age = 2;

if(age >= 18){
    console.log("Ja hira bete dede vote.");
}else{
    console.log("Tu nhi vote de skta bete.");
}

// Else-If Statements
age = 52;

if(age >= 18 && age <= 30){
    console.log("Beta tu jawaan hai.");
}else if(age < 18){
    console.log("Beta tu abhi bachha hai.");
}else{
    console.log("Arey uncle aap?");
}

//-----------------------------------------------------------------

//Switch Case
//for ex:

switch ("A"){
    case "A":
        console.log("A");
        break;
    case "B":
        console.log("B");
        break;
    case "C":
        console.log("C");
        break;
    default:
        console.log("Default");
}

//---------------------------------------------------------

// Early return pattern (guard clauses):
// Check invalid or special cases first and return immediately. This keeps the
// normal path easy to read instead of nesting it inside multiple if statements.
function calculateDiscountedPrice(price, discountPercent) {
    if (!Number.isFinite(price) || price <= 0) {
        return null; // Invalid price
    }

    if (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
        return null; // Discount must be between 0 and 100
    }

    // If neither guard clause returned, the inputs are valid and we can continue.
    return price - (price * discountPercent / 100);
}

console.log(calculateDiscountedPrice(100, 10)); // 90
console.log(calculateDiscountedPrice(100, 150)); // null: invalid discount

// Each early return handles one case and stops the function right away.
// The main calculation stays at the end, without extra nesting.

//------------------------------------------------------------------------------

//practice

function getGrade(score){
    
    if(score >= 90 && score <=100) return "A+";
    
    if(score >= 80 && score <= 89) return "A";
        
    if(score >=70 && score<=79) return "B";
        
    if(score>=60 && score<=69) return "C";
        
    if(score>=33 && score<=59) return "D";
    
    if(score>=0 && score<=32) return "Fail";
   
    return "Invalid score";

}

getGrade(85);

//----------------------------------------------------------------------------------

function rps(user,computer){
    if(user === computer) return "Draw";
    if(user === "rock" && computer === "scissors") return "User wins";
    if(user === "paper" && computer === "rock") return "User wins";
    if(user === "scissors" && computer === "paper") return "User wins";
    return "Computer wins";
}