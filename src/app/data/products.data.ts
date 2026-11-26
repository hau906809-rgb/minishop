// Dữ liệu tĩnh dạng mảng cho MộcDecor (dùng fallback khi backend không phản hồi).
import { Banner, Blog, Category, Feedback, Product, Video } from '../models/product.model';

export const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const CATEGORIES: Category[] = [
  { id: 1, name: 'Sofa & Ghế', slug: 'sofa-ghe', order: 1, icon: '🛋️' },
  { id: 2, name: 'Bàn ăn & Trà', slug: 'ban-an-tra', order: 2, icon: '🪑' },
  { id: 3, name: 'Giường & Tủ', slug: 'giuong-tu', order: 3, icon: '🛏️' },
  { id: 4, name: 'Đèn & Decor', slug: 'den-decor', order: 4, icon: '💡' },
  { id: 5, name: 'Bàn làm việc', slug: 'ban-lam-viec', order: 5, icon: '🖥️' }
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Sofa Băng Bắc Âu Oslo',
    slug: 'sofa-bang-bac-au-oslo',
    categoryId: 1,
    price: 5490000,
    oldPrice: 6800000,
    hot: true,
    stock: 8,
    sold: 142,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&auto=format&fit=crop',
    description: 'Sofa 3 chỗ bọc vải nỉ linen thoáng khí, khung gỗ sồi tự nhiên chắc chắn, bảo hành 24 tháng.'
  },
  {
    id: 2,
    name: 'Ghế Thư Giãn Bọc Da Cognac',
    slug: 'ghe-thu-gian-boc-da-cognac',
    categoryId: 1,
    price: 2890000,
    oldPrice: 3450000,
    hot: false,
    stock: 14,
    sold: 98,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop',
    description: 'Ghế armchair thiết kế tối giản, đệm mút D40 đàn hồi cao kết hợp chân thép sơn tĩnh điện.'
  },
  {
    id: 3,
    name: 'Bàn Trà Tròn Mặt Đá Cẩm Thạch',
    slug: 'ban-tra-tron-mat-da-cam-thach',
    categoryId: 2,
    price: 2150000,
    oldPrice: 2600000,
    hot: true,
    stock: 12,
    sold: 210,
    image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600&auto=format&fit=crop',
    description: 'Mặt đá ceramic vân mây chống thấm ố, đường kính 80cm phù hợp mọi không gian phòng khách.'
  },
  {
    id: 4,
    name: 'Bộ Bàn Ăn Gỗ Sồi 4 Ghế',
    slug: 'bo-ban-an-go-soi-4-ghe',
    categoryId: 2,
    price: 6900000,
    oldPrice: 8200000,
    hot: false,
    stock: 6,
    sold: 85,
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&auto=format&fit=crop',
    description: 'Gỗ sồi Nga nhập khẩu đã qua xử lý chống mối mọt, phủ sơn lau bảo vệ vân gỗ tự nhiên.'
  },
  {
    id: 5,
    name: 'Giường Ngủ Gỗ Óc Chó Minimalist',
    slug: 'giuong-ngu-go-oc-cho-minimalist',
    categoryId: 3,
    price: 8500000,
    oldPrice: 9900000,
    hot: true,
    stock: 5,
    sold: 120,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&auto=format&fit=crop',
    description: 'Kích thước 1m8x2m rộng rãi, đầu giường vát nghiêng êm ái, lắp đặt miễn phí tại nhà.'
  },
  {
    id: 6,
    name: 'Tủ Đầu Giường 2 Ngăn Kéo',
    slug: 'tu-dau-giuong-2-ngan-keo',
    categoryId: 3,
    price: 1250000,
    oldPrice: 1550000,
    hot: false,
    stock: 18,
    sold: 115,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&auto=format&fit=crop',
    description: 'Tab đầu giường nhỏ gọn, ray trượt giảm chấn êm ái, phù hợp phòng ngủ hiện đại.'
  },
  {
    id: 7,
    name: 'Đèn Sàn Đọc Sách Chụp Vải',
    slug: 'den-san-doc-sach-chup-vai',
    categoryId: 4,
    price: 980000,
    oldPrice: 1200000,
    hot: false,
    stock: 0,
    sold: 90,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop',
    description: 'Ánh sáng vàng ấm 3000K dịu mắt, tạo điểm nhấn ấm cúng cho góc sofa hoặc phòng ngủ.'
  },
  {
    id: 8,
    name: 'Gương Toàn Thân Viền Gỗ Sồi',
    slug: 'guong-toan-than-vien-go-soi',
    categoryId: 4,
    price: 1450000,
    oldPrice: 1850000,
    hot: true,
    stock: 10,
    sold: 175,
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&auto=format&fit=crop',
    description: 'Gương phôi Bỉ soi nét chuẩn, có chân đứng gấp gọn hoặc treo tường linh hoạt.'
  },
  {
    id: 9,
    name: 'Bàn Làm Việc Gỗ Thông 1m2',
    slug: 'ban-lam-viec-go-thong-1m2',
    categoryId: 5,
    price: 1890000,
    oldPrice: 2300000,
    hot: true,
    stock: 9,
    sold: 160,
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&auto=format&fit=crop',
    description: 'Mặt bàn rộng rãi tích hợp lỗ đi dây gọn gàng, khung chân chữ A vững chãi.'
  },
  {
    id: 10,
    name: 'Ghế Công Thái Học Lưới Thoáng Khí',
    slug: 'ghe-cong-thai-hoc-luoi-thoang-khi',
    categoryId: 5,
    price: 2650000,
    oldPrice: 3200000,
    hot: false,
    stock: 11,
    sold: 145,
    image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&auto=format&fit=crop',
    description: 'Tựa lưng ôm sát cột sống, ngả 135 độ, kê tay 3D giúp ngồi làm việc thoải mái cả ngày.'
  },
  {
    id: 11,
    name: 'Kệ Sách 5 Tầng Khung Sắt',
    slug: 'ke-sach-5-tang-khung-sat',
    categoryId: 5,
    price: 1350000,
    oldPrice: 1700000,
    hot: true,
    stock: 15,
    sold: 130,
    image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&auto=format&fit=crop',
    description: 'Thiết kế mở tối ưu không gian trưng bày sách, cây xanh và đồ decor.'
  },
  {
    id: 12,
    name: 'Bộ 3 Tranh Canvas Trừu Tượng',
    slug: 'bo-3-tranh-canvas-truu-tuong',
    categoryId: 4,
    price: 590000,
    oldPrice: 750000,
    hot: false,
    stock: 20,
    sold: 88,
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&auto=format&fit=crop',
    description: 'Tranh in mực UV sắc nét trên vải canvas cao cấp, khung composite vân gỗ sang trọng.'
  }
];

