const mongoose = require('mongoose');

const CATEGORIES = [
  'Pothole',
  'Garbage',
  'Streetlight',
  'Water Leakage',
  'Damaged Road',
  'Drainage',
  'Other',
];
const STATUSES = ['Pending', 'In Progress', 'Resolved', 'Rejected'];

const historySchema = new mongoose.Schema(
  {
    status: { type: String, enum: STATUSES, required: true },
    note: { type: String, default: '' },
    changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    changedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const issueSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, required: true, trim: true, maxlength: 2000 },
    category: { type: String, enum: CATEGORIES, required: true },
    locationText: { type: String, required: true, trim: true, maxlength: 250 },
    photoUrl: { type: String, default: '' },
    status: { type: String, enum: STATUSES, default: 'Pending' },
    reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    history: { type: [historySchema], default: [] },
  },
  { timestamps: true }
);

issueSchema.statics.CATEGORIES = CATEGORIES;
issueSchema.statics.STATUSES = STATUSES;

module.exports = mongoose.model('Issue', issueSchema);
