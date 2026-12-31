function Car(name, model, year){
    this.name = name;
    this.model = model;
    this.year = year;
    this.wheelNumber = function(){
        return 4;
    }
}