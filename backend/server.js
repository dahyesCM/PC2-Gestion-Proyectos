const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/proyectos', (req, res) => {
    res.json([
        { id: 1, nombre: 'Sistema Web' }
    ]);
});

app.post('/proyectos', (req, res) => {
    res.json({
        mensaje: 'Proyecto creado correctamente'
    });
});

app.put('/proyectos/:id', (req, res) => {
    res.json({
        mensaje: 'Proyecto actualizado'
    });
});

app.delete('/proyectos/:id', (req, res) => {
    res.json({
        mensaje: 'Proyecto eliminado'
    });
});

app.listen(3000, () => {
    console.log('Servidor ejecutándose en puerto 3000');
});