# Invoice MVP

A simple MVP (Minimum Viable Product) for managing invoices with a Node.js/Express backend and React frontend.

## Features

- ✅ Create, read, update, and delete invoices
- ✅ Track invoice status (pending, paid, overdue)
- ✅ Store client information
- ✅ Simple and clean UI
- ✅ SQLite database for persistence

## Tech Stack

**Backend:**
- Node.js
- Express.js
- SQLite3

**Frontend:**
- React
- React Router
- Axios

## Installation

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Setup

1. Clone the repository:
```bash
git clone https://github.com/Meryam-tech/invoice-mvp.git
cd invoice-mvp
```

2. Install backend dependencies:
```bash
npm install
```

3. Install frontend dependencies:
```bash
cd client
npm install
cd ..
```

## Running the Application

### Development Mode

To run both backend and frontend concurrently:
```bash
npm run dev
```

This will start:
- Backend on `http://localhost:5000`
- Frontend on `http://localhost:3000`

### Production Build

1. Build the frontend:
```bash
npm run build
```

2. Start the server:
```bash
npm start
```

## API Endpoints

### Invoices

- `GET /api/invoices` - Get all invoices
- `GET /api/invoices/:id` - Get a specific invoice
- `POST /api/invoices` - Create a new invoice
- `PUT /api/invoices/:id` - Update an invoice
- `DELETE /api/invoices/:id` - Delete an invoice

### Invoice Object

```json
{
  "id": 1,
  "invoiceNumber": "INV-001",
  "clientName": "John Doe",
  "clientEmail": "john@example.com",
  "amount": 1000.00,
  "issueDate": "2024-01-01",
  "dueDate": "2024-02-01",
  "description": "Project work",
  "status": "pending",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

## Project Structure

```
invoice-mvp/
├── server/
│   └── index.js                 # Express server and API routes
├── client/
│   ├── public/
│   │   └── index.html           # HTML template
│   ├── src/
│   │   ├── pages/
│   │   │   ├── InvoiceList.js   # List all invoices
│   │   │   ├── InvoiceForm.js   # Create/edit invoice form
│   │   │   └── InvoiceDetail.js # View invoice details
│   │   ├── styles/
│   │   │   ├── InvoiceList.css
│   │   │   ├── InvoiceForm.css
│   │   │   └── InvoiceDetail.css
│   │   ├── App.js               # Main app component
│   │   ├── App.css              # Global styles
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   └── package.json
├── package.json
├── .gitignore
└── README.md
```

## Usage

1. Navigate to `http://localhost:3000`
2. Click "Create Invoice" to add a new invoice
3. Fill in the invoice details and click "Save Invoice"
4. View all invoices on the dashboard
5. Click on an invoice to view details
6. Edit or delete invoices as needed

## License

MIT
