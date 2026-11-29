import { GalleryPhoto, Milestone3D } from '../types';

export const weddingData = {
  monogram: 'T & A',
  hashtag: '#MinhTamVanAnh2026',

  couple: {
    groom: {
      name: 'Minh Tâm',
      shortName: 'Minh Tâm',
      avatar: '/photos/VHH_6248.jpg',
    },
    bride: {
      name: 'Vân Anh',
      shortName: 'Vân Anh',
      avatar: '/photos/VHH_5756.jpg',
    },
  },

  event: {
    title: 'Lễ Thành Hôn & Tiệc Cưới',
    time: '11:00',
    dayOfWeek: 'Thứ Năm',
    date: '17',
    month: '12',
    year: '2026',
    lunarDate: '(Tức ngày 09 tháng 11 năm Bính Ngọ)',
    fullDateStr: '11:00, Thứ Năm · 17 Tháng 12, 2026',
    timestamp: '2026-12-17T11:00:00+07:00',
    venueName: 'TRUNG TÂM TIỆC CƯỚI',
    address: 'Cập nhật địa chỉ địa điểm tổ chức tại src/data/weddingInfo.ts',
    googleMapsUrl: 'https://maps.google.com',
  },

  timeline: [
    { time: '10:30', title: 'ĐÓN KHÁCH', icon: 'bouquet' as const },
    { time: '11:15', title: 'LỄ THÀNH HÔN', icon: 'rings' as const },
    { time: '11:45', title: 'KHAI TIỆC', icon: 'cutlery' as const },
    { time: '13:00', title: 'ÂM NHẠC', icon: 'disco' as const },
  ],

  milestones10Years: [
    {
      year: '2016',
      title: 'Khởi Đầu Thanh Xuân',
      subtitle: 'Năm đầu tiên bên nhau',
      description: 'Những ngày đầu ngây ngô của tuổi trẻ, từ ánh nhìn đầu tiên đến những buổi hẹn hò giản dị.',
      image: '/photos/VHH_5910.jpg',
    },
    {
      year: '2019',
      title: 'Cùng Nhau Trưởng Thành',
      subtitle: 'Chia sẻ mọi vui buồn',
      description: 'Đồng hành qua những cột mốc học tập, công việc và trở thành điểm tựa vững chắc của nhau.',
      image: '/photos/VHH_6308.jpg',
    },
    {
      year: '2022',
      title: 'Vượt Qua Thử Thách',
      subtitle: 'Kiên định & thấu hiểu',
      description: 'Cùng nhau đi qua những thăng trầm, để nhận ra chỉ cần nắm tay nhau thì mọi chặng đường đều bình yên.',
      image: '/photos/VHH_6482.jpg',
    },
    {
      year: '2024',
      title: 'Lời Hứa Trăm Năm',
      subtitle: 'Chuẩn bị cho mái ấm nhỏ',
      description: 'Ươm mầm ước mơ về một tổ ấm chung, nơi mọi câu chuyện đều có hai người cùng viết tiếp.',
      image: '/photos/VHH_6702.jpg',
    },
    {
      year: '2026',
      title: 'Vợ & Chồng',
      subtitle: '17 · 12 · 2026 — Chương Mới',
      description: '10 Years Love Story chính thức bước sang chương hạnh phúc mới — hành trình trăm năm bên nhau.',
      image: '/photos/VHH_6165.jpg',
    },
  ] as Milestone3D[],

  dressCode: {
    title: 'Dresscode',
    palette: [
      { name: 'Crimson', hex: '#7B111E', border: false },
      { name: 'Blush', hex: '#F5B7B7', border: false },
      { name: 'Ivory', hex: '#FAF6F2', border: true },
      { name: 'Taupe', hex: '#A98A6C', border: false },
    ],
  },

  gallery: [
    {
      src: '/photos/VHH_6186_60x90.jpg',
      title: 'Save The Date — 17.12.2026',
      caption: 'Khoảnh khắc trao nhẫn mở đầu cho hành trình mới',
      concept: 'studio',
      tag: 'Cover Edition',
    },
    {
      src: '/photos/VHH_6526.jpg',
      title: 'Hơi Thở Gần Kề',
      caption: 'Ánh nhìn dịu dàng sau lớp voan trắng tinh khôi',
      concept: 'draped',
      tag: 'Silk & Lace',
    },
    {
      src: '/photos/VHH_6165.jpg',
      title: 'Lời Hứa Trên Tay',
      caption: 'Làn voan bay nhẹ cùng nụ cười rạng rỡ ngày chung đôi',
      concept: 'studio',
      tag: 'Studio Silver',
    },
    {
      src: '/photos/VHH_6482.jpg',
      title: 'Vũ Điệu Dưới Màn Lụa',
      caption: 'Nắm tay nhau khiêu vũ giữa sắc hoa cỏ lau ấm áp',
      concept: 'draped',
      tag: 'Ivory Draped',
    },
    {
      src: '/photos/VHH_6308.jpg',
      title: 'Bên Nhau Bình Yên',
      caption: 'Cái khoác tay thật chặt cho chặng đường phía trước',
      concept: 'studio',
      tag: 'Editorial',
    },
    {
      src: '/photos/VHH_6702.jpg',
      title: 'Sánh Bước Về Nhà',
      caption: 'Nụ cười hạnh phúc khi cùng nhau bước về một mái ấm',
      concept: 'draped',
      tag: 'Ivory Draped',
    },
    {
      src: '/photos/VHH_5910.jpg',
      title: 'Chung Một Nhịp Đập',
      caption: 'Sự đồng điệu trong từng ánh mắt và cái nắm tay',
      concept: 'studio',
      tag: 'Studio Silver',
    },
    {
      src: '/photos/VHH_5756.jpg',
      title: 'Nàng Thơ Của Anh',
      caption: 'Vẻ đẹp thanh thuần trong chiếc váy cưới ren bồng bềnh',
      concept: 'studio',
      tag: 'Bride Portrait',
    },
    {
      src: '/photos/VHH_6248.jpg',
      title: 'Chàng Trai Của Em',
      caption: 'Phong thái lịch lãm và điềm tĩnh trong ngày trọng đại',
      concept: 'studio',
      tag: 'Groom Portrait',
    },
    {
      src: '/photos/VHH_5800.jpg',
      title: 'Sắc Trắng Tinh Khôi',
      caption: 'Đóa hoa lan trắng hòa quyện cùng nét thanh lịch cổ điển',
      concept: 'studio',
      tag: 'Timeless',
    },
    {
      src: '/photos/VHH_5857.jpg',
      title: 'Nụ Cười Rạng Ngời',
      caption: 'Mỗi bức ảnh là một trang ký ức không thể nào quên',
      concept: 'studio',
      tag: 'Memories',
    },
    {
      src: '/photos/VHH_5904.jpg',
      title: 'Trọn Đời Gắn Kết',
      caption: 'Từ hôm nay, hai ta chính thức viết chung một câu chuyện',
      concept: 'studio',
      tag: 'Forever',
    },
  ] as GalleryPhoto[],
};
