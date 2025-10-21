import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // 1. Import useAuth
import { FaHome, FaSitemap, FaUsers, FaHistory, FaCalendarAlt, FaCog, FaSignOutAlt, FaUserShield } from 'react-icons/fa';
import './Dashboard.css';
import logo from '../assets/logo.png';

const Sidebar = () => {
  const { user, logout } = useAuth(); // 2. Lấy user và hàm logout từ context

  return (
    <aside className="sidebar">
      <Link to="/dashboard" className="sidebar-header-link">
        <div className="sidebar-header">
          <img src={logo} alt="Logo" className="sidebar-logo" />
          <div className="sidebar-title">
            <span>GENEALOGY</span>
            <small>MANAGEMENT</small>
          </div>
        </div>
      </Link>

      <nav className="sidebar-nav">
        <ul>
          {/* Mọi người đều thấy mục này */}
          <li><NavLink to="/dashboard" end><FaHome /><span>TỔNG QUAN</span></NavLink></li>
          
          {/* Chỉ MANAGER hoặc ADMIN mới thấy các mục quản lý này */}
          {(user?.role === 'ADMIN' || user?.role === 'MANAGER') && (
            <>
              <li><NavLink to="/dashboard/cay-gia-pha"><FaSitemap /><span>CÂY GIA PHẢ</span></NavLink></li>
              <li><NavLink to="/dashboard/thanh-vien"><FaUsers /><span>THÀNH VIÊN</span></NavLink></li>
              <li><NavLink to="/dashboard/lich-su-dong-ho"><FaHistory /><span>LỊCH SỬ DÒNG HỌ</span></NavLink></li>
              <li><NavLink to="/dashboard/su-kien"><FaCalendarAlt /><span>SỰ KIỆN</span><span className="notification-badge">3</span></NavLink></li>
            </>
          )}

          {/* Thành viên thường vẫn có thể xem cây gia phả nếu vai trò là MEMBER */}
          {user?.role === 'MEMBER' && (
             <li><NavLink to="/dashboard/cay-gia-pha"><FaSitemap /><span>CÂY GIA PHẢ</span></NavLink></li>
          )}

          {/* Chỉ ADMIN mới thấy mục Quản lý Người dùng */}
          {user?.role === 'ADMIN' && (
            <li>
              <NavLink to="/dashboard/quan-ly-nguoi-dung">
                <FaUserShield />
                <span>QUẢN LÝ NGƯỜI DÙNG</span>
              </NavLink>
            </li>
          )}

          {/* Mọi người đều thấy mục Cài đặt */}
          <li><NavLink to="/dashboard/cai-dat"><FaCog /><span>CÀI ĐẶT</span></NavLink></li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        {/* Nút đăng xuất sẽ gọi hàm logout từ context */}
        <button className="logout-button" onClick={logout}>
          <FaSignOutAlt />
          <span>ĐĂNG XUẤT</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;


