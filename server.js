const express = require('express');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const db = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'pasteleria_umm',
    port: 3307
});
db.connect(function(error){
    if(error){
        console.log('No se pudo conectar a MySQL');
        console.log(error.message);
        return;
    }
    console.log('Conectado correctamente a MySQL');
});
app.get('/', function(req, res){
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
app.get('/registro', function(req, res){
    res.sendFile(path.join(__dirname, 'public', 'registro.html'));
});
app.post('/registrar', function(req, res){
    const nombre = req.body.nombre;
    const correo = req.body.correo;
    const password = req.body.password;

    const sql = 'INSERT INTO usuarios (nombre, correo, password) VALUES (?, ?, ?)';

    db.query(sql, [nombre, correo, password], function(error){
        if(error){
            console.log(error);
            res.send('No se pudo guardar el registro. Revisa la base de datos.');
            return;
        }
        res.send('Registro guardado correctamente. Puedes volver a la pagina principal.');
    });
});
app.listen(PORT, function(){
    console.log('Servidor iniciado en http://localhost:3000');
});
