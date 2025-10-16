// index.js - API REST para Bebidas Andinas (versión sqlite3)
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
app.use(cors());
app.use(express.json());

// Conexión a la base de datos
const db = new sqlite3.Database('inventario.db', (err) => {
  if (err) console.error('Error al conectar con la base de datos:', err.message);
  else console.log('📦 Conectado a inventario.db');
});

// Crear tablas si no existen
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS productos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      tipo TEXT,
      cantidad INTEGER DEFAULT 0,
      almacen TEXT,
      fechaRegistro TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS movimientos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      productoId INTEGER NOT NULL,
      tipoMovimiento TEXT NOT NULL,
      cantidad INTEGER NOT NULL,
      fechaMovimiento TEXT,
      FOREIGN KEY(productoId) REFERENCES productos(id)
    )
  `);
});


app.get('/productos', (req, res) => {
  db.all('SELECT * FROM productos ORDER BY id DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/productos', (req, res) => {
  const { nombre, tipo, cantidad = 0, almacen } = req.body;
  if (!nombre) return res.status(400).json({ error: 'El nombre es obligatorio' });

  const fechaRegistro = new Date().toISOString();
  const sql = `INSERT INTO productos (nombre, tipo, cantidad, almacen, fechaRegistro) VALUES (?, ?, ?, ?, ?)`;
  db.run(sql, [nombre, tipo, cantidad, almacen, fechaRegistro], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    db.get('SELECT * FROM productos WHERE id = ?', [this.lastID], (err, row) => {
      res.status(201).json(row);
    });
  });
});

app.put('/productos/:id', (req, res) => {
  const id = req.params.id;
  const { nombre, tipo, cantidad, almacen } = req.body;

  db.get('SELECT * FROM productos WHERE id = ?', [id], (err, producto) => {
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });

    const sql = `
      UPDATE productos SET
        nombre = ?, tipo = ?, cantidad = ?, almacen = ?
      WHERE id = ?
    `;
    db.run(sql, [
      nombre ?? producto.nombre,
      tipo ?? producto.tipo,
      cantidad ?? producto.cantidad,
      almacen ?? producto.almacen,
      id
    ], function (err) {
      if (err) return res.status(500).json({ error: err.message });
      db.get('SELECT * FROM productos WHERE id = ?', [id], (err, row) => {
        res.json(row);
      });
    });
  });
});

app.delete('/productos/:id', (req, res) => {
  db.run('DELETE FROM productos WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(204).send();
  });
});


app.post('/movimientos', (req, res) => {
  const { productoId, tipoMovimiento, cantidad } = req.body;
  if (!productoId || !tipoMovimiento || typeof cantidad !== 'number') {
    return res.status(400).json({ error: 'productoId, tipoMovimiento y cantidad son requeridos' });
  }

  db.get('SELECT * FROM productos WHERE id = ?', [productoId], (err, producto) => {
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });

    const fechaMovimiento = new Date().toISOString();
    const sql = `INSERT INTO movimientos (productoId, tipoMovimiento, cantidad, fechaMovimiento) VALUES (?, ?, ?, ?)`;

    db.run(sql, [productoId, tipoMovimiento, cantidad, fechaMovimiento], function (err) {
      if (err) return res.status(500).json({ error: err.message });

      // Actualizar stock
      let nuevaCantidad = producto.cantidad + (tipoMovimiento === 'Entrada' ? cantidad : -cantidad);
      if (nuevaCantidad < 0) nuevaCantidad = 0;

      db.run('UPDATE productos SET cantidad = ? WHERE id = ?', [nuevaCantidad, productoId]);
      db.get('SELECT * FROM movimientos WHERE id = ?', [this.lastID], (err, row) => {
        res.status(201).json(row);
      });
    });
  });
});


app.get('/reporte', (req, res) => {
  const sql = `
    SELECT COALESCE(almacen, 'Sin almacén') AS almacen, SUM(cantidad) AS total
    FROM productos
    GROUP BY almacen
  `;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ API REST corriendo en http://localhost:${PORT}`);
});
