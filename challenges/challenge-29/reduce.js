const orders = [
    { id: 1, price: 200, quantity: 2 },
    { id: 2, price: 150, quantity: 3 },
    { id: 3, price: 400, quantity: 1 },
    { id: 4, price: 100, quantity: 5 },
];

const output = orders.reduce(
    (prev, order) => {
        return {
            totalPrice: prev.totalPrice + order.price * order.quantity,
            totalQuantity: prev.totalQuantity + order.quantity,
            maxOrderPrice:
                prev.maxOrderPrice < order.quantity * order.price
                    ? order.quantity * order.price
                    : prev.maxOrderPrice,
        };
    },
    {
        totalPrice: 0,
        totalQuantity: 0,
        maxOrderPrice: 0,
    },
);

console.log(output);
