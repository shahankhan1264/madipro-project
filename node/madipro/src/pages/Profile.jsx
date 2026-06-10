import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { Link } from 'react-router-dom';
import { useToastStore } from '../store/toastStore';
import { userService } from '../services';
import './Profile.css';

export default function Profile() {
  const { user, updateUser } = useAuthStore();
  const toast = useToastStore((s) => s.show);
  const [tab, setTab]           = useState('profile');
  const [editing, setEditing]   = useState(false);
  const [saving, setSaving]     = useState(false);
  const [form, setForm]         = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [addresses, setAddresses]   = useState([]);
  const [addrLoading, setAddrLoading] = useState(false);
  const [addingAddr, setAddingAddr]   = useState(false);
  const [newAddr, setNewAddr] = useState({ label: 'Home', name: '', phone: '', address: '', city: '', state: '', pincode: '' });

  useEffect(() => {
    if (tab === 'addresses') {
      setAddrLoading(true);
      userService.getAddresses()
        .then((d) => setAddresses(d.addresses))
        .catch(() => toast('Failed to load addresses', 'error'))
        .finally(() => setAddrLoading(false));
    }
  }, [tab]);

  const handleSave = async () => {
    setSaving(true);
    try {
      const data = await userService.updateProfile(form);
      updateUser(data.user);
      setEditing(false);
      toast('Profile updated successfully', 'success');
    } catch (err) {
      toast(err.message || 'Update failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    if (!newAddr.name || !newAddr.address || !newAddr.city) return;
    try {
      const data = await userService.addAddress(newAddr);
      setAddresses(data.addresses);
      setAddingAddr(false);
      setNewAddr({ label: 'Home', name: '', phone: '', address: '', city: '', state: '', pincode: '' });
      toast('Address added', 'success');
    } catch (err) {
      toast(err.message || 'Failed to add address', 'error');
    }
  };

  const removeAddress = async (id) => {
    try {
      const data = await userService.deleteAddress(id);
      setAddresses(data.addresses);
      toast('Address removed', 'info');
    } catch (err) {
      toast(err.message || 'Failed to remove', 'error');
    }
  };

  const setDefault = async (id) => {
    try {
      const data = await userService.setDefaultAddr(id);
      setAddresses(data.addresses);
      toast('Default address updated', 'success');
    } catch (err) {
      toast(err.message || 'Failed to update', 'error');
    }
  };

  return (
    <div className="profile-page">
      <h1>My Account</h1>
      <div className="profile-layout">
        <aside className="profile-sidebar">
          <div className="profile-avatar" aria-hidden="true">{user?.name?.[0]?.toUpperCase()}</div>
          <strong>{user?.name}</strong>
          <span>{user?.email}</span>
          <nav className="profile-nav" aria-label="Account navigation">
            <button className={`profile-nav-btn ${tab === 'profile' ? 'active' : ''}`} onClick={() => setTab('profile')}>&#128100; Profile</button>
            <button className={`profile-nav-btn ${tab === 'addresses' ? 'active' : ''}`} onClick={() => setTab('addresses')}>&#128205; Addresses</button>
            <Link to="/orders">&#128230; My Orders</Link>
            <Link to="/upload-prescription">&#128138; Prescriptions</Link>
          </nav>
        </aside>

        <div className="profile-content">
          {tab === 'profile' && (
            <div className="profile-card">
              <div className="profile-card-header">
                <h3>Personal Information</h3>
                {!editing && <button className="edit-btn" onClick={() => setEditing(true)}>Edit</button>}
              </div>
              <div className="profile-fields">
                <div className="profile-field">
                  <label htmlFor="pf-name">Full Name</label>
                  {editing ? <input id="pf-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /> : <span>{user?.name}</span>}
                </div>
                <div className="profile-field">
                  <label>Email Address</label>
                  <span>{user?.email}</span>
                </div>
                <div className="profile-field">
                  <label htmlFor="pf-phone">Phone Number</label>
                  {editing ? <input id="pf-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /> : <span>{user?.phone || 'Not added'}</span>}
                </div>
              </div>
              {editing && (
                <div className="edit-actions">
                  <button className="save-btn" onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
                  <button className="cancel-btn" onClick={() => setEditing(false)}>Cancel</button>
                </div>
              )}
            </div>
          )}

          {tab === 'addresses' && (
            <div className="profile-card">
              <div className="profile-card-header">
                <h3>Saved Addresses</h3>
                <button className="edit-btn" onClick={() => setAddingAddr(true)}>+ Add New</button>
              </div>
              {addrLoading ? <p style={{ color: '#888', fontSize: 14 }}>Loading addresses...</p> : null}
              {!addrLoading && addresses.length === 0 && !addingAddr && (
                <p className="no-addr">No saved addresses. Add one to speed up checkout.</p>
              )}
              <div className="addr-list">
                {addresses.map((addr) => (
                  <div key={addr._id} className={`addr-card ${addr.isDefault ? 'default' : ''}`}>
                    <div className="addr-top">
                      <span className="addr-label">{addr.label}</span>
                      {addr.isDefault && <span className="default-badge">Default</span>}
                    </div>
                    <p className="addr-name">{addr.name} &bull; {addr.phone}</p>
                    <p className="addr-text">{addr.address}, {addr.city}, {addr.state} &mdash; {addr.pincode}</p>
                    <div className="addr-actions">
                      {!addr.isDefault && <button className="addr-btn" onClick={() => setDefault(addr._id)}>Set as Default</button>}
                      <button className="addr-btn remove" onClick={() => removeAddress(addr._id)}>Remove</button>
                    </div>
                  </div>
                ))}
              </div>
              {addingAddr && (
                <form className="add-addr-form" onSubmit={handleAddAddress} noValidate>
                  <h4>New Address</h4>
                  <div className="addr-form-grid">
                    {[
                      { key: 'label', label: 'Label', type: 'text' }, { key: 'name', label: 'Full Name', type: 'text' },
                      { key: 'phone', label: 'Phone', type: 'tel' }, { key: 'address', label: 'Street Address', type: 'text' },
                      { key: 'city', label: 'City', type: 'text' }, { key: 'state', label: 'State', type: 'text' },
                      { key: 'pincode', label: 'Pincode', type: 'tel' },
                    ].map((f) => (
                      <div className="form-group" key={f.key}>
                        <label htmlFor={`addr-${f.key}`}>{f.label}</label>
                        <input id={`addr-${f.key}`} type={f.type} value={newAddr[f.key]} onChange={(e) => setNewAddr({ ...newAddr, [f.key]: e.target.value })} />
                      </div>
                    ))}
                  </div>
                  <div className="edit-actions">
                    <button type="submit" className="save-btn">Save Address</button>
                    <button type="button" className="cancel-btn" onClick={() => setAddingAddr(false)}>Cancel</button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
