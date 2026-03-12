const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventoryController');

router.get('/inventory', inventoryController.getInventory);
router.get('/inventory/low-stock', inventoryController.getLowStockItems);
router.put('/inventory/update/:id', inventoryController.updateInventory);
router.post('/inventory/use/:id', inventoryController.useInventory);

module.exports = router;