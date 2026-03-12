const tables = require('../data/tables');

// GET /tables - Saari tables dekho
exports.getAllTables = (req, res) => {
    res.json(tables);
};

// GET /tables/available - Available tables
exports.getAvailableTables = (req, res) => {
    const availableTables = tables.filter(t => !t.isReserved);
    res.json(availableTables);
};

// POST /tables/reserve - Table reserve karo
exports.reserveTable = (req, res) => {
    const { tableId, customerName } = req.body;
    
    if (!tableId || !customerName) {
        return res.status(400).json({ message: "Table ID and customer name are required" });
    }
    
    const table = tables.find(t => t.id === tableId);
    
    if (!table) {
        return res.status(404).json({ message: "Table not found" });
    }
    
    if (table.isReserved) {
        return res.status(400).json({ message: "Table is already reserved" });
    }
    
    table.isReserved = true;
    table.reservedBy = customerName;
    table.reservationTime = new Date();
    
    res.json({
        message: "✅ Table reserved successfully",
        table
    });
};

// POST /tables/cancel/:id - Reservation cancel
exports.cancelReservation = (req, res) => {
    const id = parseInt(req.params.id);
    const table = tables.find(t => t.id === id);
    
    if (!table) {
        return res.status(404).json({ message: "Table not found" });
    }
    
    if (!table.isReserved) {
        return res.status(400).json({ message: "Table is not reserved" });
    }
    
    table.isReserved = false;
    table.reservedBy = null;
    table.reservationTime = null;
    
    res.json({
        message: "✅ Reservation cancelled",
        table
    });
};