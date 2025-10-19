const FoodItem = require('../models/FoodItem');

exports.list = async (req, res) => {
  const items = await FoodItem.find().sort({ createdAt: -1 }).lean();
  res.json(items);
};

exports.create = async (req, res) => {
  const item = await FoodItem.create(req.body);
  res.status(201).json(item);
};

exports.update = async (req, res) => {
  const item = await FoodItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
};

exports.remove = async (req, res) => {
  const item = await FoodItem.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json({ success: true });
};
