const express = require('express');

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.json({
        nombre: 'María Fernanda Choc Choc',
        cancionFavorita: 'Everything On Fire- Maua Toakley'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});