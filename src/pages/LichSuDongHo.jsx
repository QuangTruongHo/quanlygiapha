import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import logo from '../assets/logo.png';
import './LichSuDongHo.css';

// --- COMPONENT CON CHO MỘT MỤC LỊCH SỬ (ACCORDION) ---
const HistoryAccordion = ({ title, content, isActive, onToggle }) => {
  return (
    // Thêm class 'active' khi mục này được chọn
    <div className={`history-item ${isActive ? 'active' : ''}`}>
      <div className="history-header" onClick={onToggle}>
        <span>{title}</span>
        <FaChevronDown className="accordion-icon" />
      </div>
      {/* Nội dung chỉ hiển thị khi mục được active */}
      <div className="history-content">
        <p>{content}</p>
      </div>
    </div>
  );
};

// --- COMPONENT CHÍNH CỦA TRANG ---
const LichSuDongHo = () => {
  // State để theo dõi xem mục nào đang được mở. `null` nghĩa là không có mục nào mở.
  const [activeIndex, setActiveIndex] = useState(null);

  // Dữ liệu lịch sử với nội dung tóm tắt ngẫu nhiên
  const historyPeriods = [
    {
      title: 'TỪ NĂM 1980-1990',
      content: 'Giai đoạn tái thiết sau chiến tranh, nhiều thành viên trong dòng họ bắt đầu cuộc sống mới. Cụ ông trưởng tộc đã quyết định di dời từ quê nhà Quảng Trị ra Huế để tìm kiếm cơ hội. Đây là thời kỳ khó khăn nhưng cũng là nền móng cho sự phát triển sau này, đánh dấu bằng việc xây dựng lại nhà thờ tổ vào năm 1988.'
    },
    {
      title: 'TỪ NĂM 1990-2000',
      content: 'Thời kỳ Đổi Mới mở ra nhiều cơ hội kinh tế. Các thế hệ con cháu đầu tiên bắt đầu theo đuổi con đường học vấn đại học, một số người mạnh dạn khởi nghiệp kinh doanh nhỏ. Dòng họ đã tổ chức thành công buổi họp mặt gia tộc lần thứ 5 vào năm 1995, quy tụ hơn 100 con cháu từ khắp mọi miền đất nước.'
    },
    {
      title: 'TỪ NĂM 2000-2010',
      content: 'Dòng họ chứng kiến sự thành đạt của thế hệ thứ ba với nhiều người trở thành kỹ sư, bác sĩ, giáo viên. Quỹ khuyến học của dòng họ được thành lập vào năm 2005, nhằm vinh danh và hỗ trợ con cháu có thành tích học tập xuất sắc. Đây cũng là giai đoạn các thành viên đầu tiên đi du học và làm việc ở nước ngoài.'
    },
    {
      title: 'TỪ NĂM 2010-NAY',
      content: 'Kỷ nguyên số bùng nổ, giúp kết nối các thành viên trong dòng họ ở khắp nơi trên thế giới. Trang web và nhóm mạng xã hội của gia tộc được thành lập. Năm 2020, dòng họ đã hoàn thành việc tu sửa và mở rộng nhà thờ tổ, đồng thời xuất bản cuốn gia phả phiên bản mới, ghi chép lại đầy đủ các thế hệ con cháu.'
    },
  ];

  // Hàm xử lý việc mở/đóng một mục
  const handleToggle = (index) => {
    // Nếu mục đang được click đã mở, thì đóng nó lại. Ngược lại, mở nó ra.
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="page-container history-page">
      <div className="page-header">
        <label htmlFor="family-select">Chọn dòng họ</label>
        <div className="select-wrapper">
          <select id="family-select">
            <option value="long">Long</option>
            <option value="le">Lê</option>
          </select>
          <FaChevronDown className="select-arrow" />
        </div>
      </div>

      <div className="history-main-content">
        <div className="history-title-section">
          <img src={logo} alt="Logo" className="history-logo" />
          <h1 className="history-title">LỊCH SỬ</h1>
        </div>

        <div className="history-list">
          {historyPeriods.map((period, index) => (
            <HistoryAccordion
              key={index}
              title={period.title}
              content={period.content}
              isActive={activeIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LichSuDongHo;