import React, { useState } from 'react';


const Profile = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const handleTabChange = (tab) => setActiveTab(tab);

  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* Sidebar or Top Navigation */}
        <div className="profile-nav">
          <button
            className={activeTab === 'profile' ? 'active' : ''}
            onClick={() => handleTabChange('profile')}
          >
            Profile
          </button>
          <button
            className={activeTab === 'orders' ? 'active' : ''}
            onClick={() => handleTabChange('orders')}
          >
            Order List
          </button>
          <button
            className={activeTab === 'password' ? 'active' : ''}
            onClick={() => handleTabChange('password')}
          >
            Change Password
          </button>
          <button
            className="logout-btn"
            onClick={() => alert('Logging out...')}
          >
            Logout
          </button>
        </div>

        {/* Main Content Area */}
        <div className="profile-content">
          {activeTab === 'profile' && (
            <div className="tab-section">
              <h2>My Profile</h2>
              <div className="form-group">
                <label>Name</label>
                <input type="text" value="Jane Doe" readOnly />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value="jane@example.com" readOnly />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="text" value="+1 234 567 8901" readOnly />
              </div>
             <button type="submit" className="edit-btn w-25">
                  Save
                </button>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="tab-section">
              <h2>Order List</h2>
              <ul className="order-list">
                <li>#1001 - Ethnic Kurti - ₹1,299 - Delivered</li>
                <li>#1002 - Handcrafted Saree - ₹2,499 - Shipped</li>
                <li>#1003 - Tribal Necklace - ₹599 - Pending</li>
              </ul>
            </div>
          )}

          {activeTab === 'password' && (
            <div className="tab-section">
              <h2>Change Password</h2>
              <form>
                <div className="form-group">
                  <label>Current Password</label>
                  <input type="password" />
                </div>
                <div className="form-group">
                  <label>New Password</label>
                  <input type="password" />
                </div>
                <div className="form-group">
                  <label>Confirm New Password</label>
                  <input type="password" />
                </div>
                <button type="submit" className="edit-btn">
                  Update Password
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
