import React, { useState, useEffect } from 'react';
import { FaSearch, FaChevronDown, FaPlus, FaTimes, FaCamera, FaCalendarAlt, FaExclamationTriangle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import logo from '../assets/logo.png';
import './ThanhVien.css';

// --- Dữ liệu mẫu (chỉ dùng để hiển thị ban đầu trên bảng) ---
const initialMemberData = [
  { id: 1, avatar: 'https://placehold.co/40x40/003049/ffffff?text=DL', name: 'ĐẶNG LONG', gender: 'Nam', generation: 1, relationship: 'Phụ mẫu', birthDate: '01/01/1950', notes: 'Ghi chú mẫu cho Đặng Long' },
  { id: 2, avatar: 'https://placehold.co/40x40/d62828/ffffff?text=ML', name: 'MỸ LONG', gender: 'Nữ', generation: 1, relationship: 'Phụ mẫu', birthDate: '15/05/1955', notes: '' },
  { id: 3, avatar: 'https://placehold.co/40x40/f77f00/ffffff?text=TL', name: 'TRƯỜNG LONG', gender: 'Nam', generation: 2, relationship: 'Anh em', birthDate: '20/11/1978', notes: '' },
  { id: 4, avatar: 'https://placehold.co/40x40/fcbf49/333?text=HL', name: 'HÙNG LONG', gender: 'Nam', generation: 3, relationship: 'Con cái', birthDate: '10/10/2000', notes: '' },
  { id: 5, avatar: 'https://placehold.co/40x40/eae2b7/333?text=BL', name: 'BẢO LONG', gender: 'Nam', generation: 2, relationship: 'Anh em', birthDate: '05/03/1982', notes: '' },
  { id: 6, avatar: 'https://placehold.co/40x40/a2d2ff/333?text=AL', name: 'AN LONG', gender: 'Nữ', generation: 3, relationship: 'Con cái', birthDate: '22/07/2001', notes: 'Du học sinh tại Mỹ.' },
];

// --- COMPONENT MODAL ĐỂ THÊM/SỬA THÀNH VIÊN ---
const MemberModal = ({ isOpen, onClose, mode, memberData }) => {
  const { addMember, addSpouse, allMembers } = useData();
  const [relationshipType, setRelationshipType] = useState('child'); // 'child' hoặc 'spouse'
  const [parentId, setParentId] = useState('');
  const [partnerId, setPartnerId] = useState('');
  const title = mode === 'add' ? 'THÊM THÀNH VIÊN' : 'CHỈNH SỬA THÀNH VIÊN';

  useEffect(() => {
    // Reset state mỗi khi modal mở ở chế độ 'add'
    if (isOpen && mode === 'add') {
      setParentId('');
      setPartnerId('');
      setRelationshipType('child');
    }
  }, [isOpen, mode]);

  // Đặt điều kiện return sớm sau khi gọi hook
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === 'add') {
      const newMember = {
        id: Date.now(),
        name: e.target['ho-ten'].value,
        birthDate: e.target['ngay-sinh'].value,
        avatar: `https://placehold.co/80x80/6c757d/ffffff?text=${e.target['ho-ten'].value.charAt(0)}`,
      };

      if (relationshipType === 'child' && parentId) {
        // Gọi hàm thêm con từ context
        addMember({ ...newMember, children: [] }, parseInt(parentId));
      } else if (relationshipType === 'spouse' && partnerId) {
        // Gọi hàm thêm vợ/chồng từ context
        addSpouse(newMember, parseInt(partnerId));
      }
    }
    onClose(); // Đóng modal sau khi xử lý xong
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-form member-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose}><FaTimes /></button>
        <div className="modal-header">
          <img src={logo} alt="Logo" className="modal-logo" />
          <h2 className="modal-form-title">{title}</h2>
        </div>
        <form className="add-family-form" onSubmit={handleSubmit}>
          {/* Cột trái */}
          <div className="form-column">
            <div className="form-avatar-upload"><img src={memberData?.avatar || "https://placehold.co/100x100/EFEFEF/333?text=Ảnh"} alt="Avatar" /><button type="button" className="upload-btn"><FaCamera /> Chọn ảnh</button></div>
            <div className="form-group"><label htmlFor="ghi-chu">Ghi chú</label><textarea id="ghi-chu" rows="6" defaultValue={memberData?.notes}></textarea></div>
          </div>
          {/* Cột phải */}
          <div className="form-column">
            <div className="form-group"><label htmlFor="ho-ten">Họ và tên</label><input type="text" id="ho-ten" defaultValue={memberData?.name} required /></div>
            <div className="form-group-row">
              <div className="form-group date-input-wrapper"><label htmlFor="ngay-sinh">Ngày sinh</label><input type="text" id="ngay-sinh" placeholder="dd/mm/yyyy" defaultValue={memberData?.birthDate} /><FaCalendarAlt className="date-icon"/></div>
              <div className="form-group select-input-wrapper"><label htmlFor="doi">Đời</label><select id="doi" defaultValue={memberData?.generation}><option value="1">1</option><option value="2">2</option><option value="3">3</option></select><FaChevronDown className="select-icon"/></div>
            </div>
            
            {/* Chỉ hiển thị các lựa chọn quan hệ khi ở chế độ 'add' */}
            {mode === 'add' && (
              <>
                <div className="form-group select-input-wrapper">
                  <label htmlFor="relationship-type">Loại quan hệ</label>
                  <select id="relationship-type" value={relationshipType} onChange={(e) => setRelationshipType(e.target.value)}>
                    <option value="child">Là Con</option>
                    <option value="spouse">Là Vợ/Chồng</option>
                  </select>
                  <FaChevronDown className="select-icon"/>
                </div>

                {/* Hiển thị dropdown chọn cha/mẹ */}
                {relationshipType === 'child' && (
                  <div className="form-group select-input-wrapper">
                    <label htmlFor="parent">Của</label>
                    <select id="parent" value={parentId} onChange={(e) => setParentId(e.target.value)} required>
                      <option value="" disabled>-- Chọn cha hoặc mẹ --</option>
                      {allMembers.map(member => (<option key={member.id} value={member.id}>{member.name}</option>))}
                    </select>
                    <FaChevronDown className="select-icon"/>
                  </div>
                )}

                {/* Hiển thị dropdown chọn vợ/chồng */}
                {relationshipType === 'spouse' && (
                  <div className="form-group select-input-wrapper">
                    <label htmlFor="partner">Của</label>
                    <select id="partner" value={partnerId} onChange={(e) => setPartnerId(e.target.value)} required>
                      <option value="" disabled>-- Chọn vợ/chồng --</option>
                      {/* Lọc ra những người chưa có vợ/chồng để chọn */}
                      {allMembers.filter(m => !m.spouse).map(member => (<option key={member.id} value={member.id}>{member.name}</option>))}
                    </select>
                    <FaChevronDown className="select-icon"/>
                  </div>
                )}
              </>
            )}

            <p className="relations-title">Mối quan hệ</p>
            <div className="form-group"><label>Cha</label><input type="text" readOnly/></div>
            <div className="form-group"><label>Mẹ</label><input type="text" readOnly/></div>
            <div className="form-group"><label>Vợ/Chồng</label><input type="text" readOnly/></div>
            <div className="form-group"><label>Con</label><textarea rows="2" readOnly></textarea></div>
            <div className="form-actions"><button type="button" className="cancel-btn" onClick={onClose}>HỦY</button><button type="submit" className="save-btn">{mode === 'add' ? 'THÊM' : 'LƯU'}</button></div>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- MODAL XÁC NHẬN XÓA ---
