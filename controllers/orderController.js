const orders = require('../data/orders');
const menu = require('../data/menu');
const inventory = require('../data/inventory');

// POST /orders - Naya order place karo
exports.placeOrder = (req, res) => {
    try {
        const { customerName, items, tableNumber } = req.body;
        
        // Validation
        if (!customerName || !items || items.length === 0) {
            return res.status(400).json({ message: "Customer name and items are required" });
        }
        
        // Check items and calculate total
        let totalAmount = 0;
        const orderItems = [];
        
        for (let item of items) {
            const menuItem = menu.find(m => m.id === item.menuItemId);
            
            if (!menuItem) {
                return res.status(404).json({ message: `Item with id ${item.menuItemId} not found` });
            }
            
            if (!menuItem.available) {
                return res.status(400).json({ message: `${menuItem.name} is not available` });
            }
            
            totalAmount += menuItem.price * item.quantity;
            orderItems.push({
                menuItemId: item.menuItemId,
                name: menuItem.name,
                quantity: item.quantity,
                price: menuItem.price
            });
            
            // Update inventory (simple version)
            updateInventoryForItem(menuItem.name, item.quantity);
        }
        
        // Create order
        const newOrder = {
            id: orders.length + 1,
            customerName,
            items: orderItems,
            totalAmount,
            status: "preparing",
            orderTime: new Date(),
            tableNumber: tableNumber || null
        };
        
        orders.push(newOrder);
        
        res.status(201).json({
            message: "✅ Order placed successfully",
            order: newOrder
        });
        
    } catch (error) {
        console.error("Error placing order:", error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// Helper function for inventory update
function updateInventoryForItem(itemName, quantity) {
    // Simple logic - in real app would be more complex
    console.log(`📦 Inventory updated for ${itemName} - quantity: ${quantity}`);
}

// GET /orders/:id - Order details
exports.getOrderById = (req, res) => {
    const id = parseInt(req.params.id);
    const order = orders.find(o => o.id === id);
    
    if (!order) {
        return res.status(404).json({ message: "Order not found" });
    }
    
    res.json(order);
};

// GET /orders - Saare orders (admin)
exports.getAllOrders = (req, res) => {
    res.json(orders);
};

// PATCH /orders/:id/status - Order status update
exports.updateOrderStatus = (req, res) => {
    const id = parseInt(req.params.id);
    const { status } = req.body;
    
    const order = orders.find(o => o.id === id);
    
    if (!order) {
        return res.status(404).json({ message: "Order not found" });
    }
    
    const validStatuses = ["preparing", "ready", "delivered", "cancelled"];
    if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
    }
    
    order.status = status;
    
    res.json({
        message: `✅ Order status updated to ${status}`,
        order
    });
};