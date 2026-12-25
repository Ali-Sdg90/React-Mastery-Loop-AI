const fn = () => {
    let hi = 0;

    // return function report() {
    //     hi++;
    //     return hi;
    // };

    return () => {
        hi++;
        return hi;
    };
};

const newFn = fn();

console.log(newFn());
console.log(newFn());
console.log(newFn());
