/* config.template.js - FILE TEMPLATE
   App Electron sẽ replace 
*/
const WEDDING_CONFIG = {
  groomName: "Quán Hoa",
  brideName: "Phương Đông",

  weddingDate: "2026-01-26 11:00",
  location: "Xóm Quang, Cốc Thượng, Quảng Bị, Hà Nội",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/XzFrYtaHsQWKMKb5A",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5228.3415759205545!2d105.73499247638591!3d20.86042869353687!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31344d0064486cf7%3A0x56e14b29c0217526!2sX%C3%B3m%20Quang!5e1!3m2!1svi!2s!4v1768457440982!5m2!1svi!2s",

  heroImage: "assets/hero.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/1Vwipjg8sLc",

  gallery: [
    { src: "assets/g1.jpg" },
    { src: "assets/g2.jpg" },
    { src: "assets/g3.jpg" },
    { src: "assets/g4.jpg" },
    { src: "assets/g5.jpg" },
    { src: "assets/g6.jpg" },
    { src: "assets/g7.jpg" },
    { src: "assets/g8.jpg" },
    { src: "assets/g9.jpg" },
    { src: "assets/g10.jpg" }
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Quán Hoa",
      parents: "Bố: Châu Quang Vũ<br>Mẹ: Tôn Thục Bình",
      address: "CT4B, Xa La, Hà Đông, Hà Nội"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Phương Đông",
      parents: "Bố: Bạch Văn Thu<br>Mẹ: Phan Thị Sơn",
      address: "Xóm Quang, Cốc Thượng, Quảng Bị, Hà Nội."
    }
  },

  qr: [
    {
      src: "assets/QR01.jpg",
      title: "BACH THI DONG",
      info: "Xin chân thành cảm ơn",
    },
  ]
};
