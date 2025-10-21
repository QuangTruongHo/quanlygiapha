import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext'; // 1. Import useAuth để lấy thông tin user
import { FaCamera } from 'react-icons/fa';
import './CaiDat.css'; // File CSS riêng cho trang này

const CaiDat = () => {
  // 2. Lấy thông tin user từ context
  const { user } = useAuth();

  // State để quản lý các trường input (nếu cần cho việc chỉnh sửa)
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic để lưu thông tin và mật khẩu sẽ ở đây
    console.log("Đã lưu các thay đổi!");
    // Ví dụ: kiểm tra newPassword === confirmPassword trước khi gọi API
  };

  return (
    <div className="page-container settings-page">
      <h1 className="page-main-title">CÀI ĐẶT</h1>

      <form onSubmit={handleSubmit}>
        <div className="settings-grid">
          {/* --- Phần Thông tin tài khoản --- */}
          <div className="settings-card">
            <h2 className="settings-card-title">Thông tin tài khoản</h2>
            <div className="profile-avatar-section">
              <img src={user?.avatar} alt="User Avatar" />
              <button type="button" className="upload-btn">
                <FaCamera /> Thay đổi ảnh
              </button>
            </div>
            <div className="form-group">
              <label htmlFor="fullName">Họ và tên</label>
              <input type="text" id="fullName" defaultValue={user?.name} />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" defaultValue={user?.email} readOnly />
            </div>
          </div>

          {/* --- Phần Bảo mật --- */}
          <div className="settings-card">
            <h2 className="settings-card-title">Bảo mật & Mật khẩu</h2>
            <div className="form-group">
              <label htmlFor="currentPassword">Mật khẩu hiện tại</label>
              <input 
                type="password" 
                id="currentPassword" 
                placeholder="••••••••" 
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="newPassword">Mật khẩu mới</label>
              <input 
                type="password" 
                id="newPassword" 
                placeholder="••••••••" 
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">Xác nhận mật khẩu mới</label>
              <input 
                type="password" 
                id="confirmPassword" 
                placeholder="••••••••" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="settings-actions">
          <button type="submit" className="save-btn">LƯU THAY ĐỔI</button>
        </div>
      </form>
    </div>
  );
};

export default CaiDat;
