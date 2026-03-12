let orders = [
    {
        id: 1,
        customerName: "Inza Sandhu",
        items: [
            { menuItemId: 1, quantity: 1 },
            { menuItemId: 3, quantity: 2 }
        ],
        totalAmount: 299 + (99 * 2),
        status: "preparing", // preparing, ready, delivered, cancelled
        orderTime: new Date(),
        tableNumber: 5
    }
];

module.exports = orders;