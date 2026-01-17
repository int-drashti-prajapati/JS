let mydate = new Date()
console.log(mydate);

console.log(mydate.toString());
console.log(mydate.toLocaleDateString());
console.log(mydate.toDateString());
console.log(typeof(mydate));

// create our own date
let myCreatedDate = new Date(23,0,2023)
let myCreatedDate1 = new Date(23,0,2023,5,3)
let myCreatedDate2 = new Date("01-04-2025")
let myCreatedDate3 = new Date("2027-2-21")

console.log(myCreatedDate.toString());
console.log(myCreatedDate1.toString());
console.log(myCreatedDate2.toString());
console.log(myCreatedDate3.toString());

//time

let myTimeStemp = Date.now();

console.log(myTimeStemp); 
console.log(myCreatedDate.getTime()); // timestemp in ms from that date mentioned in the myCreatedDate
console.log(Math.floor(Date.now()/1000)); // convert in to seconds


// to get specific details about that day
let newDate = new Date();
console.log(newDate);
console.log(newDate.getMonth() + 1); // months starts with 0 in JS so +1 to get exact month
console.log(newDate.getDate());

// `${newDate.getDate()}` and the time is

newDate.toLocaleDateString('default' , {
    weekday: "long"
})












