//Array => Array can store a list of values.
let fruits : string []= ["Apple", "Banana", "Mango", "Grapes"];
console.log(fruits.length);
console.log(fruits[2]);
let prices : number []= [100, 200, 300, 400];
console.log(prices.length);
console.log(prices[2]);
let fruitsAndPrices : (string | number) [] = ["Apple", 100, "Banana", 200, "Mango", 300, "Grapes", 400];
console.log(fruitsAndPrices.length);
console.log(fruitsAndPrices[2]);


//Array :
let empInformation : (string | number | boolean ) []= ["Bharath Reddy", 9553220022, true, "Hyderabad"];

//Tuple :
let empDetail : [string, number, boolean] = ["Bharath Reddy", 9553220022, true ];


// function in typescript
function loginIntoApplication(BrowserName:string, Username:string, Password:string):void { //void meaning no data returned
    console.log(`Launch the ${BrowserName} Browser`);
    console.log("Enter the URL: https://www.icici.com/");
    console.log(`Enter the username as ${Username} and password as ${Password}`);
    console.log("Click on the login button");
}

function getAccountBalance() :number {
    console.log("Navigate to the account balance page");
    let accountBalance :number= 100000;
    return accountBalance;
}

//set  in typescript => Set is a data type that represents a collection of unique values of any data type.
let empIds : Set <number | string>= new Set(); //Creating New Empty Set
empIds.add(1234);//Adding value to the set.
empIds.add(1235);
empIds.add(1234);
empIds.add("ONE TWO THREE FOUR");
empIds.add(1238);

console.log(empIds.size);
console.log(empIds);
