const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');

router.get('/menu', menuController.getAllMenu);
router.get('/menu/:id', menuController.getMenuItem);
router.get('/menu/category/:category', menuController.getMenuByCategory);
router.post('/menu', menuController.addMenuItem);

module.exports = router;