const express = require("express");
const multer = require("multer");

const PORT = 3000;
const app = express();
const upload = multer({ dest: "uploads/" });

app.get("/", (req, res) => {
  res.send(`
    <h2>Single File Upload</h2>
    <form action="/single" method="POST" enctype="multipart/form-data">
      <input type="text" name="name" placeholder="Your name" required />
      <input type="file" name="photo" required />
      <button type="submit">Upload</button>
    </form>

    <h2>Multiple File Upload</h2>
    <form action="/multiple" method="POST" enctype="multipart/form-data">
      <input type="text" name="title" placeholder="Title" required />
      <input type="file" name="photos" multiple required />
      <button type="submit">Upload</button>
    </form>
  `);
});

app.post("/single", upload.single("photo"), (req, res) => {
  console.log(req.file, req.body);
  res.send(`Hello ${req.body.name}, uploaded: ${req.file.originalname}`);
});

app.post("/multiple", upload.array("photos", 5), (req, res) => {
  console.log(req.files, req.body);
  const names = req.files.map((f) => f.originalname).join(", ");
  res.send(`${req.body.title}: uploaded ${req.files.length} files (${names})`);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});