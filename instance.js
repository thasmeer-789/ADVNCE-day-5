class person {
    constructor(name,age){
        this.name=name;
        this.age=age;
    }

    sayCheeese(){
       console.log(`hi , i'm ${this.name}`);
       
    }
}

let s1=new person("irfad",18);
let s2=new person("samit",25);
console.log(s1);
console.log(s2);
console.log(s1 instanceof person);

