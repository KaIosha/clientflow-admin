import { useNavigate } from 'react-router-dom';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import '../styles/CustomerTable.css';

const CustomerTable = ({ customers, onDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="table-container">
      <table className="customer-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Joined</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.length === 0 ? (
            <tr>
              <td colSpan="6" className="empty-row">
                No customers found.
              </td>
            </tr>
          ) : (
            customers.map((customer) => (
              <tr key={customer.id}>
                <td>
                  <div className="customer-cell">
                    <span className="customer-initials">{customer.initials}</span>
                    <span className="customer-name">{customer.name}</span>
                  </div>
                </td>
                <td>{customer.email}</td>
                <td>{customer.phone || '—'}</td>
                <td>
                  <span
                    className={`status-badge ${
                      customer.status === 'Active' ? 'status-active' : 'status-inactive'
                    }`}
                  >
                    {customer.status}
                  </span>
                </td>
                <td>{customer.joined}</td>
                <td>
                  <div className="action-buttons">
                    <button
                      className="action-btn"
                      title="View"
                      onClick={() => navigate(`/customers/${customer.id}`)}
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      className="action-btn"
                      title="Edit"
                      onClick={() => navigate(`/customers/${customer.id}/edit`)}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      className="action-btn delete-btn"
                      title="Delete"
                      onClick={() => onDelete(customer.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CustomerTable;
