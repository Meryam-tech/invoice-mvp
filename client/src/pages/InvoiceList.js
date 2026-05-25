import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/InvoiceList.css';

function InvoiceList() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const response = await axios.get('/api/invoices');
      setInvoices(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch invoices');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      try {
        await axios.delete(`/api/invoices/${id}`);
        setInvoices(invoices.filter(inv => inv.id !== id));
      } catch (err) {
        setError('Failed to delete invoice');
        console.error(err);
      }
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <div className="header-section">
        <h1>Invoices</h1>
        <Link to="/create" className="btn btn-primary">+ New Invoice</Link>
      </div>

      {error && <div className="error">{error}</div>}

      {invoices.length === 0 ? (
        <p>No invoices yet. <Link to="/create">Create one now</Link>.</p>
      ) : (
        <table className="invoices-table">
          <thead>
            <tr>
              <th>Invoice #</th>
              <th>Client</th>
              <th>Amount</th>
              <th>Issue Date</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr key={invoice.id}>
                <td>
                  <Link to={`/invoice/${invoice.id}`} className="link">
                    {invoice.invoiceNumber}
                  </Link>
                </td>
                <td>{invoice.clientName}</td>
                <td>${parseFloat(invoice.amount).toFixed(2)}</td>
                <td>{new Date(invoice.issueDate).toLocaleDateString()}</td>
                <td>{new Date(invoice.dueDate).toLocaleDateString()}</td>
                <td>
                  <span className={`status-badge status-${invoice.status}`}>
                    {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                  </span>
                </td>
                <td className="actions">
                  <Link to={`/edit/${invoice.id}`} className="btn btn-primary btn-sm">Edit</Link>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(invoice.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default InvoiceList;
