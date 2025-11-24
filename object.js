// using object literals:
let obj = {name : "Saurav",rollno : 25};
console.log(obj);


// using new object constructor:
let car=new Object();
car.name="TATA";
car.color="White";
car.model=2023;
car.engine=2100;
console.log(car);


// to add properties:
obj.course="B.tech";
obj.specialisation="Core CSE";
console.log(obj)


// to update properties:
obj.rollno=28;
console.log(obj)


// to delete property:
delete obj.course;
console.log(obj)


// dot notation:
console.log(obj.name);

// square notation:
console.log(obj["rollno"]);


// check existence:
console.log("course" in obj)
console.log(obj.hasOwnProperty("rollno"))


for(let i in obj)
    {
        
}