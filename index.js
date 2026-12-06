const express = require('express');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.json({
        nombre: 'María Fernanda Choc Choc',
        albumFavorito: 'Head or Heart',
        artista: 'Christina Perri'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});