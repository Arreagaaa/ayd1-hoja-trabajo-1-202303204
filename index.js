const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.json({
    nombre: "Christian Javier Rivas Arreaga",
    cancion_favorita: "Objects in the Mirror, Mac Miller",
    album_favorito: "Swimming, Mac Miller",
  });
});

app.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});
