export function getRoomGalleryImages(room) {
  const loaiPhong = String(room?.loai_phong || "").toLowerCase();

  if (loaiPhong.includes("vip")) {
    return [
      "/image/phong/vip/vip-1.jpg",
      "/image/phong/vip/vip-2.jpg",
      "/image/phong/vip/vip-3.jpg",
      "/image/phong/vip/vip-4.jpg",
    ];
  }

  return [
    "/image/phong/thuong/thuong-1.jpg",
    "/image/phong/thuong/thuong-2.jpg",
    "/image/phong/thuong/thuong-3.jpg",
    "/image/phong/thuong/thuong-4.jpg",
  ];
}
