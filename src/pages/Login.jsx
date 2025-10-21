import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { loginWithCredentials } from '../services/authService'; // 1. Import dịch vụ xác thực
import { FaRegEye, FaRegEyeSlash } from 'react-icons/fa';
import './Login.css';
import loginImage from '../assets/temple.jpg';
import logo from '../assets/logo.png';

const Login = () => {
  // 2. State để quản lý input, lỗi, và trạng thái loading
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordShown, setPasswordShown] = useState(false);
  
  const { login } = useAuth();

  // 3. Hàm xử lý đăng nhập đã được cập nhật
  const handleLogin = async (event) => {
    event.preventDefault();
    setError(''); // Xóa lỗi cũ khi người dùng thử lại
    setLoading(true); // Bắt đầu trạng thái loading

    try {
      // Gọi dịch vụ xác thực với username và password từ form
      const userData = await loginWithCredentials(username, password);
      // Nếu thành công, gọi hàm login từ context để lưu thông tin và chuyển hướng
      login(userData);
    } catch (err) {
      // Nếu thất bại, hiển thị thông báo lỗi cho người dùng
      setError(err);
    } finally {
      setLoading(false); // Dừng trạng thái loading dù thành công hay thất bại
    }
  };

  const togglePasswordVisibility = () => setPasswordShown(!passwordShown);

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-image-section">
          <img src={loginImage} alt="Ancient Temple" />
        </div>
        <div className="login-form-section">
          <div className="form-wrapper">
            <div className="logo-container">
              <img src={logo} alt="Genealogy Management Logo" className="logo-image" />
              <span className="logo-text">GENEALOGY</span>
              <span className="logo-text-small">MANAGEMENT</span>
            </div>
            <h1 className="welcome-text">XIN CHÀO</h1>
            <form onSubmit={handleLogin}>
              {/* Hiển thị thông báo lỗi nếu có */}
              {error && <p className="error-message">{error}</p>}

              <div className="input-group">
                {/* 4. Kết nối ô input với state */}
                <input
                  type="text"
                  id="username"
                  name="username"
                  placeholder="Tên đăng nhập (admin, manager, member)"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
              <div className="input-group">
                <input
                  type={passwordShown ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Mật khẩu (123)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <span onClick={togglePasswordVisibility} className="password-toggle-icon">
                  {passwordShown ? <FaRegEyeSlash /> : <FaRegEye />}
                </span>
              </div>
              <div className="options-group">
                <label className="remember-me"><input type="checkbox" name="remember" /> Ghi nhớ tôi</label>
                <button type="button" className="forgot-password">Quên mật khẩu!</button>
              </div>
              <button type="submit" className="login-button" disabled={loading}>
                {loading ? 'ĐANG ĐĂNG NHẬP...' : 'ĐĂNG NHẬP'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
