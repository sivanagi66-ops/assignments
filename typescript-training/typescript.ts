
/********************Primitive Datatypes********************/
/*************************************************************/

//number => It can store numbers with decimals without decimals.
let empId : number = 1234;
let hikePercentage : number = 98.23 ;

// string => The data type that can store text, characters, words, sent
let empName : string = "Bharath Reddy";
let empRole : string = 'Senior SDET';

//boolean => Boolean data type will be used to store the result of a c
let isRaining : boolean = true;


// non primitives data types
//create template to store object
interface empInfo {
  "empName": string,
  "empId": number,
  "visaStatus": boolean,
  "address": {
    "city": string,
    "state": string
  }
}

//storing the data
let empDetails : empInfo = {
  "empName": "Bharath",
  "empId": 1234,
  "visaStatus": true,
  "address": {
    "city": "Hyderabad",
    "state": "Telangana"
  }
}
