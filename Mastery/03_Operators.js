//Arithmetic Operators
//+ - * / % **
//+ does concatenation in case of string and addition in case of number
//- does subtraction in case of number and NaN in case of string
// / does division in case of number and NaN in case of string
// * does multiplication in case of number and NaN in case of string
//% does modulus in case of number and NaN in case of string
//** does exponentiation in case of number and NaN in case of string

//------------------------------------------------------------------------

//Comparison Operators
// == === != !== > < >= <=
// == does type coercion and checks for equality
//for ex: 12 == "12" returns true

// === does not do type coercion and checks for equality
//for ex: 12 === "12" returns false

// != does type coercion and checks for inequality
//for ex: 12 != 13 returns true
//for ex: 12 != "12" returns false

// !== does not do type coercion and checks for inequality
//for ex: 12 !== "12" returns true

// > checks if left operand is greater than right operand
// < checks if left operand is less than right operand
// >= checks if left operand is greater than or equal to right operand
// <= checks if left operand is less than or equal to right operand

//------------------------------------------------------------------------

//Assignment Operators
// = += -= *= /= %= **=

var a = 10;
a += 5; // a = a + 5 = 15

a -= 10; // a = a - 10 = 5

a *= 2; // a = a * 2 = 10

a /= 2; // a = a / 2 = 5

a %= 3; // a = a % 3 = 2

a **= 2; // a = a ** 2 = 4

//------------------------------------------------------------------------

//Logical Operators
// && || !
// && returns true if both operands are true
// || returns true if at least one operand is true
// ! returns true if operand is false and false if operand is true

//------------------------------------------------------------------------

//Unary Operators
// typeof, delete, void, +, -, ++, --
//typeof -> tells the type of any thing jisko hum iske aage likhenge
//for ex: typeof 12 returns "number"

//delete -> deletes a property from an object
//for ex: var obj = {a: 1, b: 2}; delete obj.a; returns true and obj is now {b: 2}

//void -> evaluates an expression and returns undefined
//for ex: void(0) returns undefined

//+ -> converts a string to a number
//for ex: +"12" returns 12

//- -> converts a string to a number and negates it
//for ex: -"12" returns -12

//++ -> increments a number by 1
//pre-increment: ++a -> increments a by 1 and returns the new value of a
//post-increment: a++ -> returns the current value of a and then increments a by 1

//-- -> decrements a number by 1
//pre-decrement: --a -> decrements a by 1 and returns the new value of a
//post-decrement: a-- -> returns the current value of a and then decrements a by 1

//------------------------------------------------------------------------

//Ternary Operator
// condition ? expression1(value if true) : expression2(value if false)