const mongoose = require('mongoose');

const dosenSchema = new mongoose.Schema({
  _id: String,
  nip: String,
  nama: String,
}, { _id: false });

module.exports = mongoose.model('Dosen', dosenSchema, 'dosen');