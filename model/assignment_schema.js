const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  subject: {
    type: String,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  class: {
    type: String,   // Example: "6A", "7C"
    required: true
  },
  dueDate: {
    type: Date,
    required: true
  },
  description: {
    type: String
  },
  img: {
    type: String  // filename or file path
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

const addSchema1= new mongoose.model("assignment",assignmentSchema);
module.exports = addSchema1;
