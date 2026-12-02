import { GalleryPhoto, LoveChapter3D } from '../types';

export const weddingData = {
  monogram: 'T & A',
  hashtag: '#MinhTamVanAnh2026',

  couple: {
    groom: {
      name: 'Nguyễn Minh Tâm',
      shortName: 'Minh Tâm',
      avatar: '/photos/groom-avatar.jpg',
    },
    bride: {
      name: 'Vũ Thị Vân Anh',
      shortName: 'Vân Anh',
      avatar: '/photos/bride-avatar.jpg',
    },
  },

  brideParents: {
    father: 'Vũ Ngọc Phương',
    mother: 'Nguyễn Thị Lành',
    familyTitle: 'Gia Đình Nhà Gái',
    ceremonyTitle: 'Tiệc Cưới',
  },

  groomParents: {
    father: 'Nguyễn Minh Trung',
    mother: 'Trần Thị Tiến',
    familyTitle: 'Gia Đình Nhà Trai',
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
    venueName: 'TƯ GIA',
    address: 'Thôn 16, Hòa Ninh, Lâm Đồng',
    googleMapsUrl: 'https://maps.app.goo.gl/Txrkp4hYZqY3XnYj8?g_st=iz',
  },

  schedule: [
    {
      dayLabel: 'Ngày 16 · 12 · 2026',
      dayOfWeek: 'Thứ Tư',
      isMainDay: false,
      events: [
        {
          time: '17:00',
          title: 'Tiệc Trà',
          subtitle: 'Gặp gỡ thân mật & hàn huyên',
          icon: 'tea' as const,
        },
        {
          time: '18:00',
          title: 'Âm Nhạc',
          subtitle: 'Giai điệu acoustic ấm cúng',
          icon: 'music' as const,
        },
      ],
    },
    {
      dayLabel: 'Ngày 17 · 12 · 2026',
      dayOfWeek: 'Thứ Năm · Ngày Chung Đôi',
      isMainDay: true,
      events: [
        {
          time: '09:00',
          title: 'Lễ Gia Tiên',
          subtitle: 'Nghi thức gia tiên trang trọng',
          icon: 'rings' as const,
        },
        {
          time: '11:00',
          title: 'Tiệc Chính',
          subtitle: 'Khai tiệc mừng ngày hạnh phúc',
          icon: 'feast' as const,
        },
      ],
    },
  ],

  loveChapters: [
    {
      tag: 'Chapter I',
      title: 'Ánh Nhìn Đầu Tiên',
      subtitle: 'Gặp Gỡ & Rung Động',
      description: 'Mọi câu chuyện đẹp đều bắt đầu từ một khoảnh khắc tình cờ, khi hai tâm hồn tìm thấy sự đồng điệu.',
      image: '/photos/VHH_5910.jpg',
    },
    {
      tag: 'Chapter II',
      title: 'Những Ngày Bình Yên',
      subtitle: 'Đồng Hành & Sẻ Chia',
      description: 'Cùng nhau đi qua những buổi chiều lộng gió, những nụ cười giản dị và sự ấm áp mỗi khi ở cạnh bên.',
      image: '/photos/VHH_6308.jpg',
    },
    {
      tag: 'Chapter III',
      title: 'Vũ Điệu Tình Yêu',
      subtitle: 'Tin Tưởng & Thấu Hiểu',
      description: 'Chỉ cần nắm chặt tay nhau, mọi chặng đường phía trước đều trở nên nhẹ nhàng và rực rỡ hơn bao giờ hết.',
      image: '/photos/VHH_6482.jpg',
    },
    {
      tag: 'Chapter IV',
      title: 'Lời Hứa Trăm Năm',
      subtitle: 'Xây Đắp Tổ Ấm Nhỏ',
      description: 'Từ hôm nay, mọi ước mơ đều có tên của hai người — cùng vun vén một mái ấm trọn vẹn yêu thương.',
      image: '/photos/VHH_6702.jpg',
    },
    {
      tag: '17 · 12 · 2026',
      title: 'Chính Thức Chung Đôi',
      subtitle: 'Vợ & Chồng — Chương Mới',
      description: 'Khoảnh khắc thiêng liêng nhất khi hai trái tim cùng nói lời đồng ý trước sự chứng kiến của gia đình và bạn bè.',
      image: '/photos/VHH_6165.jpg',
    },
  ] as LoveChapter3D[],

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
