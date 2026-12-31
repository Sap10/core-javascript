const user = {
    "name" : "bob",
    "address" : {
        "street" : "250, 2nd cross",
        "country" : "Austrlia"
    },
    "age" : 34,
    "hobbies" : ["swimming", "dancing"],
    "unique-number" : "A01984" 
}

console.log(user.name);

console.log(user["unique-number"]);

const myAge = "age";

console.log(user[myAge]);

const object1 = {
    "numb1" : 34,
    "randNumb" : function(){
        return Math.random();
    }
}

console.log(object1.randNumb());