import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import CustomerTable from '../components/CustomerTable';
import '../styles/Dashboard.css';

const PER_PAGE = 8;

const Dashboard = ({ customers, onDelete, onToggleSidebar }) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const userName = 'Youssef';

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCustomers.length / PER_PAGE)
  );
  const start = (page - 1) * PER_PAGE;
  const pageCustomers = filteredCustomers.slice(start, start + PER_PAGE);

  const changeSearch = (value) => {
    setSearchTerm(value);
    setPage(1);
  };

  const prevPage = () => setPage((p) => Math.max(1, p - 1));
  const nextPage = () => setPage((p) => Math.min(totalPages, p + 1));

  const handleDelete = (id) => {
    onDelete(id);
  };

  const totalCustomers = customers.length;
  const activeCustomers = customers.filter((c) => c.status === 'Active').length;
  const inactiveCustomers = customers.filter((c) => c.status === 'Inactive').length;
  const newCustomers = customers.filter(
    (c) => new Date(c.joined) > new Date('2026-11-20')
  ).length;

  return (
    <div className="dashboard">
      <Header
        title="Dashboard"
        searchTerm={searchTerm}
        onSearchChange={changeSearch}
        userName={userName}
        onToggleSidebar={onToggleSidebar}
      />

      <div className="welcome-row">
        <div>
          <h2 className="welcome-text">Welcome {userName} </h2>
          <p className="welcome-subtext">Here is an overview of your customers today.</p>
        </div>

        <button className="add-customer-btn" onClick={() => navigate('/customers/new')}>
          <UserPlus size={18} />
          <span>Add Customer</span>
        </button>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Customers"
          value={totalCustomers}
          subtitle="All customers in your workspace"
        />
        <StatCard
          title="Active Customers"
          value={activeCustomers}
          subtitle="Currently engaged accounts"
        />
        <StatCard
          title="New Customers"
          value={newCustomers}
          subtitle="Joined after Nov 20"
        />
        <StatCard
          title="Inactive Customers"
          value={inactiveCustomers}
          subtitle="Need re-engagement"
        />
      </div>

      <CustomerTable customers={pageCustomers} onDelete={handleDelete} />

      <div className="pagination">
        <button className="page-btn" onClick={prevPage} disabled={page === 1}>
          Prev
        </button>
        <span className="page-info">
          Page {page} of {totalPages}
        </span>
        <button
          className="page-btn"
          onClick={nextPage}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Dashboard;