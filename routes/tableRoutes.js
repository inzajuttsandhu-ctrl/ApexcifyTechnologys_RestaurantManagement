const express = require('express');
const router = express.Router();
const tableController = require('../controllers/tableController');

router.get('/tables', tableController.getAllTables);
router.get('/tables/available', tableController.getAvailableTables);
router.post('/tables/reserve', tableController.reserveTable);
router.post('/tables/cancel/:id', tableController.cancelReservation);

module.exports = router;