const users = [
    {
        'name': 'Tri',
        'age': 21,
        'country': 'Viet Nam'
    },

    {
        'name': 'dave',
        'age': 21,
        'country': 'America'
    },

    {
        'name': 'John',
        'age': 21,
        'country': 'France'
    }
];

// for (x in users) {
//     const {name, age, country} = users[x];
//     console.log(name + " " + age + " " + country);
// }

const clone ={...users}
console.log(clone);