let age= Number(prompt("Enter your age: "));
if (age>18)
{
    document.write("you are eligible to cast vote");
}
else if(age==18)
{
    document.write("Go make your voter id");
}
else
{
    document.write("you are not eligible to cast vote");
}



let day =Number(prompt("Enter day:"));
if(day===1)
{
    console.log("Monday");
}
else if(day===2)
{
    console.log("Tuesday");
}
else if(day===3)
{
    console.log("Wednesday");
}
else if(day===4)
{
    console.log("Thursday");
}
else if(day===5)
{
    console.log("Friday");
}
else if(day===6)
{
    console.log("Saturday");
}
else if(day===7)
{
    console.log("Sunday");
}
else
{
    console.log("Wrong input entered");
}


// let day =4;
switch(day)
{
    case 1:
        console.log("Monday");
    break;
    case 2:
        console.log("Tuesday");
    break;
    case 3:
        console.log("Wednesday")
    break;
    case 4:
        console.log("Thursday")
    break;
    case 5:
        console.log("Friday")
    break;
    case 6:
        console.log("Saturday")
    break;
    case 7:
        console.log("Sunday")
    break;
    default:
        console.log("wrong day")
}

let a = Number(prompt("Enter value of a:"));
let b = Number(prompt("Enter value of b:"));
let char=prompt("enter +,-,*,/,**: ")
switch(char)
{
    case "+":
        console.log(a+b);
    break;
    case "-":
        console.log(a-b)
    break;
    case "*":
        console.log(a*b);
    break;
    case "/":
        console.log(a/b);
    break;
    case "**":
        console.log(a**b);
    break;
    default:
        console.log("Wrong input")
}
