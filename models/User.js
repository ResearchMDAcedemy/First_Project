const mongoose = require('mongoose');

const PaidCourseSchema = new mongoose.Schema({
  courseId: {
    type: Number,
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid'],
    default: 'pending'
  },
  completedModules: {
    type: [Number],
    default: []
  }
});

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: false 
  },
  date: {
    type: Date,
    default: Date.now
  },
  paidCourses: [PaidCourseSchema]  
});

module.exports = mongoose.model('User', UserSchema);
