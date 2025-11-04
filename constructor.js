class car {
    constructor(brand,model,year){
        this.brand=brand;
        this.model=model;
        this.year=year;
    };
   displayInfo(){
        console.log(`${this.brand} is ${this.model} of ${this.year}`);
   }
}

let a1= new car("toyota","suv",1999);
a1.displayInfo();
console.log(a1);

               