import React, { useState, useEffect } from 'react';
import { FaSearch, FaChevronDown, FaPlus, FaTimes, FaCamera, FaUserShield } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.png';
import './QuanLyNguoiDung.css';

// --- DỮ LIỆU MẪU BAN ĐẦU ---
const initialUsers = [
  { id: 1, avatar: 'https://placehold.co/40x40/e63946/ffffff?text=A', name: 'Admin Cao Cấp', email: 'admin@email.com', role: 'ADMIN', dongHo: null },
  { id: 2, avatar: 'https://placehold.co/40x40/457b9d/ffffff?text=M', name: 'Trường Long', email: 'truonglong@email.com', role: 'MANAGER', dongHo: 'Long' },
  { id: 3, avatar: 'https://placehold.co/40x40/6c757d/ffffff?text=U', name: 'Nguyễn Văn B', email: 'vanb@email.com', role: 'MEMBER', dongHo: 'Nguyễn' },
  { id: 4, avatar: 'https://placehold.co/40x40/6c757d/ffffff?text=U', name: 'Lê Thị C', email: 'thic@email.com', role: 'MEMBER', dongHo: 'Lê' },
];

// --- COMPONENT MODAL ĐÃ HOÀN THIỆN ---
const UserModal = ({ isOpen, onClose, mode, userData, onAddUser, onEditUser }) => {
  const title = mode === 'add' ? 'THÊM NGƯỜI DÙNG MỚI' : 'CHỈNH SỬA NGƯỜI DÙNG';
  
  // State cho các trường input (controlled components)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('MEMBER');
  const [dongHo, setDongHo] = useState('');

  // useEffect để điền dữ liệu vào form khi sửa hoặc reset khi thêm mới
  useEffect(() => {
    if (isOpen) {
      if (mode === 'edit' && userData) {
        setName(userData.name);
        setEmail(userData.email);
        setSelectedRole(userData.role);
        setDongHo(userData.dongHo || '');
        setPassword(''); // Luôn xóa trắng mật khẩu khi sửa
      } else { // Chế độ 'add'
        setName('');
        setEmail('');
        setPassword('');
        setSelectedRole('MEMBER');
        setDongHo('');
      }
    }
  }, [isOpen, mode, userData]);

  if (!isOpen) return null;

  const handleSubmit = (e) => { 
    e.preventDefault();
    const formData = {
      id: mode === 'add' ? Date.now() : userData.id,
      name,
      email,
      role: selectedRole,
      dongHo: selectedRole === 'MANAGER' ? dongHo : null,
      avatar: userData?.avatar || `https://placehold.co/40x40/6c757d/ffffff?text=${name.charAt(0).toUpperCase()}`
    };

    if (mode === 'add') {
      onAddUser(formData);
    } else {
      onEditUser(formData);
    }
    onClose(); 
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-form user-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose}><FaTimes /></button>
        <div className="modal-header">
          <img src={logo} alt="Logo" className="modal-logo" />
          <h2 className="modal-form-title">{title}</h2>
        </div>
        <form className="add-family-form" onSubmit={handleSubmit}>
          {/* Cột trái */}
          <div className="form-column">
            <div className="form-avatar-upload">
              <img src={userData?.avatar || "https://placehold.co/100x100/EFEFEF/333?text=Ảnh"} alt="Avatar" />
              <button type="button" className="upload-btn"><FaCamera /> Chọn ảnh</button>
            </div>
            <div className="form-group">
              <label htmlFor="ho-ten">Họ và tên</label>
              <input type="text" id="ho-ten" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
          </div>
          {/* Cột phải */}
          <div className="form-column">
            <div className="form-group">
              <label htmlFor="password">{mode === 'add' ? 'Mật khẩu' : 'Mật khẩu mới (để trống nếu không đổi)'}</label>
              <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <div className="form-group select-input-wrapper">
              <label htmlFor="role">Vai trò (Phân quyền)</label>
              <select id="role" value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
                <option value="MEMBER">Thành viên (Member)</option>
                <option value="MANAGER">Trưởng dòng họ (Manager)</option>
                <option value="ADMIN">Quản trị viên (Admin)</option>
              </select>
              <FaChevronDown className="select-icon"/>
            </div>
            {selectedRole === 'MANAGER' && (
              <div className="form-group select-input-wrapper">
                <label htmlFor="dong-ho">Phụ trách Dòng họ</label>
                <select id="dong-ho" value={dongHo} onChange={(e) => setDongHo(e.target.value)} required>
                  <option value="">-- Chọn dòng họ --</option>
                  <option value="Long">Long</option>
                  <option value="Lê">Lê</option>
                  <option value="Nguyễn">Nguyễn</option>
                  <option value="Hồ">Hồ</option>
                </select>
                <FaChevronDown className="select-icon"/>
              </div>
            )}
            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={onClose}>HỦY</button>
              <button type="submit" className="save-btn">LƯU</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- COMPONENT CHÍNH CỦA TRANG ---
const QuanLyNguoiDung = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState(initialUsers);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedUser, setSelectedUser] = useState(null);

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="page-container">
        <h1 className="page-main-title">Truy cập bị từ chối</h1>
        <p>Bạn không có quyền xem trang này.</p>
      </div>
    );
  }

  const openModal = (mode, userData = null) => {
    setModalMode(mode);
    setSelectedUser(userData);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };
  
  const handleAddUser = (newUser) => { setUsers(currentUsers => [newUser, ...currentUsers]); };
  const handleEditUser = (updatedUser) => { setUsers(currentUsers => currentUsers.map(u => (u.id === updatedUser.id ? updatedUser : u))); };
  
  const getRoleClass = (role) => {
    switch (role) {
      case 'ADMIN': return 'admin';
      case 'MANAGER': return 'manager';
      default: return 'member';
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-main-title">QUẢN LÝ NGƯỜI DÙNG</h1>
      <div className="page-controls">
        <div className="search-bar"><FaSearch className="search-icon" /><input type="text" placeholder="Tìm người dùng..." /></div>
        <button className="add-button" onClick={() => openModal('add')}><FaPlus /> Thêm người dùng</button>
      </div>

      <div className="family-table-container">
        <div className="table-header user-table-header">
          <span>Người dùng</span><span>Email</span><span>Vai trò</span><span>Dòng họ QL</span><span></span>
        </div>
        <div className="table-body">
          {users.map((u) => (
            <div className="table-row user-table-row" key={u.id}>
              <div className="family-name-cell"><img src={u.avatar} alt={u.name} /><span>{u.name}</span></div>
              <span>{u.email}</span>
              <div><span className={`role-tag ${getRoleClass(u.role)}`}>{u.role}</span></div>
              <span>{u.dongHo || '—'}</span>
              <div className="action-buttons">
                <button className="edit-button" onClick={() => openModal('edit', u)}>Sửa</button>
                <button className="delete-button">Khóa</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <UserModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        mode={modalMode} 
        userData={selectedUser}
        onAddUser={handleAddUser}
        onEditUser={handleEditUser}
      />
    </div>
  );
};

export default QuanLyNguoiDung;