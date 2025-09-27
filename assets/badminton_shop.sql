-- Tạo cơ sở dữ liệu
CREATE DATABASE IF NOT EXISTS badminton_shop;
USE badminton_shop;

-- Tạo bảng accounts
CREATE TABLE accounts (
    id INT AUTO_INCREMENT PRIMARY KEY, -- Khóa chính tự tăng
    fullname VARCHAR(255) NOT NULL,    -- Tên đầy đủ
    phone VARCHAR(15) NOT NULL,        -- Số điện thoại
    password VARCHAR(255) NOT NULL,    -- Mật khẩu
    address TEXT,                      -- Địa chỉ
    email VARCHAR(255),                -- Email
    cart JSON DEFAULT '[]',            -- Giỏ hàng (JSON)
    join_date DATETIME NOT NULL,       -- Ngày tham gia
    status TINYINT(1) DEFAULT 1,       -- Trạng thái (1: hoạt động, 0: không hoạt động)
    userType TINYINT(1) DEFAULT 0      -- Loại người dùng (0: người dùng, 1: admin)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT INTO accounts (fullname, phone, password, address, email, cart, join_date, status, userType)
VALUES (
    'Trương Nhật Anh',                -- fullname
    '0123456789',                     -- phone
    '123456',                         -- password (nên mã hóa trước khi lưu vào CSDL)
    '',                               -- address
    '',                               -- email
    '[]',                             -- cart (giỏ hàng rỗng)
    '2024-12-07T02:34:15.794Z',       -- join_date
    1,                                -- status (1: hoạt động)
    1                                 -- userType (1: admin)
);

-- Tạo bảng products
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,   -- Khóa chính tự tăng
    status TINYINT(1) DEFAULT 1,         -- Trạng thái (1: có sẵn, 0: ngừng kinh doanh)
    title VARCHAR(255) NOT NULL,         -- Tên sản phẩm
    img VARCHAR(255) NOT NULL,           -- Đường dẫn hình ảnh
    category VARCHAR(255) NOT NULL,      -- Danh mục sản phẩm
    price DECIMAL(10) NOT NULL,       -- Giá sản phẩm (2 chữ số thập phân)
    `desc` TEXT NOT NULL                 -- Mô tả sản phẩm (đặt tên là desc để đồng bộ)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
INSERT INTO products (id, status, title, img, category, price, `desc`) VALUES
(1, 1, 'Vợt cầu lông Yonex Nanoflare 800 Pro', './assets/img/products/sp1.png', 'Vợt cầu lông', 4000000, 'Yonex Nanoflare 800 Pro là một cây vợt đa năng, phù hợp với những người chơi ưa thích lối đánh tấn công nhanh, linh hoạt. Khả năng phản tạt nhanh, phòng thủ chắc chắn và khả năng kiểm soát cầu tốt giúp người chơi dễ dàng chuyển đổi giữa các pha tấn công và phòng thủ, tạo ra nhiều bất ngờ cho đối thủ.'),
(2, 1, 'Bao vợt cầu lông Yonex 239BT011U Trắng', './assets/img/products/sp2.png', 'Phụ kiện khác', 650000, 'Yonex 239BT011U Trắng có form hình chữ nhật cơ bản, với 4 ngăn chứa đa năng có diện tích chứa đồ lớn, với 2 ngăn lớn và 2 ngăn khóa nhỏ phía trước và sau có thể dễ dàng sắp xếp đồ vật gọn gàng, giúp bạn di chuyển dễ dàng hơn và bảo vệ dụng cụ của bạn ở điều kiện tốt nhất.'),
(3, 1, 'Áo Cầu Lông Yonex A559 Nam - Trắng', './assets/img/products/sp3.png', 'Áo cầu lông', 130000, ''),
(4, 1, 'Vợt cầu lông Li Ning Axforce Thunder 10 (4U) White AYPU105-4', './assets/img/products/sp4.png', 'Vợt cầu lông', 932000, 'Vợt cầu lông đen Thunder Axforce 10 được thừa hưởng thiết kế nổi trội với vật liệu cấu tạo từ Super Carbon siêu cao của đàn anh Aaxforce 20 - Axforce 50 thuộc phân khúc tầm trung có điểm cân bằng ở mức 295 +-3mm, thiết kế cho lối chơi công thủ toàn diện, hơi thiên công giúp người chơi có những cú đập có thêm độ cắm và uy lực. Đũa vợt cứng ở mức trung bình, không quá khó để người chơi có thể làm quen và kiểm soát.'),
(5, 1, 'Giày cầu lông Lining AYZU019-4 chính hãng', './assets/img/products/sp5.png', 'Giày cầu lông', 2160000, 'Giày cầu lông chuyên nghiệp Li-Ning AYZU019-4 nhẹ, độ nảy cao của Li Ning sử dụng cách kết hợp màu vàng tinh tế. Phần trên được làm bằng chất liệu da mềm mại mang lại cảm giác thoải mái cho bàn chân. Với tay nghề tỉ mỉ tạo nên những đường nét Logo Li Ning trên thân giày làm nổi bật nét quyến rũ của thương hiệu. Thiết kế chống va chạm của hộp đựng ngón chân giúp giảm trầy xước hoặc va chạm ở ngón chân và bảo vệ từng bước đi.'),
(6, 1, 'Băng Đầu Chặn Mồ Hôi Li-Ning AQAR026-5', './assets/img/products/sp6.png', 'Phụ kiện', 68000, 'Băng đầu chặn mồ hôi cầu lông AQAR026-1 sản phẩm chuyên dụng thấm hồ hôi dùng trong hoạt động thể thao, là phụ kiện được sử dụng thường xuyên với người chơi bóng đá, bóng rổ, chạy bộ, đạp xe, leo núi, gym đặc biệt là bộ môn cầu lông.'),
(7, 1, '[NEW] Vợt Cầu Lông Li-Ning Axforce 70 (5U) AYPT277-5', './assets/img/products/sp7.png', 'Vợt cầu lông', 2955000, 'Vợt Cầu Lông Lining Axforce 70 Xám siêu phẩm được tích hợp nhiều công nghệ hiện đại "BOX WING FRAME" khung vợt được thiết kế với dạng hộp giúp cấu trúc khung ổn định cải thiện được tối đa độ chính xác cho các pha các đánh cầu trên sân đấu.'),
(8, 1, 'Giày Cầu Lông Yonex SHBSF1EX Trắng Chính Hãng', './assets/img/products/sp8.png', 'Giày cầu lông', 1650000, 'Giày cầu lông Yonex shbsf1ex là mẫu sản phẩm mới ra mắt đầu năm 2024 nhà Yonex với thiết kế thời trang và hiện đại, với gam màu đen hoặc trắng chủ đạo. Điểm nhấn của mẫu giày này là phần đế được làm từ chất liệu cao su tổng hợp có độ bền và đàn hồi tốt.'),
(9, 1, 'Quần Cầu Lông Nam AAPU133-1V', './assets/img/products/sp9.png', 'Quần cầu lông', 360000, 'Quần short nam Li-Ning AAPU133-1V dành cho thi đấu cầu lông được làm bằng chất liệu vải tổng hợp cao cấp, sử dụng phối màu đơn giản và thời thượng, hỗ trợ tối ưu các hoạt động thể thao. Quần có kiểu dáng trẻ trung, dễ kết hợp với các trang phục, phụ kiện khác.'),
(10, 1, 'Giày cầu lông Taro TR024-2 chính hãng', './assets/img/products/sp10.png', 'Giày cầu lông', 499000, 'Giày cầu lông Taro TR024-2 có chất liệu da bóng mép ngoài giúp tăng độ bền khi cọ sát. Mép trong và mũi trên của giày bằng chất liệu da đã qua xử chế làm giảm độ mài mòn khi tiếp xúc sàn trong quá trình di chuyển sai bước. Cổ giày ôm khít tạo cảm giác an toàn khi di chuyển. Đế giày có đệm khí tạo độ êm trong quá trình bật nảy, di chuyển. Phần mũi giày có thêm các lỗ thoáng khi giúp thông thoáng hơn.'),
(11, 1, 'Cước Cầu Lông N0.1 AXJJ018-2 Li-Ning', './assets/img/products/sp11.png', 'Phụ kiện', 137000, 'CỐT LÕI: Dây đa sợi nylon chịu nhiệt, cường độ cao ,ĐƯỜNG KÍNH: 0,65mm, Độ bền: 7/10, CÔNG SUẤT PHẢN ỨNG: 10/10, KIỂM SOÁT: 8/10, ÂM THANH HITTING: 9/10, SỐC HẤP DẪN: 7/10'),
(12, 1, 'Bao vợt cầu lông Yonex BAG2401W', './assets/img/products/sp12.png', 'Phụ kiện', 2650000, 'Bao vợt cầu lông Yonex BAG2401W là dòng sản phẩm cao cấp đến từ thương hiệu nổi tiếng Yonex, được nhập khẩu chính hãng từ Nhật Bản. Với thiết kế sang trọng, chất liệu bền bỉ và khả năng bảo vệ tuyệt vời, bao vợt này giúp người chơi cầu lông bảo vệ dụng cụ tối ưu, đồng thời dễ dàng di chuyển trong mọi hoàn cảnh.'),
(13, 1, 'Áo Cầu Lông Li-Ning Nữ AAYU128-1V', './assets/img/products/sp13.png', 'Áo cầu lông', 355000, 'Áo Cầu Lông Li-Ning Nam AAYU128-1 Áo được may từ chất liệu cao cấp, mềm mịn, khô thoáng, hỗ trợ tối đa cho các hoạt động thể dục, thể thao. Sản phẩm thiết kế thể thao, trẻ trung mang lại sự khỏe khoắn, năng động cho phái đẹp.Họa tiết và slogan được thiết kế tinh tế và thiết thực.Phom rộng, mặc rất thoải mái và mát mẻ. Thiết kế họa tiết rõ ràng, thể hiện cảm giác đơn giản và cao cấp.'),
(14, 1, 'Váy Thể Thao Li-Ning ASKU120-1V', './assets/img/products/sp14.png', 'Quần cầu lông', 490000, 'Váy cầu lông Li-Ning ASKU120-1 sử dụng cách phối màu đơn giản, vừa đơn giản lại vừa thời trang.Kiểu dáng váy cổ điển, thời trang và đa năng, phom dáng chỉnh chu, vừa thanh lịch vừa linh hoạt, vừa thời trang vừa thể thao. Sử dụng chất liệu polyester thoáng mát, thoáng khí, không dễ biến dạng, tăng sự thoải mái khi vận động.');

CREATE TABLE orders (
    id VARCHAR(10) PRIMARY KEY,
    khachhang VARCHAR(15),
    hinhthucgiao VARCHAR(50),
    diachinhan TEXT,
    ghichu TEXT,
    tenguoinhan VARCHAR(50),
    sdtnhan VARCHAR(15),
    ngaygiaohang DATETIME,
    thoigiandat DATETIME,
    thoigiangiao DATETIME,
    tongtien DECIMAL(10, 2),
    trangthai INT
);
CREATE TABLE orderDetails (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,         -- Tên sản phẩm
    img VARCHAR(255) NOT NULL,           -- Đường dẫn hình ảnh
    category VARCHAR(255) NOT NULL,      -- Danh mục sản phẩm
	madon VARCHAR(50),                        -- Mã đơn hàng
    price DECIMAL(10) NOT NULL,       -- Giá sản phẩm (2 chữ số thập phân)
    note TEXT,
    soluong INT,
    status INT,
    `desc` TEXT NOT NULL      -- Mô tả sản phẩm (đặt tên là desc để đồng bộ)
);
