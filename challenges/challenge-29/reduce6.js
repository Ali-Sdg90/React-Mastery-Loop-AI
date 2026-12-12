const orders = [
    {
        id: 1,
        customer: "Ali",
        status: "completed",
        items: [
            { name: "Laptop", category: "Tech", price: 1000, quantity: 1 },
            { name: "Mouse", category: "Tech", price: 50, quantity: 2 },
        ],
    },
    {
        id: 2,
        customer: "Sara",
        status: "cancelled",
        items: [{ name: "Phone", category: "Tech", price: 800, quantity: 1 }],
    },
    {
        id: 3,
        customer: "Ali",
        status: "completed",
        items: [
            { name: "Book", category: "Education", price: 30, quantity: 3 },
        ],
    },
    {
        id: 4,
        customer: "Reza",
        status: "completed",
        items: [
            { name: "Mouse", category: "Tech", price: 50, quantity: 3 },
            { name: "Pen", category: "Education", price: 10, quantity: 5 },
        ],
    },
    {
        id: 5,
        customer: "Sara",
        status: "pending",
        items: [
            { name: "Book", category: "Education", price: 30, quantity: 2 },
        ],
    },
    {
        id: 6,
        customer: "Sara",
        status: "completed",
        items: [
            { name: "Keyboard", category: "Tech", price: 100, quantity: 2 },
            { name: "Book", category: "Education", price: 30, quantity: 1 },
        ],
    },
];

const output = orders.reduce(
    (prev, order, index) => {
        const { customer, status, items } = order;

        prev.totalOrders++;

        switch (status) {
            case "completed":
                prev.completedOrders++;
                break;
            case "pending":
                prev.pendingOrders++;
                break;
            case "cancelled":
                prev.cancelledOrders++;
                break;
            default:
                break;
        }

        let orderRevenue = 0;
        let orderProduct = [];
        // const bestSellingProduct = ;

        if (status === "completed") {
            for (let item of items) {
                orderRevenue += item.price * item.quantity;

                prev.totalProductsSold += item.quantity;

                orderProduct.push(item.name);

                if (!prev.categories[item.category]) {
                    prev.categories[item.category] = {
                        totalQuantity: 0,
                        totalRevenue: 0,
                    };
                }

                prev.categories[item.category].totalQuantity += item.quantity;
                prev.categories[item.category].totalRevenue +=
                    item.price * item.quantity;
            }

            prev.totalRevenue += orderRevenue;

            prev.averageOrderValue = prev.totalRevenue / (index + 1); // idk how to apply it for all orders...

            if (!prev.customers[customer]) {
                prev.customers[customer] = {
                    orderCount: 0,
                    totalSpent: 0,
                    products: [],
                };
            }

            prev.customers[customer].orderCount++;
            prev.customers[customer].totalSpent += orderRevenue;
            prev.customers[customer].products.push(orderProduct);
        }

        return prev;
    },
    {
        totalOrders: 0,
        completedOrders: 0,
        cancelledOrders: 0,
        pendingOrders: 0,

        totalRevenue: 0,
        totalProductsSold: 0,
        averageOrderValue: 0,

        customers: {},

        categories: {},

        bestSellingProduct: {
            name: null,
            quantity: 0,
        },

        topCustomer: {},
    },
);

console.log(output);
