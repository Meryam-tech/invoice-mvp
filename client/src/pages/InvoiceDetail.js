import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/InvoiceDetail.css';

function InvoiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [invoice, setInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchInvoice();
  }, [id]);

  const fetchInvoice = async () => {
    try {
      const response = await axios.get(`/api/invoices/${id}`);
      setInvoice(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch invoice');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      try {
        await axios.delete(`/api/invoices/${id}`);
        navigate('/');
      } catch (err) {
        setError('Failed to delete invoice');
        console.error(err);
      }
    }
  };

  if (loading) return <div className="container"><p>Loading...</p></div>;
  if (error) return <div className="container"><div className="error">{error}</div></div>;
  if (!invoice) return <div className="container"><p>Invoice not found</p></div>;

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to invoices</Link>

      <div className="invoice-detail">
        <div className="invoice-header">
          <div>
            <h1>{invoice.invoiceNumber}</h1>
            <p className="invoice-date">
              Issue Date: {new Date(invoice.issueDate).toLocaleDateString()}
            </p>
          </div>
          <div className={`status-badge status-${invoice.status}`}>
            {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
          </div>
        </div>

        <div className="invoice-body">
          <div className="invoice-section">
            <h2>Client Information</h2>
            <p><strong>Name:</strong> {invoice.clientName}</p>
            {invoice.clientEmail && <p><strong>Email:</strong> {invoice.clientEmail}</p>}
          </div>

          <div className="invoice-section">
            <h2>Invoice Details</h2>
            <p><strong>Amount:</strong> ${parseFloat(invoice.amount).toFixed(2)}</p>
            <p><strong>Issue Date:</strong> {new Date(invoice.issueDate).toLocaleDateString()}</p>
            <p><strong>Due Date:</strong> {new Date(invoice.dueDate).toLocaleDateString()}</p>
            {invoice.description && (
              <p><strong>Description:</strong> {invoice.description}</p>
            )}
          </div>
        </div>

        <div className="invoice-footer">
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete Invoice
          </button>
          <Link to={`/edit/${invoice.id}`} className="btn btn-primary">
            Edit Invoice
          </Link>
        </div>
      </div>
    </div>
  );
}

export default InvoiceDetail;
