const Notice = require('../models/Notice');

exports.list = async (req, res) => {
  const audience = req.query.audience;
  const filter = audience && audience !== 'all' ? { audience } : {};
  const notices = await Notice.find(filter).populate('postedBy', 'name role').sort({ createdAt: -1 }).lean();
  res.json(notices);
};

exports.create = async (req, res) => {
  const notice = await Notice.create({ ...req.body, postedBy: req.user.id || req.user._id });
  res.status(201).json(notice);
};

exports.remove = async (req, res) => {
  const notice = await Notice.findByIdAndDelete(req.params.id);
  if (!notice) return res.status(404).json({ message: 'Not found' });
  res.json({ success: true });
};
