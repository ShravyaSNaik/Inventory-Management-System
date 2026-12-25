require('dotenv').config();
const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
const path = require('path');

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});
app.get('/script.js', (req, res) => {
    res.sendFile(path.join(__dirname, 'script.js'));
});

// MySQL connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) throw err;
    console.log('Connected to MySQL');
});

// API Endpoints (5 queries)
// 1. Add a new product
app.post('/add-product', (req, res) => {
    const { name, description, price, category } = req.body;
    const sql = 'INSERT INTO Products (name, description, price, category) VALUES (?, ?, ?, ?)';
    db.query(sql, [name, description, price, category], (err, result) => {
        if (err) throw err;
        res.send('Product added successfully');
    });
});

// 2. View all inventory (with joins)
app.get('/inventory', (req, res) => {
    const sql = `
        SELECT i.id, p.name AS product_name, s.name AS supplier_name, i.quantity, i.date_added
        FROM Inventory i
        JOIN Products p ON i.product_id = p.id
        JOIN Suppliers s ON i.supplier_id = s.id
    `;
    db.query(sql, (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// 3. Update stock quantity
app.put('/update-stock/:id', (req, res) => {
    const { quantity } = req.body;
    const sql = 'UPDATE Inventory SET quantity = ? WHERE id = ?';
    db.query(sql, [quantity, req.params.id], (err, result) => {
        if (err) throw err;
        res.send('Stock updated successfully');
    });
});

// 4. Delete a product
app.delete('/delete-product/:id', (req, res) => {
    const sql = 'DELETE FROM Products WHERE id = ?';
    db.query(sql, [req.params.id], (err, result) => {
        if (err) throw err;
        res.send('Product deleted successfully');
    });
});

// 5. Search products by category
app.get('/search-products/:category', (req, res) => {
    const sql = 'SELECT * FROM Products WHERE category = ?';
    db.query(sql, [req.params.category], (err, results) => {
        if (err) throw err;
        res.json(results);
    });
});

// Start server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});