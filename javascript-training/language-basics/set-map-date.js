//set => Set is a data type that represents a collection of unique values of any data type.
let empIds = new Set();
empIds.add(1234);
empIds.add(1235);
empIds.add(1234);
empIds.add(1237);
empIds.add(1238);

console.log(empIds.size);
console.log(empIds);



//Map => Map is a data type that represents a collection of key-value pairs where the keys can be of any data type.
let empDetails = new Map(); //duplicate keys are not allowed in the map.
empDetails.set("empId", 1234);
empDetails.set("visaStatus", true);
empDetails.set("address", "Hyderabad");
empDetails.set("empId", 1235);//duplicate key, so the value will be updated to 1235

console.log(empDetails.size);
console.log(empDetails.get("empId"));

//Date => Date is a data type that represents a specific point in time, including the date and time information.
let currentDate = new Date();
console.log(currentDate);

//get current year, month, date, hours, minutes, seconds , day
console.log(currentDate.getFullYear()); //2026
console.log(currentDate.getMonth());//0-11 (0=January, 1=February, 2=March, 3=April, 4=May, 5=June, 6=July, 7=August, 8=September, 9=October, 10=Novem
console.log(currentDate.getDate());//23
console.log(currentDate.getHours());//21
console.log(currentDate.getMinutes());//08
console.log(currentDate.getSeconds());//33
console.log(currentDate.getDay());//0-6 (0=Sunday, 1=Monday, 2=Tuesday, 3=Wednesday, 4=Thursday, 5=Friday, 6=Saturday)
