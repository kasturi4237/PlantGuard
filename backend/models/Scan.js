const mongoose = require('mongoose');

const treatmentStepSchema = new mongoose.Schema({
  step: Number,
  action: String,
  type: { type: String, enum: ['Organic', 'Chemical'] }
}, { _id: false });

const scanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  guestSession: { type: String, default: null },
  imageUrl: { type: String, required: true },
  cropType: String,
  isHealthy: Boolean,
  diseaseName: String,
  scientificName: String,
  confidenceScore: Number,
  severity: { type: String, enum: ['None', 'Mild', 'Moderate', 'Severe', null] },
  affectedAreaPercent: Number,
  cause: String,
  symptoms: [String],
  treatmentSteps: [treatmentStepSchema],
  preventiveMeasures: [String],
  yieldImpact: String,
  urgency: String,
  error: String
}, { timestamps: true });

module.exports = mongoose.model('Scan', scanSchema);
