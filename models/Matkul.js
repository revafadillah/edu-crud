const mongoose = require('mongoose');

const matkulSchema = new mongoose.Schema({
  _id: String,
  nama_mk: String,
  dosen_pengampu: String,
}, { _id: false });

module.exports = mongoose.model('Matkul', matkulSchema, 'matakuliah');