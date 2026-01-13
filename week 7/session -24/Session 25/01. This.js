console.log(this);
//strict mode 
//"use strict"
console.log(this);
// this inside a function
function show(){
    console.log(this);
}
show();
//this inside an object
let user ={
    name:"Nikhil kumar",
    greet: function(){
        console.log(this.name)
    }
};
user.greet();
//this arrow function
let user1={
    name: "Nikhil kumar",
    greet:()=>{
        console.log(this.name);
    }
}
user1.greet();