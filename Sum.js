function sum(...numbers) {
    let sum = 0;
    for(let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    return sum;
}

console.log(sum(2,5,7,8,10,13)); 


const arr = [2,5,7,8,10,13];
const total = (arrnum) => {
    let sum = 0;
    for(let i = 0; i < arrnum.length; i++) {
        sum += arrnum[i];
    }
    return sum;
}
console.log(total(arr));

// Arrow function
