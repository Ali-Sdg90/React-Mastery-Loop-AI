const orders = [
    {
        customer: "Ali",
        items: [
            { name: "Laptop", price: 1200, quantity: 1 },
            { name: "Mouse", price: 50, quantity: 2 },
        ],
    },
    {
        customer: "Sara",
        items: [{ name: "Phone", price: 800, quantity: 1 }],
    },
    {
        customer: "Ali",
        items: [{ name: "Keyboard", price: 100, quantity: 2 }],
    },
    {
        customer: "Reza",
        items: [{ name: "Book", price: 20, quantity: 3 }],
    },
];

const output = orders.reduce((prev, order) => {
    const { customer, items } = order;

    if (!prev[customer]) {
        prev[customer] = {
            orderCount: 0,
            totalQuantity: 0,
            totalPrice: 0,
            products: [],
        };
    }

    prev[customer].orderCount++;

    for (let i = 0; i < items.length; i++) {
        prev[customer].totalQuantity += items[i].quantity;
        prev[customer].totalPrice += items[i].price * items[i].quantity;
        prev[customer].products.push(items[i].name);
    }

    return prev;
}, {});

console.log(output);
