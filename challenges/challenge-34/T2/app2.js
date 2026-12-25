const users = [
    { name: "Ali", age: 30, active: true },
    { name: "Sara", age: 22, active: false },
    { name: "Reza", age: 25, active: true },
    { name: "Maryam", age: 20, active: true },
];

const removedUsers = users.filter((item) => item.active);

const sortUsers = removedUsers.sort((a, b) => a.age - b.age);

const output = sortUsers.map((user) => user.name);

console.log(output);

