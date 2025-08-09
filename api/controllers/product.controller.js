const productModel = require("../models/product.model");


exports.index = async (req, res) => {
  try {
    const products = await productModel.find();
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.create = async (req, res) => {
  try {
    const { name, price, description } = req.body;
    const product = await productModel.create({ name, price, description });
    res.status(201).json({ 'message': 'product has been created successfully', 'data': product });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: 'Validation failed',
        errors: error.errors
      });
    }
    res.status(500).json({
      message: 'Internal server error'
    });
  }
};

exports.show = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await productModel.findById(id);
    res.json({ 'data': product });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid product ID' });
    }
    res.status(500).json({ 'message': 'Internal server error' });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { name, price, description } = req.body;
  try {
    const product = await productModel.findByIdAndUpdate(id, { name, price, description }, { new: true });
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({
      'message': 'Product updated successfully',
      'data': product
    });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ 'message': 'Internal server error' });
  }
};

exports.delete = async (req, res) => {
  const {id} = req.params;
  try{
    await productModel.findByIdAndDelete(id);
  }catch(error) {
    return res.status(500).json({ 'message': 'Internal server error: error deleting product' });
  }
  res.json({ 'message': 'Product deleted successfully' });
}