export const FEEDBACKS: Feedback[] = [
  {
    id: 1,
    name: 'Nguyễn Thị Mai',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop',
    stars: '⭐⭐⭐⭐⭐',
    comment: 'Sofa Oslo ngồi cực kỳ êm, màu be phối với phòng khách chung cư nhìn sang hẳn lên. Đội ngũ giao lắp rất nhiệt tình!',
    date: '18/11/2026'
  },
  {
    id: 2,
    name: 'Trần Hoàng Nam',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop',
    stars: '⭐⭐⭐⭐⭐',
    comment: 'Bộ bàn ăn gỗ sồi vân rất đẹp, không có mùi sơn khó chịu. Đặt hàng hôm trước hôm sau đã lắp xong xuôi.',
    date: '15/11/2026'
  },
  {
    id: 3,
    name: 'Lê Thu Thảo',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&auto=format&fit=crop',
    stars: '⭐⭐⭐⭐⭐',
    comment: 'Mua đèn sàn với gương toàn thân bên MộcDecor, đóng gói xốp cực kỳ cẩn thận, sản phẩm đúng hình 100%.',
    date: '11/11/2026'
  },
  {
    id: 4,
    name: 'Đặng Quốc Anh',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop',
    stars: '⭐⭐⭐⭐⭐',
    comment: 'Combo bàn làm việc + ghế công thái học rất chắc chắn, ngồi code cả ngày không bị đau lưng. Sẽ ủng hộ tiếp!',
    date: '07/11/2026'
  }
];

export const BANNERS: Banner[] = [
  {
    id: 1,
    title: 'Không gian sống tinh tế',
    slug: 'khong-gian-song-tinh-te',
    subtitle: 'Miễn phí vận chuyển & lắp đặt nội thành',
    link: '/khuyen-mai',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Bộ sưu tập Sofa Bắc Âu',
    slug: 'bo-suu-tap-sofa-bac-au',
    subtitle: 'Chất liệu gỗ sồi & vải linen cao cấp',
    link: '/category/sofa-ghe',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Góc làm việc tại gia',
    slug: 'goc-lam-viec-tai-gia',
    subtitle: 'Giảm đến 20% bàn ghế công thái học',
    link: '/category/ban-lam-viec',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=900&auto=format&fit=crop'
  }
];

export const BLOGS: Blog[] = [
  {
    id: 1,
    title: '5 mẹo bố trí phòng khách nhỏ trông rộng gấp đôi',
    slug: '5-meo-bo-tri-phong-khach-nho',
    summary: 'Cách chọn sofa chân cao, gương phản chiếu ánh sáng và tone màu trung tính cho căn hộ.',
    content: 'Ưu tiên nội thất đa năng, hạn chế vách ngăn cứng và tận dụng ánh sáng tự nhiên giúp phòng khách thoáng đãng hơn.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Cách bảo quản đồ gỗ tự nhiên luôn bền đẹp',
    slug: 'cach-bao-quan-do-go-tu-nhien',
    summary: 'Giữ màu vân gỗ sồi, óc chó không bị cong vênh hay ẩm mốc theo thời gian.',
    content: 'Tránh ánh nắng gắt trực tiếp, lau bằng khăn ẩm vắt khô và đánh bóng định kỳ 6 tháng/lần bằng dầu dưỡng gỗ.',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Xu hướng nội thất Japandi lên ngôi năm 2026',
    slug: 'xu-huong-noi-that-japandi-2026',
    summary: 'Sự giao thoa giữa tối giản Nhật Bản và ấm áp Bắc Âu cho ngôi nhà hiện đại.',
    content: 'Japandi tập trung vào đường nét tinh gọn, chất liệu gỗ mộc, gốm sứ và ánh sáng vàng dịu nhẹ.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&auto=format&fit=crop'
  }
];

export const VIDEOS: Video[] = [
  { id: 1, title: 'Tour căn hộ mẫu 65m² thiết kế phong cách Bắc Âu', youtubeId: 'ysz5S6PUM-U' },
  { id: 2, title: 'Quy trình gia công gỗ sồi và hoàn thiện sofa tại xưởng MộcDecor', youtubeId: 'aqz-KE-bpKQ' },
  { id: 3, title: 'Gợi ý phối đèn decor & tranh treo tường phòng khách', youtubeId: 'jNQXAC9IVRw' }
];
