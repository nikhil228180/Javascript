function person(name){
    this.name=name;
}
person.prototype.sayHello= function(){
    console.log("Hello!"+this.name);
}
let p1= new person("Nikhil Kumar");
p1.sayHello();