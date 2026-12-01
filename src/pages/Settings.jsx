import { Mail, Phone, MapPin, Calendar, Briefcase } from "lucide-react";
import "../styles/Settings.css";

import { useEffect, useState } from "react";
import { getCustomerById } from "../services/customersApi";

const Settings = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCustomerById(1)
      .then((data) => setUser(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!user) return <p>No user data available.</p>;

  const fullName = `${user.firstName} ${user.lastName}`;
  const initials = `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase();
    
  const location = [user.address?.city, user.address?.country]
    .filter(Boolean)
    .join(", ");
  const role = user.company?.title || "Sales Manager";
  const joined = new Date(user.birthDate).toLocaleDateString('en-US');

  return (
    <div className="settings-page">
      <h1 className="settings-title">Settings</h1>

      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">{initials}</div>
          <div>
            <h2 className="profile-name">{fullName}</h2>
            <span className="profile-role">{role}</span>
          </div>
        </div>

        <div className="profile-grid">
          <div className="profile-item">
            <Mail size={18} />
            <div>
              <span className="profile-label">Email</span>
              <p>{user.email}</p>
            </div>
          </div>
          <div className="profile-item">
            <Phone size={18} />
            <div>
              <span className="profile-label">Phone</span>
              <p>{user.phone}</p>
            </div>
          </div>
          <div className="profile-item">
            <MapPin size={18} />
            <div>
              <span className="profile-label">Location</span>
              <p>{location}</p>
            </div>
          </div>
          <div className="profile-item">
            <Calendar size={18} />
            <div>
              <span className="profile-label">Member Since</span>
              <p>{joined}</p>
            </div>
          </div>
          <div className="profile-item">
            <Briefcase size={18} />
            <div>
              <span className="profile-label">Role</span>
              <p>{role}</p>
            </div>
          </div>
        </div>

        <div className="profile-bio">
          <h3>About me</h3>
          <p>I Love U</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;
