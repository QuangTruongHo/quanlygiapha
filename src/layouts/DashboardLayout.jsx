import React from 'react';
import { Outlet } from 'react-router-dom';

// ĐÂY LÀ PHẦN SỬA LỖI QUAN TRỌNG:
// Chúng ta dùng import mặc định (không có dấu ngoặc nhọn {})
// vì bạn đã dùng "export default" trong các file con.
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import '../components/Dashboard.css';

const DashboardLayout = () => {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Header />
        <main className="page-content">
          {/* Nội dung của các trang con sẽ được hiển thị ở đây */}
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
