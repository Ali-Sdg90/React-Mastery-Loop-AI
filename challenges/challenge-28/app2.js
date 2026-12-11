const numbers = [10, 20, 30, 40, 50];

const output = numbers.reduce((arr, number) => {
    if (number > 20) {
        arr.push(number * 2);
    }

    return arr;
}, []);

console.log(output);
