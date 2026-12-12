const products = [
    { name: "Laptop", price: 1200, inStock: true },
    { name: "Shirt", price: 40, inStock: false },
    { name: "Phone", price: 800, inStock: true },
    { name: "Jeans", price: 60, inStock: true },
    { name: "Book", price: 20, inStock: false },
];

const output = products.reduce((prev, product) => {
    const { name, price, inStock } = product;

    if (!inStock) {
        return prev;
    }

    prev.push({ name, discountedPrice: (price * 80) / 100 });

    return prev;
}, []);

console.log(output);
