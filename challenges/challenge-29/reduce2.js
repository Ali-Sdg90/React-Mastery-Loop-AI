const products = [
    { name: "Laptop", category: "electronics", price: 1200 },
    { name: "Shirt", category: "clothing", price: 40 },
    { name: "Phone", category: "electronics", price: 800 },
    { name: "Jeans", category: "clothing", price: 60 },
    { name: "Book", category: "books", price: 20 },
    { name: "Mouse", category: "electronics", price: 50 },
];

const output = products.reduce((prev, product) => {
    if (!prev[product.category]) {
        prev[product.category] = {
            count: 1,
            totalPrice: product.price,
        };
    } else {
        prev[product.category].count++;
        prev[product.category].totalPrice += product.price;
    }

    return prev;
}, {});

console.log(output);
