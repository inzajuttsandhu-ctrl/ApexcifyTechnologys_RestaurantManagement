const inventory = require('../data/inventory');

// GET /inventory - Saara inventory dekho
exports.getInventory = (req, res) => {
    res.json(inventory);
};

// GET /inventory/low-stock - Low stock items
exports.getLowStockItems = (req, res) => {
    const lowStock = inventory.filter(i => i.quantity <= i.reorderLevel);
    res.json(lowStock);
};

// PUT /inventory/update/:id - Inventory update karo
exports.updateInventory = (req, res) => {
    const id = parseInt(req.params.id);
    const { quantity } = req.body;
    
    if (!quantity) {
        return res.status(400).json({ message: "Quantity is required" });
    }
    
    const item = inventory.find(i => i.id === id);
    
    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }
    
    item.quantity = quantity;
    
    // Check if low stock
    const lowStockMessage = item.quantity <= item.reorderLevel 
        ? `⚠️ Low stock alert for ${item.itemName}!` 
        : null;
    
    res.json({
        message: "✅ Inventory updated",
        item,
        alert: lowStockMessage
    });
};

// POST /inventory/use/:id - Use inventory (when order placed)
exports.useInventory = (req, res) => {
    const id = parseInt(req.params.id);
    const { quantityUsed } = req.body;
    
    const item = inventory.find(i => i.id === id);
    
    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }
    
    if (item.quantity < quantityUsed) {
        return res.status(400).json({ message: `Insufficient ${item.itemName}. Available: ${item.quantity}` });
    }
    
    item.quantity -= quantityUsed;
    
    const lowStockAlert = item.quantity <= item.reorderLevel
        ? `⚠️ ${item.itemName} is low on stock! Please reorder.`
        : null;
    
    res.json({
        message: "✅ Inventory used",
        remainingQuantity: item.quantity,
        alert: lowStockAlert
    });
};