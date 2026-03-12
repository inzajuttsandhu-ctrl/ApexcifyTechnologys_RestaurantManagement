const menu = require('../data/menu');

// GET /menu - Saara menu dikhao
exports.getAllMenu = (req, res) => {
    res.json(menu);
};

// GET /menu/:id - Ek item ki details
exports.getMenuItem = (req, res) => {
    const id = parseInt(req.params.id);
    const item = menu.find(i => i.id === id);
    
    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }
    
    res.json(item);
};

// GET /menu/category/:category - Category ke hisaab se items
exports.getMenuByCategory = (req, res) => {
    const category = req.params.category;
    const items = menu.filter(i => i.category.toLowerCase() === category.toLowerCase());
    
    if (items.length === 0) {
        return res.status(404).json({ message: "No items in this category" });
    }
    
    res.json(items);
};

// POST /menu - Naya item add (admin feature)
exports.addMenuItem = (req, res) => {
    const { name, price, category, preparationTime } = req.body;
    
    if (!name || !price || !category) {
        return res.status(400).json({ message: "Name, price and category are required" });
    }
    
    const newItem = {
        id: menu.length + 1,
        name,
        price,
        category,
        available: true,
        preparationTime: preparationTime || 15
    };
    
    menu.push(newItem);
    res.status(201).json(newItem);
};