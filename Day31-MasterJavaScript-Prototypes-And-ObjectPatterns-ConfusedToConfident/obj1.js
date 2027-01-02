function Car(name, model, year){
    this.name = name;
    this.model = model;
    this.year = year;
    this.wheelNumber = function(){
        return 4;
    }
}

const bmw = new Car("BMW", 2026, "Blue");

console.log(bmw);

console.log(bmw.wheelNumber());