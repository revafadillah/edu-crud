const mongoose = require('mongoose');

const mahasiswaSchema = new mongoose.Schema({
  _id: String,
  nrp: String,
  nama: String,
  Mk: [String],
}, { _id: false });

module.exports = mongoose.model('Mahasiswa', mahasiswaSchema, 'mahasiswa');