import React, { useState } from 'react';
import { FaChevronDown, FaPlus, FaStar, FaTimes, FaMapMarkerAlt, FaClock, FaCalendarAlt, FaCamera } from 'react-icons/fa';
import './SuKien.css';
import logo from '../assets/logo.png';

// Dữ liệu mẫu
const initialEventsData = [
  { 
    id: 1, type: 'Sinh nhật', date: '10/10/2025', description: 'Sinh nhật lần thứ 37 của Bảo Long...', isNew: true, isPast: false, read: false,
    details: { title: 'Chúc mừng sinh nhật anh Bảo Long!', time: '18:00 - 22:00', location: 'Nhà hàng Tự Do, 05 Nguyễn Huệ, TP. Huế', fullDescription: 'Gia đình và bạn bè thân hữu sẽ cùng nhau tổ chức một bữa tiệc ấm cúng để mừng sinh nhật lần thứ 37 của anh Bảo Long.' }
  },
  { 
    id: 2, type: 'Lễ giỗ', date: '15/11/2025', description: 'Lễ giỗ lần thứ 10 của Cụ ông...', isNew: true, isPast: false, read: false,
    details: { title: 'Lễ giỗ lần thứ 10 của Cụ ông Văn A', time: '09:00 - 12:00', location: 'Nhà thờ tổ, Thôn Hạ, Huyện Quảng Điền', fullDescription: 'Kính mời con cháu trong dòng họ về tham dự lễ giỗ lần thứ 10 của Cụ ông.' }
  },
  { id: 3, type: 'Sinh nhật', date: '01/01/2024', description: 'Sinh nhật lần thứ 80 của Cụ bà...', isNew: false, isPast: true, read: true, details: {} },
];

// Modal chi tiết sự kiện
const EventDetailModal = ({ event, onClose }) => {
  if (!event) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-form event-detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose}><FaTimes /></button>
        <div className="event-detail-header"><span className="event-tag">{event.type}</span><h2 className="event-detail-title">{event.details.title}</h2></div>
        <div className="event-detail-body">
          <div className="event-info-item"><FaClock /> <span>{event.date} lúc {event.details.time}</span></div>
          <div className="event-info-item"><FaMapMarkerAlt /> <span>{event.details.location}</span></div>
          <p className="event-full-description">{event.details.fullDescription}</p>
        </div>
        <div className="form-actions"><button type="button" className="cancel-btn" onClick={onClose}>ĐÓNG</button></div>
      </div>
    </div>
  );
};

// --- MODAL THÊM SỰ KIỆN (ĐÃ SỬA LỖI) ---
const AddEventModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleSubmit = (e) => { e.preventDefault(); onClose(); };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-form add-event-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-button" onClick={onClose}><FaTimes /></button>
        <div className="modal-header">
          <img src={logo} alt="Logo" className="modal-logo" />
          <h2 className="modal-form-title">THÊM SỰ KIỆN MỚI</h2>
        </div>
        {/* Sửa lại cấu trúc form thành 2 cột */}
        <form className="add-family-form" onSubmit={handleSubmit}>
          {/* Cột trái: Tải ảnh */}
          <div className="form-column">
            <div className="form-avatar-upload">
              <img src="https://placehold.co/150x150/e9ecef/adb5bd?text=Ảnh sự kiện" alt="Event" />
              <button type="button" className="upload-btn">
                <FaCamera /> Chọn ảnh
              </button>
            </div>
          </div>
          {/* Cột phải: Thông tin sự kiện */}
          <div className="form-column">
            <div className="form-group select-input-wrapper">
              <label htmlFor="event-type">Loại sự kiện</label>
              <select id="event-type"><option>Sinh nhật</option><option>Lễ giỗ</option><option>Họp mặt</option><option>Khác</option></select>
              <FaChevronDown className="select-icon"/>
            </div>
            <div className="form-group"><label htmlFor="event-title">Tiêu đề</label><input type="text" id="event-title" required /></div>
            <div className="form-group-row">
              <div className="form-group date-input-wrapper">
                <label htmlFor="event-date">Ngày diễn ra</label>
                <input type="text" id="event-date" placeholder="dd/mm/yyyy" required /><FaCalendarAlt className="date-icon"/>
              </div>
              <div className="form-group"><label htmlFor="event-time">Thời gian</label><input type="text" id="event-time" placeholder="VD: 18:00" /></div>
            </div>
            <div className="form-group"><label htmlFor="event-location">Địa điểm</label><input type="text" id="event-location" /></div>
            <div className="form-group"><label htmlFor="event-description">Mô tả</label><textarea id="event-description" rows="3"></textarea></div>
            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={onClose}>HỦY</button>
              <button type="submit" className="save-btn">THÊM</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

// Component chính của trang
const SuKien = () => {
  const [events, setEvents] = useState(initialEventsData);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleEventClick = (eventId) => {
    setEvents(events.map(event => event.id === eventId ? { ...event, read: true, isNew: false } : event));
    setSelectedEvent(events.find(e => e.id === eventId));
  };

  const closeDetailModal = () => setSelectedEvent(null);
  const openAddModal = () => setIsAddModalOpen(true);
  const closeAddModal = () => setIsAddModalOpen(false);

  return (
    <div className="page-container events-page">
      <div className="page-header">
        <h1 className="page-main-title">SỰ KIỆN</h1>
        <div className="select-wrapper">
          <label htmlFor="family-select">Chọn dòng họ</label>
          <select id="family-select"><option value="long">Long</option><option value="le">Lê</option></select>
          <FaChevronDown className="select-arrow" />
        </div>
      </div>
      <div className="events-grid">
        {events.map((event) => (
          <div className={`event-card ${event.isPast ? 'past-event' : ''} ${event.read ? 'read' : ''}`} key={event.id} onClick={() => handleEventClick(event.id)}>
            {event.isNew && (<div className="new-badge"><FaStar className="star-icon" /><span className="new-text">Mới</span></div>)}
            <div className="event-image-placeholder"></div>
            <div className="event-content">
              <div className="event-tag-date"><span className="event-tag">{event.type}</span><span className="event-date">{event.date}</span></div>
              <p className="event-description">{event.description}</p>
            </div>
          </div>
        ))}
        <div className="add-event-card" onClick={openAddModal}><FaPlus /><span>Thêm sự kiện mới</span></div>
      </div>
      <EventDetailModal event={selectedEvent} onClose={closeDetailModal} />
      <AddEventModal isOpen={isAddModalOpen} onClose={closeAddModal} />
    </div>
  );
};

export default SuKien;





