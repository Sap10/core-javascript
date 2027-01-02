# Object literals

**We use object literals by using curl braces. like the following :**

*each property have key - value pair. Key will be either string or Symbol. Value will be any premptive type , also it can be any reference type like array or object.*

```javascript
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
```

*We can access any object value like the followng way :*

```javascript
console.log(user.name);
```


*In the object key, if we have special character like the `unique-number`, then we need to access the key value like the followng way :*

```javascript
console.log(user["unique-number"]);
```

*We can also get the value by the following way :*

```javascript
const myAge = "age";
console.log(user[myAge]);
```

*If we need to access a function within a object, then we need to access t lik the following way :*

```javascript
const object1 = {
    "numb1" : 34,
    "randNumb" : function(){
        return Math.random();
    }
}

console.log(object1.randNumb());
```

*From a function if we want to create an object from a function then we do like the following way :*

```javascript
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
```

*NOTE : Anyone who wants to create an instance of the constructor can pass arguments to it.*

*In JavaScript, a constructor is a special function or method used to create and initialize objects.*