import React, { createContext, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

// 1. Tạo Context
const AuthContext = createContext(null);

// 2. Tạo "Nhà cung cấp" (Provider)
export const AuthProvider = ({ children }) => {
    // 3. THAY ĐỔI QUAN TRỌNG: Khi khởi tạo state, đọc dữ liệu từ localStorage
    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem('user');
            // Nếu có dữ liệu trong localStorage, dùng nó, nếu không thì là null
            return savedUser ? JSON.parse(savedUser) : null;
        } catch (error) {
            // Nếu có lỗi khi parse JSON, trả về null
            console.error("Failed to parse user from localStorage", error);
            return null;
        }
    });
    
    const navigate = useNavigate();

    // Hàm để xử lý đăng nhập
    const login = (userData) => {
        // 4. LƯU VÀO LOCALSTORAGE: Lưu thông tin người dùng vào bộ nhớ dài hạn
        localStorage.setItem('user', JSON.stringify(userData));
        
        setUser(userData);

        // Chuyển hướng dựa trên vai trò
        switch (userData.role) {
            case 'ADMIN':
                navigate('/dashboard/quan-ly-nguoi-dung');
                break;
            case 'MANAGER':
                navigate('/dashboard');
                break;
            case 'MEMBER':
                navigate('/dashboard/cay-gia-pha');
                break;
            default:
                navigate('/login');
        }
    };

    // Hàm để xử lý đăng xuất
    const logout = () => {
        // 5. XÓA KHỎI LOCALSTORAGE: Dọn dẹp bộ nhớ dài hạn
        localStorage.removeItem('user');
        
        setUser(null);
        navigate('/login', { replace: true });
    };

    const value = { user, login, logout };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Hook tùy chỉnh để dễ dàng sử dụng
export const useAuth = () => {
    return useContext(AuthContext);
};

