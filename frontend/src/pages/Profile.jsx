import { useEffect, useState } from 'react';
import api from '../api/api';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState({ name: '', email: '', address: '', phone: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      const response = await api.get('/users/profile');
      setProfile(response.data);
    };
    fetchProfile().catch(console.error);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await api.put('/users/profile', profile);
      setProfile(response.data);
      setMessage('Profile updated successfully.');
    } catch (error) {
      setMessage('Could not update your profile.');
    }
  };

  return (
    <div className="card">
      <h1>Your Profile</h1>
      <p>Role: {user?.role}</p>
      {message && <div className="alert">{message}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-control">
          <label>Name</label>
          <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
        </div>
        <div className="form-control">
          <label>Email</label>
          <input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
        </div>
        <div className="form-control">
          <label>Address</label>
          <input value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} />
        </div>
        <div className="form-control">
          <label>Phone</label>
          <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
        </div>
        <button type="submit">Save Profile</button>
      </form>
    </div>
  );
};

export default Profile;
