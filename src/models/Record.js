const mongoose = require('mongoose');

const recordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Record must belong to a user']
  },
  amount: {
    type: Number,
    required: [true, 'Please provide an amount']
  },
  type: {
    type: String,
    enum: ['income', 'expense'],
    required: [true, 'Please specify record type (income/expense)']
  },
  category: {
    type: String,
    required: [true, 'Please provide a category']
  },
  date: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String,
    trim: true
  }
}, { timestamps: true });

// Index for frequent queries
recordSchema.index({ type: 1, category: 1, date: 1 });
recordSchema.index({ userId: 1 });

const Record = mongoose.model('Record', recordSchema);
module.exports = Record;
