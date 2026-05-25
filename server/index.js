const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database setup
const dbPath = path.join(__dirname, 'invoices.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS invoices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      invoiceNumber TEXT UNIQUE NOT NULL,
      clientName TEXT NOT NULL,
      clientEmail TEXT,
      amount REAL NOT NULL,
      issueDate TEXT NOT NULL,
      dueDate TEXT NOT NULL,
      status TEXT DEFAULT 'pending',
      description TEXT,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
      updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

// Routes

// Get all invoices
app.get('/api/invoices', (req, res) => {
  db.all('SELECT * FROM invoices ORDER BY createdAt DESC', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// Get single invoice
app.get('/api/invoices/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM invoices WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (!row) {
      res.status(404).json({ error: 'Invoice not found' });
    } else {
      res.json(row);
    }
  });
});

// Create invoice
app.post('/api/invoices', (req, res) => {
  const { invoiceNumber, clientName, clientEmail, amount, issueDate, dueDate, description, status } = req.body;

  db.run(
    `INSERT INTO invoices (invoiceNumber, clientName, clientEmail, amount, issueDate, dueDate, description, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [invoiceNumber, clientName, clientEmail, amount, issueDate, dueDate, description, status || 'pending'],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.status(201).json({ id: this.lastID, invoiceNumber, clientName, clientEmail, amount, issueDate, dueDate, description, status: status || 'pending' });
      }
    }
  );
});

// Update invoice
app.put('/api/invoices/:id', (req, res) => {
  const { id } = req.params;
  const { invoiceNumber, clientName, clientEmail, amount, issueDate, dueDate, description, status } = req.body;

  db.run(
    `UPDATE invoices SET invoiceNumber = ?, clientName = ?, clientEmail = ?, amount = ?, issueDate = ?, dueDate = ?, description = ?, status = ?, updatedAt = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [invoiceNumber, clientName, clientEmail, amount, issueDate, dueDate, description, status, id],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else if (this.changes === 0) {
        res.status(404).json({ error: 'Invoice not found' });
      } else {
        res.json({ id, invoiceNumber, clientName, clientEmail, amount, issueDate, dueDate, description, status });
      }
    }
  );
});

// Delete invoice
app.delete('/api/invoices/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM invoices WHERE id = ?', [id], function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (this.changes === 0) {
      res.status(404).json({ error: 'Invoice not found' });
    } else {
      res.json({ message: 'Invoice deleted successfully' });
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
