import React, { useState, useEffect, useRef } from 'react';
import { FaBell, FaTimes, FaCalendarAlt, FaBirthdayCake } from 'react-icons/fa';
import './Dashboard.css';
import avatar from '../assets/avatar.png';

// --- DỮ LIỆU MẪU CHO THÔNG BÁO ---
const initialNotifications = [
    { 
        id: 1, 
        type: 'event',
        icon: <FaCalendarAlt />,
        title: 'Sự kiện sắp diễn ra', 
        summary: 'Lễ giỗ lần thứ 10 của Cụ ông sẽ diễn ra vào tuần tới.',
        details: 'Kính mời con cháu trong dòng họ về tham dự lễ giỗ lần thứ 10 của Cụ ông Văn A vào ngày 15/11/2025 tại nhà thờ tổ. Đây là dịp để con cháu tưởng nhớ về cội nguồn.',
        timestamp: '2 giờ trước',
        read: false 
    },
    { 
        id: 2, 
        type: 'birthday',
        icon: <FaBirthdayCake />,
        title: 'Chúc mừng sinh nhật!', 
        summary: 'Hôm nay là sinh nhật lần thứ 37 của anh Bảo Long.',
        details: 'Chúc mừng sinh nhật anh Bảo Long! Chúc anh tuổi mới luôn mạnh khỏe, hạnh phúc và thành công. Gia đình và bạn bè sẽ tổ chức một bữa tiệc ấm cúng vào tối nay.',
        timestamp: '8 giờ trước',
        read: false 
    },
    { 
        id: 3, 
        type: 'event',
        icon: <FaCalendarAlt />,
        title: 'Sự kiện đã qua', 
        summary: 'Buổi họp mặt dòng họ đã diễn ra thành công tốt đẹp.',
        details: 'Buổi họp mặt thường niên của dòng họ đã diễn ra thành công vào cuối tuần trước với sự tham gia của đông đủ con cháu. Xin chân thành cảm ơn sự góp mặt của mọi người.',
        timestamp: '2 ngày trước',
        read: true 
    },
];

// --- COMPONENT MODAL XEM CHI TIẾT THÔNG BÁO ---
const NotificationDetailModal = ({ notification, onClose }) => {
    if (!notification) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content-form notification-detail-modal" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-button" onClick={onClose}><FaTimes /></button>
                <div className="notification-detail-header">
                    <div className="notification-detail-icon">{notification.icon}</div>
                    <h2 className="notification-detail-title">{notification.title}</h2>
                </div>
                <p className="notification-detail-content">{notification.details}</p>
                <div className="form-actions">
                    <button type="button" className="cancel-btn" onClick={onClose}>ĐÓNG</button>
                </div>
            </div>
        </div>
    );
};

// --- COMPONENT POPOVER DANH SÁCH THÔNG BÁO ---
const NotificationPopover = ({ notifications, onNotifClick, onViewAllClick, onClose }) => {
    return (
        <div className="notification-popover">
            <div className="notif-header">
                <h3>Thông Báo</h3>
                <button className="close-popover-btn" onClick={onClose}><FaTimes /></button>
            </div>
            <div className="notif-list">
                {notifications.map(notif => (
                    <div 
                        key={notif.id} 
                        className={`notif-item ${!notif.read ? 'unread' : ''}`}
                        onClick={() => onNotifClick(notif.id)}
                    >
                        <div className="notif-icon">{notif.icon}</div>
                        <div className="notif-content">
                            <p className="notif-title">{notif.title}</p>
                            <p className="notif-summary">{notif.summary}</p>
                            <span className="notif-timestamp">{notif.timestamp}</span>
                        </div>
                    </div>
                ))}
            </div>
            <div className="notif-footer">
                {/* SỬA LỖI: Thay thế thẻ <a> bằng thẻ <button> */}
                <button type="button" onClick={onViewAllClick}>Xem tất cả</button>
            </div>
        </div>
    );
};


// --- COMPONENT HEADER CHÍNH ---
const Header = () => {
    const [notifications, setNotifications] = useState(initialNotifications);
    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const [selectedNotif, setSelectedNotif] = useState(null);
    const notifRef = useRef(null);

    const unreadCount = notifications.filter(n => !n.read).length;
    
    // Đóng popover khi click ra ngoài
    useEffect(() => {
        function handleClickOutside(event) {
            if (notifRef.current && !notifRef.current.contains(event.target)) {
                setIsNotifOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [notifRef]);


    const handleNotifClick = (notifId) => {
        // Đánh dấu đã đọc
        setNotifications(
            notifications.map(n => n.id === notifId ? { ...n, read: true } : n)
        );
        // Hiển thị chi tiết
        setSelectedNotif(notifications.find(n => n.id === notifId));
        setIsNotifOpen(false); // Đóng popover
    };

    const handleViewAll = (e) => {
        e.preventDefault();
        console.log("Navigating to all notifications page...");
        setIsNotifOpen(false);
    };

    return (
        <>
            <header className="header">
                <div className="user-info" ref={notifRef}>
                    <span>Chào, Trường</span>
                    <img src={avatar} alt="User Avatar" className="user-avatar" />
                    <div className="notification-icon" onClick={() => setIsNotifOpen(!isNotifOpen)}>
                        <FaBell />
                        {unreadCount > 0 && <span className="notification-badge header-badge">{unreadCount}</span>}
                    </div>
                    
                    {isNotifOpen && (
                        <NotificationPopover 
                            notifications={notifications}
                            onNotifClick={handleNotifClick}
                            onViewAllClick={handleViewAll}
                            onClose={() => setIsNotifOpen(false)}
                        />
                    )}
                </div>
            </header>
            
            <NotificationDetailModal 
                notification={selectedNotif} 
                onClose={() => setSelectedNotif(null)} 
            />
        </>
    );
};

export default Header;

