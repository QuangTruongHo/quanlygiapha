import React, { useState } from 'react';
import { FaChevronDown, FaTimes } from 'react-icons/fa';
import logo from '../assets/logo.png';
import { useData } from '../context/DataContext'; // Import hook useData

// --- COMPONENT MODAL HIỂN THỊ THÔNG TIN CHI TIẾT ---
const PersonDetailModal = ({ person, onClose }) => {
  if (!person) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-form" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose}><FaTimes /></button>
        <div className="modal-header">
           <img src={logo} alt="Logo" className="modal-logo" />
           <div className="modal-title">
             <span>CHI TIẾT THÀNH VIÊN</span>
           </div>
        </div>
        <div className="detail-form">
          <div className="form-left">
            <img src={person.avatar} alt={person.name} className="detail-avatar" />
            <div className="form-group">
              <label>Họ và tên</label>
              <input type="text" value={person.name} readOnly />
            </div>
             <div className="form-group">
              <label>Ngày sinh</label>
              <input type="text" value={person.birthDate} readOnly />
            </div>
          </div>
          <div className="form-right">
             <p className="relations-title">Mối quan hệ</p>
            <div className="form-group">
              <label>Cha</label>
              <input type="text" value={person.relationships?.father || ''} readOnly />
            </div>
            <div className="form-group">
              <label>Mẹ</label>
              <input type="text" value={person.relationships?.mother || ''} readOnly />
            </div>
            <div className="form-group">
              <label>Vợ/Chồng</label>
              <input type="text" value={person.relationships?.spouse || ''} readOnly />
            </div>
            <div className="form-actions">
                <button type="button" className="cancel-btn" onClick={onClose}>ĐÓNG</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- COMPONENT CON ĐỆ QUY ĐỂ VẼ MỘT NODE TRONG CÂY ---
const TreeNode = ({ node, onNodeClick }) => {
    return (
      <div className="tree-node">
        {/* Nhóm chứa một người và vợ/chồng của họ */}
        <div className="person-group">
          <div className="person-card" onClick={() => onNodeClick(node)}>
            <img src={node.avatar} alt={node.name} />
            <p className="person-name">{node.name}</p>
            <p className="person-birthyear">{node.birthDate}</p>
          </div>
          {/* Nếu có vợ/chồng, render họ ra ngay bên cạnh */}
          {node.spouse && (
            <div className="person-card" onClick={() => onNodeClick(node.spouse)}>
              <img src={node.spouse.avatar} alt={node.spouse.name} />
              <p className="person-name">{node.spouse.name}</p>
              <p className="person-birthyear">{node.spouse.birthDate}</p>
            </div>
          )}
        </div>
  
        {/* Nếu có con, vẽ một cấp mới cho các con */}
        {node.children && node.children.length > 0 && (
          <div className="tree-level">
            {node.children.map((childNode) => (
              <TreeNode key={childNode.id} node={childNode} onNodeClick={onNodeClick} />
            ))}
          </div>
        )}
      </div>
    );
};


// --- COMPONENT CHÍNH CỦA TRANG ---
const CayGiaPha = () => {
  const { familyTree } = useData(); 
  const [selectedPerson, setSelectedPerson] = useState(null);

  const handleNodeClick = (personData) => {
    setSelectedPerson(personData);
  };

  const closeModal = () => {
    setSelectedPerson(null);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <label htmlFor="family-select">Chọn dòng họ</label>
        <div className="select-wrapper">
          <select id="family-select">
            <option value="long">Long</option>
            <option value="le">Lê</option>
            <option value="ho">Hồ</option>
          </select>
          <FaChevronDown className="select-arrow" />
        </div>
      </div>

      <div className="tree-container">
        <div className="tree-header">
           <img src={logo} alt="Logo" className="tree-logo" />
           <div className="tree-title">
             <span>GENEALOGY</span>
             <small>MANAGEMENT</small>
           </div>
        </div>
        <TreeNode node={familyTree} onNodeClick={handleNodeClick} />
      </div>
      
      <PersonDetailModal person={selectedPerson} onClose={closeModal} />
    </div>
  );
};

export default CayGiaPha;

