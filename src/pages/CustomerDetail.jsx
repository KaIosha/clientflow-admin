import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, Calendar, Pencil, Trash2 } from 'lucide-react';
import '../styles/CustomerDetail.css';

const CustomerDetail = ({ customers, onDelete }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const customer = customers.find((c) => c.id === id);

  if (!customer) {
    return (
      <div className="customer-detail">
        <button className="back-btn" onClick={() => navigate('/customers')}>
          <ArrowLeft size={18} /> Back
        </button>
        <p>Customer not found.</p>
      </div>
    );
  }

  const handleDelete = () => {
    onDelete(customer.id);
    navigate('/');
  };

  return (
    <div className="customer-detail">
      <button className="back-btn" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} /> Back
      </button>

      <div className="customer-profile-card">
        <div className="customer-profile-header">
          <div className="customer-avatar-lg">{customer.initials}</div>
          <div>
            <h1 className="customer-profile-name">{customer.name}</h1>
            <span
              className={`status-badge ${
                customer.status === 'Active' ? 'status-active' : 'status-inactive'
              }`}
            >
              {customer.status}
            </span>
          </div>
        </div>

        <div className="customer-profile-info">
          <div className="info-item">
            <Mail size={18} />
            <span>{customer.email}</span>
          </div>
          <div className="info-item">
            <Phone size={18} />
            <span>{customer.phone || '—'}</span>
          </div>
          <div className="info-item">
            <Calendar size={18} />
            <span>Joined {customer.joined}</span>
          </div>
        </div>

        <div className="customer-profile-actions">
          <button
            className="edit-btn"
            onClick={() => navigate(`/customers/${customer.id}/edit`)}
          >
            <Pencil size={18} /> Edit
          </button>
          <button className="delete-btn-lg" onClick={handleDelete}>
            <Trash2 size={18} /> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetail;
