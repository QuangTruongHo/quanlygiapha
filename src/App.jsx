import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Import tất cả các trang và layout
import Login from './pages/Login';
import DashboardLayout from './layouts/DashboardLayout';
import TongQuan from './pages/TongQuan';
import CayGiaPha from './pages/CayGiaPha';
import ThanhVien from './pages/ThanhVien';
import LichSuDongHo from './pages/LichSuDongHo';
import SuKien from './pages/SuKien';
import CaiDat from './pages/CaiDat';
import QuanLyNguoiDung from './pages/QuanLyNguoiDung';

function App() {
  return (
    <Routes>
      {/* Khi vào trang gốc, tự động chuyển sang /login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Trang đăng nhập */}
      <Route path="/login" element={<Login />} />

      {/* Khu vực quản lý (dashboard) */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        {/* Trang mặc định của dashboard là TongQuan */}
        <Route index element={<TongQuan />} />
        
        {/* Các trang con khác của dashboard */}
        <Route path="cay-gia-pha" element={<CayGiaPha />} />
        <Route path="thanh-vien" element={<ThanhVien />} />
        <Route path="lich-su-dong-ho" element={<LichSuDongHo />} /> 
        <Route path="su-kien" element={<SuKien />} /> 
        <Route path="cai-dat" element={<CaiDat />} />
        <Route path="quan-ly-nguoi-dung" element={<QuanLyNguoiDung />} />
        
      </Route>

      {/* Nếu vào trang không tồn tại, quay về login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;