const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, memberName }) => {
    if (!isOpen) return null;
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content-form confirm-delete-modal" onClick={(e) => e.stopPropagation()}>
          <div className="confirm-delete-icon"><FaExclamationTriangle /></div>
          <h2 className="confirm-delete-title">Xác nhận xóa</h2>
          <p className="confirm-delete-text">Bạn có chắc chắn muốn xóa thành viên <strong>{memberName}</strong> không? Hành động này không thể hoàn tác.</p>
          <div className="form-actions"><button type="button" className="cancel-btn" onClick={onClose}>HỦY</button><button type="button" className="delete-confirm-btn" onClick={onConfirm}>XÓA</button></div>
        </div>
      </div>
    );
};

// --- COMPONENT CHÍNH CỦA TRANG ---
const ThanhVien = () => {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedMember, setSelectedMember] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState(null);

  const openModal = (mode, member = null) => {
    setModalMode(mode);
    setSelectedMember(member);
    setIsModalOpen(true);
  };
  const closeModal = () => { setIsModalOpen(false); setSelectedMember(null); };

  const openDeleteModal = (member) => {
    setMemberToDelete(member);
    setIsDeleteModalOpen(true);
  };
  const closeDeleteModal = () => { setIsDeleteModalOpen(false); setMemberToDelete(null); };
  
  const handleDeleteConfirm = () => {
    console.log('Đã xác nhận xóa thành viên:', memberToDelete.name);
    // Logic để xóa thành viên khỏi danh sách sẽ được thêm vào đây
    closeDeleteModal();
  };

  return (
    <div className="page-container">
      <h1 className="page-main-title">DANH SÁCH THÀNH VIÊN</h1>
      <div className="page-controls">
        <div className="search-bar"><FaSearch className="search-icon" /><input type="text" placeholder="Tìm thành viên" /></div>
        <div className="filter-controls">
          <div className="select-wrapper">
            <select><option value="long">Long</option><option value="le">Lê</option></select>
            <FaChevronDown className="select-arrow" />
          </div>
          {(user?.role === 'ADMIN' || user?.role === 'MANAGER') && (
            <button className="add-button" onClick={() => openModal('add')}><FaPlus /> Thêm thành viên</button>
          )}
        </div>
      </div>

      <div className="family-table-container">
        <div className="table-header member-table-header">
          <span>Ảnh</span><span>Họ và tên</span><span>Giới tính</span><span>Đời</span><span>Mối quan hệ</span><span></span>
        </div>
        <div className="table-body">
          {initialMemberData.map((member) => (
            <div className="table-row member-table-row" key={member.id}>
              <div className="family-name-cell"><img src={member.avatar} alt={member.name} /></div>
              <span>{member.name}</span><span>{member.gender}</span><span>{member.generation}</span><span>{member.relationship}</span>
              <div className="action-buttons">
                {(user?.role === 'ADMIN' || user?.role === 'MANAGER') && (
                  <>
                    <button className="edit-button" onClick={() => openModal('edit', member)}>Sửa</button>
                    <button className="delete-button" onClick={() => openDeleteModal(member)}>Xóa</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <footer className="page-footer"><div className="pagination"><button className="active">1</button><button>2</button><button>3</button></div></footer>
      
      <MemberModal isOpen={isModalOpen} onClose={closeModal} mode={modalMode} memberData={selectedMember} />
      <DeleteConfirmModal isOpen={isDeleteModalOpen} onClose={closeDeleteModal} onConfirm={handleDeleteConfirm} memberName={memberToDelete?.name} />
    </div>
  );
};

export default ThanhVien;
