const express = require('express');
const multer = require('multer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Upload Speicherort
const upload = multer({ dest: 'uploads/' });

// Test Route
app.get('/', (req, res) => {
  res.json({ message: "Fadera Backend läuft!" });
});

// Test Upload
app.post('/upload-scan', upload.single('scan'), (req, res) => {
  res.json({
    success: true,
    file: req.file,
    message: "Scan erfolgreich empfangen!"
  });
});

// Server starten
app.listen(3000, () => {
  console.log("Backend läuft auf http://localhost:3000");
});
