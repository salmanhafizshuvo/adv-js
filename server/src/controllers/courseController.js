const Course = require('../models/Course');

exports.list = async (req, res) => {
  const courses = await Course.find().sort({ code: 1 }).lean();
  res.json(courses);
};

exports.create = async (req, res) => {
  const course = await Course.create(req.body);
  res.status(201).json(course);
};

exports.update = async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!course) return res.status(404).json({ message: 'Not found' });
  res.json(course);
};

exports.remove = async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) return res.status(404).json({ message: 'Not found' });
  res.json({ success: true });
};
