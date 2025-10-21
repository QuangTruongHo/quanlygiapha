// --- Dịch vụ Giả lập Backend để Xác thực Người dùng ---

// Cơ sở dữ liệu người dùng giả lập
const users = [
    { 
        id: 1, 
        username: 'admin', 
        password: '123', // Trong thực tế, mật khẩu phải được mã hóa
        name: 'Admin Cao Cấp', 
        role: 'ADMIN', 
        avatar: 'https://placehold.co/40x40/e63946/ffffff?text=A' 
    },
    { 
        id: 2, 
        username: 'manager', 
        password: '123', 
        name: 'Trường Long', 
        role: 'MANAGER', 
        dongHo: 'Long', 
        avatar: 'https://placehold.co/40x40/457b9d/ffffff?text=M' 
    },
    { 
        id: 3, 
        username: 'member', 
        password: '123', 
        name: 'Nguyễn Văn B', 
        role: 'MEMBER', 
        dongHo: 'Nguyễn', 
        avatar: 'https://placehold.co/40x40/6c757d/ffffff?text=U' 
    },
];

// Hàm giả lập việc gọi API đăng nhập
export const loginWithCredentials = (username, password) => {
    return new Promise((resolve, reject) => {
        // Tìm người dùng trong "cơ sở dữ liệu"
        const foundUser = users.find(user => user.username === username);

        // Giả lập độ trễ mạng
        setTimeout(() => {
            if (foundUser && foundUser.password === password) {
                // Nếu tìm thấy và mật khẩu đúng, trả về thông tin người dùng (không bao gồm mật khẩu)
                const { password, ...userToReturn } = foundUser;
                console.log('Đăng nhập thành công cho:', userToReturn);
                resolve(userToReturn);
            } else {
                // Nếu không tìm thấy hoặc sai mật khẩu, trả về lỗi
                console.error('Sai tên đăng nhập hoặc mật khẩu.');
                reject('Sai tên đăng nhập hoặc mật khẩu.');
            }
        }, 1000); // Giả lập 1 giây chờ
    });
};
