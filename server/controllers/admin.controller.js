const Issue = require('../models/Issue');

exports.listAllIssues = async (req, res, next) => {
  try {
    const { status, category, q } = req.query;
    const filter = {};
    if (status && Issue.STATUSES.includes(status)) filter.status = status;
    if (category && Issue.CATEGORIES.includes(category)) filter.category = category;
    if (q) filter.title = { $regex: q, $options: 'i' };
    const issues = await Issue.find(filter)
      .populate('reporter', 'name email')
      .sort({ createdAt: -1 });
    res.json({ issues });
  } catch (err) {
    next(err);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const { status, note } = req.body;
    if (!Issue.STATUSES.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });

    issue.status = status;
    issue.history.push({
      status,
      note: note || '',
      changedBy: req.user._id,
    });
    await issue.save();
    res.json({ issue });
  } catch (err) {
    next(err);
  }
};

exports.stats = async (_req, res, next) => {
  try {
    const [byStatus, byCategory, total] = await Promise.all([
      Issue.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
      Issue.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
      Issue.countDocuments(),
    ]);
    res.json({ total, byStatus, byCategory });
  } catch (err) {
    next(err);
  }
};
