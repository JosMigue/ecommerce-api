const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controller");
const authMiddleware = require("../middlewares/auth.middleware");

router.get("/products", authMiddleware, productController.index);
router.post("/products", authMiddleware, productController.create);
router.get("/products/show/:id", authMiddleware, productController.show);
router.put("/products/:id", authMiddleware, productController.update);
router.delete("/products/:id", authMiddleware, productController.delete);
module.exports = router;