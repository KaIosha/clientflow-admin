import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import '../styles/AddCustomer.css';

const EditCustomer = ({ customers, onUpdate }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const customer = customers.find((c) => c.id === id);

  const [name, setName] = useState(customer ? customer.name : '');
  const [email, setEmail] = useState(customer ? customer.email : '');
  const [phone, setPhone] = useState(customer ? customer.phone : '');
  const [status, setStatus] = useState(customer ? customer.status : 'Active');

  if (!customer) {
    return (
      <div className="add-customer-page">
        <div className="add-customer-card">
          <h2 className="add-customer-heading">Customer not found</h2>
          <button className="cancel-btn" onClick={() => navigate('/customers')}>
            Back to customers
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const initials = name
      .trim()
      .split(' ')
      .map((word) => word[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    onUpdate(customer.id, {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      status,
      initials,
    });

    navigate('/');
  };

  return (
    <div className="add-customer-page">
      <form className="add-customer-card" onSubmit={handleSubmit}>
        <h2 className="add-customer-heading">Edit Customer</h2>

        <label className="form-field">
          <span>Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter customer name"
            required
          />
        </label>

        <label className="form-field">
          <span>Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter customer email"
            required
          />
        </label>

        <label className="form-field">
          <span>Phone</span>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter customer phone"
          />
        </label>

        <label className="form-field">
          <span>Status</span>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </label>

        <div className="form-actions">
          <button type="submit" className="create-btn">
            Save
          </button>
          <button type="button" className="cancel-btn" onClick={() => navigate(-1)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditCustomer;
