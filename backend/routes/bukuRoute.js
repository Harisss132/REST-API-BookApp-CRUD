const express = require('express');
const bukuController = require('../controllers/bukuController');
const bukuMiddleware = require('../middleware/bukuMiddleware');

const router = express.Router();

router.get('/', bukuController.getAllBuku);
router.get('/:id', bukuController.getBukuById);
router.post('/', bukuMiddleware.validateCreateBuku, bukuController.createBuku);
router.patch('/:id', bukuMiddleware.validateUpdateBuku, bukuController.updateBuku);
router.delete('/:id', bukuController.deleteBuku);

module.exports = router;
