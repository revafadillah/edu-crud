const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

mongoose.connect('mongodb://localhost:27017/edu_pweb2')
  .then(() => console.log('✅ Konek ke MongoDB!'))
  .catch((err) => console.log('❌ Error:', err));

const Dosen = require('./models/Dosen');
const Mahasiswa = require('./models/Mahasiswa');
const Matkul = require('./models/Matkul');

// ================ ROUTES DOSEN ================
app.get('/dosen', async (req, res) => {
  const data = await Dosen.find();
  res.render('Dosen', { dosen: data });
});

app.post('/dosen/save', async (req, res) => {
  const { _id, nip, nama, mode } = req.body;
  if (mode === 'edit') await Dosen.findByIdAndUpdate(_id, { nip, nama });
  else await new Dosen({ _id, nip, nama }).save();
  res.redirect('/dosen');
});

app.get('/dosen/delete/:id', async (req, res) => {
  await Dosen.findByIdAndDelete(req.params.id);
  res.redirect('/dosen');
});

// ================ ROUTES MAHASISWA ================
app.get('/mahasiswa', async (req, res) => {
  const data = await Mahasiswa.find();
  res.render('Mahasiswa', { mahasiswa: data });
});

app.post('/mahasiswa/save', async (req, res) => {
  const { _id, nrp, nama, Mk, mode } = req.body;
  const mkArray = Mk ? Mk.split(',').map(m => m.trim()).filter(m => m !== '') : [];
  if (mode === 'edit') await Mahasiswa.findByIdAndUpdate(_id, { nrp, nama, Mk: mkArray });
  else await new Mahasiswa({ _id, nrp, nama, Mk: mkArray }).save();
  res.redirect('/mahasiswa');
});

app.get('/mahasiswa/delete/:id', async (req, res) => {
  await Mahasiswa.findByIdAndDelete(req.params.id);
  res.redirect('/mahasiswa');
});

// ================ ROUTES MATKUL ================
app.get('/matkul', async (req, res) => {
  const data = await Matkul.find();
  res.render('Matkul', { matkul: data });
});

app.post('/matkul/save', async (req, res) => {
  const { _id, nama_mk, dosen_pengampu, mode } = req.body;
  if (mode === 'edit') await Matkul.findByIdAndUpdate(_id, { nama_mk, dosen_pengampu });
  else await new Matkul({ _id, nama_mk, dosen_pengampu }).save();
  res.redirect('/matkul');
});

app.get('/matkul/delete/:id', async (req, res) => {
  await Matkul.findByIdAndDelete(req.params.id);
  res.redirect('/matkul');
});

app.listen(3000, () => console.log('🚀 Server jalan di http://localhost:3000'));