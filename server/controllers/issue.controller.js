const Issue = require('../models/Issue');

exports.createIssue = async (req, res, next) => {
  try {
    const { title, description, category, locationText } = req.body;
    if (!title || !description || !category || !locationText) {
      return res.status(400).json({ message: 'All fields are required' });
    }
    if (!Issue.CATEGORIES.includes(category)) {
      return res.status(400).json({ message: 'Invalid category' });
    }

    const photoUrl = req.file ? `/uploads/${req.file.filename}` : '';

    const issue = await Issue.create({
      title,
      description,
      category,
      locationText,
      photoUrl,
      reporter: req.user._id,
      history: [{ status: 'Pending', note: 'Reported by citizen', changedBy: req.user._id }],
    });

    res.status(201).json({ issue });
  } catch (err) {
    next(err);
  }
};

exports.listMyIssues = async (req, res, next) => {
  try {
    const issues = await Issue.find({ reporter: req.user._id }).sort({ createdAt: -1 });
    res.json({ issues });
  } catch (err) {
    next(err);
  }
};

exports.getIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id)
      .populate('reporter', 'name email')
      .populate('history.changedBy', 'name role');
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    // Citizens can only see their own; admins see everything.
    if (req.user.role !== 'admin' && issue.reporter._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    res.json({ issue });
  } catch (err) {
    next(err);
  }
};

exports.categories = (_req, res) => res.json({ categories: Issue.CATEGORIES });
