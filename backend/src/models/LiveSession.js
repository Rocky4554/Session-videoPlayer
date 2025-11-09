const mongoose = require('mongoose');

const liveSessionSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['admin', 'student'],
    default: 'admin'
  },
  unique_id: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  userurl: {
    type: String,
    required: true
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  is_active: {
    type: Boolean,
    default: true
  },
  participants: [{
    user_type: {
      type: String,
      enum: ['admin', 'student']
    },
    joined_at: {
      type: Date,
      default: Date.now
    }
  }]
}, {
  timestamps: true
});


liveSessionSchema.index({ unique_id: 1 });
liveSessionSchema.index({ is_active: 1 });
liveSessionSchema.index({ created_at: -1 });

module.exports = mongoose.model('LiveSession', liveSessionSchema);
