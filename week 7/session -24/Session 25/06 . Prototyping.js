let person ={
    greet: function(){
        console.log("Hello!");
    }
};
let user={
    name: "Nikhil"

};
user.__proto__=person;
user.greet(); // Hello!