/* Data is piece of information which we are going to store for future reference. When it comes to Java, data can be stored
using below syntax.
JS Syntax: Declaration Identifier = data;
TS Syntax: Declaration Identifier: DataType = data;
There are 3 different ways to declare a JavaScript variable:
• Using var
• Using let
• Using const
When to Use JavaScript var?
✓ Always declare JavaScript variables with var, let or const.
✓ The var keyword is used in all JavaScript code from 1995 to 2015.
✓ The let and const keywords were added to JavaScript in 2015.
✓ If you want your code to run in older browser, you must use var.
JavaScript Let data type
✓ The let keyword was introduced in ES6 (2015).
✓ Variables defined with let cannot be Redeclared.
✓ Variables defined with let must be Declared before use.
✓ Variables defined with let have Block Scope.
Cannot be Redeclared meaning
✓ Variables defined with let cannot be redeclared.
✓ You cannot accidentally redeclare a variable.
✓ With let you cannot do this:
Example:
let x = "John Doe"; // javascript
let x = 0; // javascript
let x:string = "John Doe"; // typescript
let x:number = 0; // typescript
// Syntax Error: 'x' has already been declared
With var you can:
Example:
var x = "John Doe";
var x = 0; 


Block Scope meaning
✓ Before ES6 (2015), JavaScript had only Global Scope and Function Scope.
✓ ES6 introduced two important new JavaScript keywords: let and const.
✓ These two keywords provide Block Scope in JavaScript.
✓ Variables declared inside a { } block cannot be accessed from outside the block:
Example:
{
let x = 2;
}
// x can NOT be used here

✓ Variables declared with the var keyword can NOT have block scope.
✓ Variables declared inside a { } block can be accessed from outside the block.
Example:
{
var x = 2;
}
// x CAN be used here

Redeclaring Variables
✓ Redeclaring a variable using the var keyword can impose problems.
✓ Redeclaring a variable inside a block will also redeclare the variable outside the block:
Example:
var x = 10;
// Here x is 10

{
var x = 2;
// Here x is 2
}
// Here x is 2
✓ Redeclaring a variable using the let keyword can solve this problem.
✓ Redeclaring a variable inside a block will not redeclare the variable outside the block:
Example:
let x = 10;
// Here x is 10
{
let x = 2;
// Here x is 2
}
// Here x is 10


JavaScript Const
✓ The const keyword was introduced in ES6 (2015).
✓ Variables defined with const cannot be Redeclared.
✓ Variables defined with const cannot be Reassigned.
✓ Variables defined with const have Block Scope.
JavaScript Const cannot be Reassigned
A const variable cannot be reassigned:
Example:
const PI = 3.141592653589793;
PI = 3.14; // This will give an error
PI = PI + 10; // This will also give an error
JavaScript Const Must be Assigned
JavaScript const variables must be assigned a value when they are declared:
Correct
const PI = 3.14159265359;
Incorrect
const PI;
PI = 3.14159265359;
When to use JavaScript const?
As a general rule, always declare a variable with const unless you know that the value will change.
Use const when you declare:
✓ A new Array
✓ A new Object
✓ A new Function
✓ A new RegExp


*/