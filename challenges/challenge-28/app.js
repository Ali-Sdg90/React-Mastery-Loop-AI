const products = [
    { name: "Keyboard", price: 80 },
    { name: "Keyboard", price: 80 },
    { name: "Mouse", price: 40 },
    { name: "Mouse", price: 40 },
    { name: "Mouse", price: 40 },
    { name: "Mouse", price: 40 },
    { name: "Monitor", price: 250 },
    { name: "Monitor", price: 250 },
    { name: "Monitor", price: 250 },
];

const sortedProducts = products.reduce((sum, product) => {
    sum[product.name] = (sum[product.name] ?? 0) + 1;

    return sum;
}, {});

console.log(sortedProducts);

const output = products.reduce(
    (sum, product) => {
        return {
            totalPrice: sum.totalPrice + product.price,
            count: sum.count + 1,
        };
    },
    {
        totalPrice: 0,
        count: 0,
    },
);

console.log(output);
