const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { error } = require('console');
const dato = express();
const PORT = 2222;

//middlewares
dato.use(cors());
dato.use(express.json());

//rutas
dato.get('/mostrarTodo', (rep, res) => {
    const filePath = path.join(__dirname, "personas.json");
    fs.readFile(filePath, 'utf8', (err, data) =>{
        if(err){
            console.error('Error al leer el archivo:', err);
            return res.status(500).json({error: 'Error al leer el archivo'});
        }
        try{
            const personas = JSON.parse(data);
            res.json(personas);
        } catch(parseError){
            console.error('Error al parsear JSON:', parseError);
            return res.status(500).json({error: 'Error al parsear JSON'});
        }
    });
});

//crear servidor
dato.listen(PORT, () => {
    console.log('Servidor corriendo en http//localhost:${PORT}');
});
