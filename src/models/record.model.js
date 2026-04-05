
const mongoose = require('mongoose')

const recordSchema = new mongoose.Schema({
  amount: {
    type: Number,
    required: [true, 'Amount is required'],
    min: [0.01, 'Amount must be greater than 0']
  },
  type: {
    type: String,
    enum: ['income', 'expense'],
    required: [true, 'Type is required']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
    set: val => val.toLowerCase()
  },
  date: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String,
    trim: true,
    maxlength: [500, 'Notes cannot exceed 500 characters']
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',            
    required: true
  },
  isDeleted: {
    type: Boolean,
    default: false          
  }
}, { timestamps: true })




recordSchema.pre(/^find/, function(next) {
  this.where({ isDeleted: false })
  next()
})

module.exports = mongoose.model('FinancialRecord', recordSchema)