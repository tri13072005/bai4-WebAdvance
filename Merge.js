const user = {
    name : "Tri",
    age : 21,
    country : "Viet Nam"
}

const department = {
    id : 1,
    shift : "morning"
}


const merged = {...user, ...department};
console.log(merged);
