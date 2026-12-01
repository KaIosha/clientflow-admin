# ClientFlow Dashboard

A responsive customer management dashboard built with React and Vite. It loads user data from the public DummyJSON API and provides a clean interface for browsing, searching, and managing customers.

## Features

- **Dashboard**
  - Overview stats: total, active, new, and inactive customers
  - Searchable customer table
  - Pagination (8 customers per page)
- **Customers**
  - Search by name
  - Filter by status (All / Active / Inactive)
  - Pagination (8 customers per page)
- **Customer actions**
  - View a customer profile
  - Edit customer details
  - Delete a customer
  - Add a new customer
- **Settings**
  - Profile loaded from the API
- **Responsive UI**
  - Collapsible sidebar on desktop
  - Slide-in drawer with overlay on mobile
  - Mobile top bar for navigation

## Tech Stack

- React
- Vite
- React Router
- Axios
- Lucide React (icons)
- CSS

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

## Data Source

Customer data comes from the public DummyJSON API:

```text
https://dummyjson.com/users
```

Requests are handled with Axios in `src/services/customersApi.js`.

> Note: Add, edit, and delete actions update local state only. The public API is read-only, so changes reset on page reload.

## Project Structure

```text
src/
  components/   Reusable UI (Sidebar, Header, CustomerTable, StatCard)
  pages/        Dashboard, Customers, CustomerDetail, AddCustomer, EditCustomer, Settings
  services/     Axios API calls
  styles/       Component styles
  data/         Sample data
  App.jsx       Routes and shared customer state
  main.jsx      App entry with BrowserRouter
```

## Routes

| Path | Page |
| --- | --- |
| `/` | Dashboard |
| `/customers` | Customers list |
| `/customers/new` | Add customer |
| `/customers/:id` | Customer profile |
| `/customers/:id/edit` | Edit customer |
| `/settings` | Settings profile |
