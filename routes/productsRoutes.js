import express from "express";
import Product from "../models/products.js";

const router = express.Router();

// Obtener todos los productos
router.get("/", async (req, res) => {
    const productos = await Product.find();
    res.json(productos);
});

// Obtener un producto por ID
router.get("/:id", async (req, res) => {
    const producto = await Product.findById(req.params.id);
    res.json(producto);
});

// Crear producto
router.post("/", async (req, res) => {
    const nuevoProducto = new Product(req.body);
    await nuevoProducto.save();
    res.json(nuevoProducto);
});

// Eliminar producto
router.delete("/:id", async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Producto eliminado" });
});

export default router;
