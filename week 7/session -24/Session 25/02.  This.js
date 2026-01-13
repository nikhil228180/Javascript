class person {
    constructor(name,email,password,mobile){
        this.name=name;
        this.email=email;
        this.password=password;
        this.mobile=mobile;
    }
    sayHello(){
        console.log("Hello! " +this.name);
    }
    printDetails(){
        console.log("Email: "+this.email);
        console.log("Pssword: "+this.password);
        console.log("Mobile: "+this.mobile);
    }
}
// object
let user1 =new person("Nikhil","nikhil228180@gmail.com","Nikhil@123","6299952667");
user1.sayHello();
user1.printDetails();