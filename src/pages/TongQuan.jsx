import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaChevronRight, FaTimes, FaCamera, FaExclamationTriangle } from 'react-icons/fa';
import '../components/Dashboard.css';
import logo from '../assets/logo.png';

// --- DỮ LIỆU MẪU ---
const familyData = [
  { id: 1, avatar: 'https://placehold.co/40x40/EFEFEF/333?text=L', name: 'LÊ', head: 'LÊ VĂN A', members: 20, origin: 'Thanh Hóa' },
  { id: 2, avatar: 'https://placehold.co/40x40/EFEFEF/333?text=L', name: 'LONG', head: 'BẢO LONG', members: 30, origin: 'Huế' },
  { id: 3, avatar: 'https://placehold.co/40x40/EFEFEF/333?text=H', name: 'HỒ', head: 'HỒ TRƯỜNG', members: 15, origin: 'Nghệ An' },
  { id: 4, avatar: 'https://placehold.co/40x40/EFEFEF/333?text=N', name: 'NGUYỄN', head: 'NGUYỄN HƯNG', members: 22, origin: 'Bắc Ninh' },
];

// --- MODAL THÊM/SỬA DÒNG HỌ ---
const FamilyModal = ({ isOpen, onClose, mode, familyData }) => {
  // Gọi hook ở trên cùng
  const title = mode === 'add' ? 'THÊM DÒNG HỌ MỚI' : 'SỬA DÒNG HỌ';
  
  // Đặt điều kiện return sớm sau khi gọi hook
  if (!isOpen) return null;

  const handleSubmit = (e) => { e.preventDefault(); onClose(); };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-form" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose}><FaTimes /></button>
        <div className="modal-header"><img src={logo} alt="Logo" className="modal-logo" /><h2 className="modal-form-title">{title}</h2></div>
        <form className="add-family-form" onSubmit={handleSubmit}>
          <div className="form-column">
            <div className="form-avatar-upload"><img src={familyData?.avatar || "https://placehold.co/100x100/EFEFEF/333?text=Avatar"} alt="Avatar" /><button type="button" className="upload-btn"><FaCamera /> Chọn ảnh</button></div>
            <div className="form-group-inline">
              <div className="form-group"><label htmlFor="so-thanh-vien">Số thành viên</label><input type="number" id="so-thanh-vien" defaultValue={familyData?.members} /></div>
              <div className="form-group"><label htmlFor="nguon-goc">Nguồn gốc</label><input type="text" id="nguon-goc" defaultValue={familyData?.origin} /></div>
            </div>
            <div className="form-group"><label htmlFor="ghi-chu">Ghi chú</label><textarea id="ghi-chu" rows="4"></textarea></div>
          </div>
          <div className="form-column">
            <div className="form-group"><label htmlFor="ten-dong-ho">Tên dòng họ</label><input type="text" id="ten-dong-ho" defaultValue={familyData?.name} /></div>
            <div className="form-group"><label htmlFor="truong-dong-ho">Trưởng dòng họ</label><input type="text" id="truong-dong-ho" defaultValue={familyData?.head} /></div>
            <div className="form-actions"><button type="button" className="cancel-btn" onClick={onClose}>HỦY</button><button type="submit" className="save-btn">LƯU</button></div>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- MODAL XÁC NHẬN XÓA ---
const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, familyName }) => {
    if (!isOpen) return null;
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content-form confirm-delete-modal" onClick={(e) => e.stopPropagation()}>
          <div className="confirm-delete-icon"><FaExclamationTriangle /></div>
          <h2 className="confirm-delete-title">Xác nhận xóa</h2>
          <p className="confirm-delete-text">Bạn có chắc chắn muốn xóa dòng họ <strong>{familyName}</strong> không? Toàn bộ dữ liệu liên quan sẽ bị mất.</p>
          <div className="form-actions"><button type="button" className="cancel-btn" onClick={onClose}>HỦY</button><button type="button" className="delete-confirm-btn" onClick={onConfirm}>XÓA</button></div>
        </div>
      </div>
    );
};

// --- COMPONENT CHÍNH CỦA TRANG ---
const TongQuan = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedFamily, setSelectedFamily] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [familyToDelete, setFamilyToDelete] = useState(null);

  const openModal = (mode, family = null) => {
    setModalMode(mode);
    setSelectedFamily(family);
    setIsModalOpen(true);
  };
  const closeModal = () => { setIsModalOpen(false); setSelectedFamily(null); };

  const openDeleteModal = (family) => {
    setFamilyToDelete(family);
    setIsDeleteModalOpen(true);
  };
  const closeDeleteModal = () => { setIsDeleteModalOpen(false); setFamilyToDelete(null); };
  
  const handleDeleteConfirm = () => {
    console.log('Deleting family:', familyToDelete.name);
    closeDeleteModal();
  };

  return (
    <div className="tong-quan">
      <section className="stats-cards">
        <div className="stat-card"><p>TỔNG SỐ THÀNH VIÊN</p><span>120</span></div>
        <div className="stat-card"><p>SỐ THẾ HỆ</p><span>4</span></div>
        <div className="stat-card"><p>SỐ DÒNG HỌ</p><span>10</span></div>
      </section>

      <section className="family-table-container">
        <div className="table-header">
          <span>Dòng họ</span><span>Trưởng dòng họ</span><span>Cây gia phả</span><span>Số thành viên</span><span></span>
        </div>
        <div className="table-body">
          {familyData.map((family) => (
            <div className="table-row" key={family.id}>
              <div className="family-name-cell"><img src={family.avatar} alt="avatar" /><span>{family.name}</span></div>
              <span>{family.head}</span>
              <button className="view-button" onClick={() => navigate('/dashboard/cay-gia-pha')}>Xem</button>
              <div className="members-cell" onClick={() => navigate('/dashboard/thanh-vien')}>{family.members}</div>
              <div className="action-buttons">
                <button className="edit-button" onClick={() => openModal('edit', family)}>Sửa</button>
                <button className="delete-button" onClick={() => openDeleteModal(family)}>Xóa</button>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      <footer className="page-footer">
        <div className="pagination"><button className="active">1</button><button>2</button><button>3</button><button><FaChevronRight /></button></div>
        <button className="add-button" onClick={() => openModal('add')}>Thêm dòng họ mới +</button>
      </footer>

      <FamilyModal isOpen={isModalOpen} onClose={closeModal} mode={modalMode} familyData={selectedFamily} />
      <DeleteConfirmModal isOpen={isDeleteModalOpen} onClose={closeDeleteModal} onConfirm={handleDeleteConfirm} familyName={familyToDelete?.name} />
    </div>
  );
};

export default TongQuan;