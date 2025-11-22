const mongoose = require('mongoose');

const TubeSchema = new mongoose.Schema({
  id: { type: String },
  type: { type: String }, // 'rect' | 'square'
  width: Number,
  height: Number,
  thickness: Number,
  length: Number,
  angle: Number,
  position: {
    x: Number, y: Number, z: Number
  },
  rotation: {
    x: Number, y: Number, z: Number
  }
}, { _id: false });

const ProjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  tubes: { type: [TubeSchema], default: [] },
  meta: { type: Object, default: {} },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', ProjectSchema);
