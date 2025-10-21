// src/routes/AppRoutes.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DongHoListPage from '../pages/DongHoListPage/DongHoListPage';
import DongHoDetailPage from '../pages/DongHoDetailPage/DongHoDetailPage';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Khi người dùng vào trang chủ "/", sẽ hiển thị trang DongHoListPage */}
      <Route path="/" element={<DongHoListPage />} />

      {/* Khi người dùng vào "/dong-ho/1", ":id" sẽ là "1" */}
      <Route path="/dong-ho/:id" element={<DongHoDetailPage />} />
    </Routes>
  );
};

export default AppRoutes;