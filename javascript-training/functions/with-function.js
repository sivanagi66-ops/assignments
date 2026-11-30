console.log("***************TEST CASE 2: VERIFY THE ACCOUNT BALANCE***************");
loginIntoApplication("Firefox", "Senthil", "Senthil123");
console.log("Verify the home page is displayed");
console.log("Verify the account balance is displayed as " + getAccountBalance());
logoutAndCloseBrowser();

// Test Case 3: verify the account statement
console.log("***************TEST CASE 3: VERIFY THE ACCOUNT STATEMENT***************");
loginIntoApplication("Edge", "Manisha", "Manisha123");
console.log("Verify the home page is displayed");
console.log("Navigate to the account statement page");
console.log("Verify the account statement is displayed with the following details:");
logoutAndCloseBrowser();


function loginIntoApplication(BrowserName, Username, Password) {
    console.log(`Launch the ${BrowserName} Browser`);
    console.log("Enter the URL: https://www.icici.com/");
    console.log(`Enter the username as ${Username} and password as ${Password}`);
    console.log("Click on the login button");
}

function getAccountBalance() {
    console.log("Navigate to the account balance page");
    let accountBalance = 100000;
    return accountBalance;
}
