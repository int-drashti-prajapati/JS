const tinderUser = new Object() //singleton object
const tinderUser1= {} //non singleton object

console.log(tinderUser);
console.log(tinderUser1);

tinderUser1.id = 12
tinderUser1.name = "Drashti"
tinderUser1.age = 23

console.log(tinderUser1);

const regularUser = {
    email: "Drashti@gmamil.com",
    fullname: {                 
        userfullname:{  
            firstname : "Rahul",
            Lastname: "Divy" // nested object

        }
    }
}

console.log(regularUser.fullname);

console.log(regularUser.fullname.userfullname);

console.log(regularUser.fullname?.userfullname);// we use ? when we dont know if that object exist or not 

const obj1 = {1: "a", 2:"b"}
const obj2 = {3: "a", 4:"b"}
const obj5 = {5: "a", 6:"b"}

const obj3 = { obj1, obj2}
const obj4 = Object.assign({}, obj1,obj2, obj5) // {} is a source and other objects are destination

console.log(obj3);
console.log(obj4);

const obj6 = {...obj1, ...obj2} // spread 
console.log(obj6);

const users =  [
{ 
    id : 1,
    email : "Drashti@gmail.com"
},

{ 
    id : 1,
    email : "Drashti@gmail.com"
},

{ 
    id : 1,
    email : "Drashti@gmail.com"
},

{ 
    id : 1,
    email : "Drashti@gmail.com"
}

]
users[1].email;
console.log(tinderUser1);

console.log(Object.keys(tinderUser1));
console.log(Object.values(tinderUser1));
console.log(Object.entries(tinderUser1));

console.log(tinderUser1.hasOwnProperty('age'));
console.log(tinderUser1.hasOwnProperty('isLoggedIn'));

const course = {
    coursename: "Js in hindi",
    price : "999",
    courseInstructor: "Hitesh"
}

//destructuring
const {courseInstructor: Ins} = course // dont need to wrirte course.courseInstructor only Ins will do the job

console.log(Ins);

const navbar = () => {

}








