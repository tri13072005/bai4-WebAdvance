var introduction = ["Hello", "I", "am", "Ki"];
var [greeting,pronoun] = introduction;

console.log(greeting);//Hello
console.log(pronoun);//I


//can be also do this with the same result

var [greeting,pronoun] = ["Hello", "I", "am", "Ki"];

console.log(greeting);//Hello
console.log(pronoun);//I


//skip items in an array

var [greeting,,,name] = ["Hello", "I", "am", "Ki"];

console.log(greeting + " " +name);//Hello


//rest parameter(Lấy phần còn lại) 
var [greeting,...rest] = ["Hello", "I", "am", "Ki"];

console.log(greeting);//Hello
console.log(rest);//[ 'I', 'am', 'Ki' ]


//practice
const person = {
    fullName: "Tri",
    age: 21,
};

const {fullName: firstname, age} = person;

console.log(firstname);//Tri
console.log(age);//21
