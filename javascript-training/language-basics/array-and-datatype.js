// let empName = "Bharath";
// let empId = 1234;
// let visaStatus = true;

let empData = {
    "empName": "Bharath",
    "empId": 1234,
    "visaStatus": true,
    "address": {
        "city": "Hyderabad",
        "state": "Telangana"
    }
}

//Access the data from the object.
console.log(empData.empId);
console.log(empData.address.city);

console.log(empData["empId"]); // objectName["keyName"] = value
console.log(empData["address"]["city"]); // objectName["keyName"]["keyName"] = value

let key = "empName";
console.log(empData[key]); //Bharath
console.log(empData.key); //undefined

//Array => Array is nothing but a list of values in JavaScript.
let fruits = ["Apple", "Banana", "Mango", "Grapes"];
console.log(fruits.length);
console.log(fruits[2]);
let prices = [100, 200, 300, 400];
console.log(prices.length);
console.log(prices[2]);
let fruitsAndPrices = ["Apple", 100, "Banana", 200, "Mango", 300, "Grapes", 400];
console.log(fruitsAndPrices.length);
console.log(fruitsAndPrices[2]);
