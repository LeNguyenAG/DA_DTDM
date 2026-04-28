export function getRoomTypeFolder(loaiPhong) {
  const value = String(loaiPhong || "")
    .toLowerCase()
    .trim();

  if (value.includes("vip")) {
    return "vip";
  }

  return "thuong";
}

export function getRoomPreviewImage(phong) {
  const folder = getRoomTypeFolder(phong.loai_phong);
  return `/image/phong/${folder}/${folder}-1.jpg`;
}

export function getRoomGallery(phong) {
  const folder = getRoomTypeFolder(phong.loai_phong);

  return [
    `/image/phong/${folder}/${folder}-1.jpg`,
    `/image/phong/${folder}/${folder}-2.jpg`,
    `/image/phong/${folder}/${folder}-3.jpg`,
    `/image/phong/${folder}/${folder}-4.jpg`,
  ];
}
