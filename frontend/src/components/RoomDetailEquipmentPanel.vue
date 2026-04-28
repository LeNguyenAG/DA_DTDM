<template>
  <section class="equipment-section">
    <div class="section-head">
      <div>
        <span class="section-chip">
          <i class="bi bi-box-seam-fill me-2"></i>
          Trang bị trong phòng
        </span>

        <h3>Vật dụng có sẵn khi nhận phòng</h3>
        <p>
          Những chi tiết nhỏ nhưng rất cần thiết cho sinh hoạt hằng ngày của
          sinh viên.
        </p>
      </div>

      <div class="head-note">
        <i class="bi bi-stars me-2"></i>
        Gọn gàng · Thực tế · Dễ kiểm tra
      </div>
    </div>

    <div class="equipment-grid">
      <article
        v-for="item in equipments"
        :key="item.title"
        class="equipment-card"
        :class="item.theme"
      >
        <div class="equipment-icon">
          <i :class="item.icon"></i>
        </div>

        <div class="equipment-content">
          <h4>{{ item.title }}</h4>
          <p>{{ item.description }}</p>
        </div>

        <span class="equipment-badge">
          {{ item.badge }}
        </span>
      </article>
    </div>

    <div class="equipment-note">
      <div class="note-icon">
        <i class="bi bi-info-circle-fill"></i>
      </div>

      <div>
        <h4>Lưu ý khi xem phòng</h4>
        <p>
          Một số vật dụng có thể thay đổi theo từng phòng thực tế. Khi liên hệ
          xem phòng, bạn nên hỏi lại để xác nhận tình trạng trang bị hiện tại.
        </p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "RoomDetailEquipmentPanel",
  props: {
    room: {
      type: Object,
      default: null,
    },
  },
  computed: {
    isVipRoom() {
      return String(this.room?.loai_phong || "")
        .toLowerCase()
        .includes("vip");
    },

    equipments() {
      const commonItems = [
        {
          title: "Ổ cắm riêng",
          description:
            "Có vị trí cắm sạc điện thoại, laptop và thiết bị cá nhân.",
          icon: "bi bi-plug-fill",
          badge: "Điện",
          theme: "theme-blue",
        },
        {
          title: "Đèn LED",
          description: "Ánh sáng đủ dùng cho sinh hoạt và học tập buổi tối.",
          icon: "bi bi-lightbulb-fill",
          badge: "Ánh sáng",
          theme: "theme-yellow",
        },
        {
          title: "Rèm cửa",
          description:
            "Giúp che nắng, tạo cảm giác riêng tư và dễ nghỉ ngơi hơn.",
          icon: "bi bi-window",
          badge: "Riêng tư",
          theme: "theme-purple",
        },
        {
          title: "Móc treo đồ",
          description: "Tiện treo áo khoác, khăn, balo hoặc đồ dùng hằng ngày.",
          icon: "bi bi-paperclip",
          badge: "Tiện dụng",
          theme: "theme-pink",
        },
        {
          title: "Gương soi",
          description:
            "Phục vụ sinh hoạt cá nhân, chỉnh trang trước khi đi học.",
          icon: "bi bi-person-square",
          badge: "Cá nhân",
          theme: "theme-cyan",
        },
        {
          title: "Kệ dép",
          description: "Giữ khu vực cửa phòng gọn gàng, tránh bừa bộn.",
          icon: "bi bi-layers-fill",
          badge: "Gọn phòng",
          theme: "theme-indigo",
        },
        {
          title: "Thùng rác nhỏ",
          description:
            "Hỗ trợ giữ vệ sinh phòng, dễ gom rác sinh hoạt hằng ngày.",
          icon: "bi bi-trash3-fill",
          badge: "Sạch sẽ",
          theme: "theme-green",
        },
        {
          title: "Khóa cửa riêng",
          description:
            "Tăng sự an tâm khi sinh viên ra ngoài học tập hoặc làm thêm.",
          icon: "bi bi-lock-fill",
          badge: "An toàn",
          theme: "theme-orange",
        },
        {
          title: "Kệ để đồ nhỏ",
          description:
            "Có thêm không gian đặt sách, mỹ phẩm hoặc vật dụng cá nhân.",
          icon: "bi bi-box2-heart-fill",
          badge: "Lưu trữ",
          theme: "theme-blue",
        },
      ];

      const vipExtraItems = [
        {
          title: "Kệ bếp gọn",
          description: "Khu vực nhỏ để đặt đồ nấu ăn và vật dụng sinh hoạt.",
          icon: "bi bi-cup-hot-fill",
          badge: "VIP",
          theme: "theme-orange",
        },
        {
          title: "Lavabo",
          description:
            "Thuận tiện rửa mặt, vệ sinh cá nhân mà không cần ra khu chung.",
          icon: "bi bi-droplet-fill",
          badge: "Tiện nghi",
          theme: "theme-cyan",
        },
        {
          title: "Quạt thông gió",
          description:
            "Giúp không gian thoáng hơn, hạn chế bí mùi trong phòng.",
          icon: "bi bi-wind",
          badge: "Thoáng",
          theme: "theme-green",
        },
      ];

      if (this.isVipRoom) {
        return [...commonItems, ...vipExtraItems];
      }

      return commonItems;
    },
  },
};
</script>

<style scoped>
.equipment-section {
  width: 100%;
  padding: 30px;
  border-radius: 32px;
  background:
    radial-gradient(
      circle at top right,
      rgba(37, 99, 235, 0.08),
      transparent 28%
    ),
    linear-gradient(135deg, #ffffff 0%, #f8fbff 55%, #fff7fb 100%);
  border: 1px solid #e5e7eb;
  box-shadow: 0 20px 46px rgba(15, 23, 42, 0.06);
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 18px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.section-chip {
  display: inline-flex;
  align-items: center;
  padding: 9px 15px;
  border-radius: 999px;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  color: #2563eb;
  font-weight: 800;
  margin-bottom: 14px;
}

.section-head h3 {
  margin: 0 0 8px;
  font-size: 2rem;
  font-weight: 900;
  color: #0f172a;
}

.section-head p {
  margin: 0;
  color: #64748b;
  line-height: 1.65;
}

.head-note {
  padding: 11px 16px;
  border-radius: 999px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  color: #1d4ed8;
  font-weight: 800;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.04);
}

.equipment-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.equipment-card {
  position: relative;
  min-height: 178px;
  padding: 22px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid #e5e7eb;
  overflow: hidden;
  transition:
    transform 0.24s ease,
    box-shadow 0.24s ease,
    border-color 0.24s ease;
}

.equipment-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 22px;
  right: 22px;
  height: 4px;
  border-radius: 999px;
}

.equipment-card:hover {
  transform: translateY(-6px) scale(1.01);
  box-shadow: 0 20px 42px rgba(37, 99, 235, 0.13);
  border-color: #bfdbfe;
}

.equipment-icon {
  width: 62px;
  height: 62px;
  border-radius: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  margin-bottom: 16px;
}

.equipment-content h4 {
  margin: 0 0 8px;
  color: #0f172a;
  font-size: 1.08rem;
  font-weight: 900;
}

.equipment-content p {
  margin: 0;
  color: #64748b;
  line-height: 1.62;
  font-size: 0.94rem;
}

.equipment-badge {
  position: absolute;
  top: 20px;
  right: 20px;
  padding: 7px 11px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 900;
  border: 1px solid transparent;
}

/* Themes */
.theme-blue::before {
  background: linear-gradient(90deg, #2563eb, #93c5fd);
}
.theme-blue .equipment-icon,
.theme-blue .equipment-badge {
  background: #eff6ff;
  color: #2563eb;
  border-color: #dbeafe;
}

.theme-yellow::before {
  background: linear-gradient(90deg, #eab308, #fde68a);
}
.theme-yellow .equipment-icon,
.theme-yellow .equipment-badge {
  background: #fefce8;
  color: #a16207;
  border-color: #fef08a;
}

.theme-purple::before {
  background: linear-gradient(90deg, #7c3aed, #c4b5fd);
}
.theme-purple .equipment-icon,
.theme-purple .equipment-badge {
  background: #f5f3ff;
  color: #7c3aed;
  border-color: #ddd6fe;
}

.theme-pink::before {
  background: linear-gradient(90deg, #db2777, #fbcfe8);
}
.theme-pink .equipment-icon,
.theme-pink .equipment-badge {
  background: #fdf2f8;
  color: #db2777;
  border-color: #fbcfe8;
}

.theme-cyan::before {
  background: linear-gradient(90deg, #06b6d4, #a5f3fc);
}
.theme-cyan .equipment-icon,
.theme-cyan .equipment-badge {
  background: #ecfeff;
  color: #0891b2;
  border-color: #cffafe;
}

.theme-indigo::before {
  background: linear-gradient(90deg, #4f46e5, #c7d2fe);
}
.theme-indigo .equipment-icon,
.theme-indigo .equipment-badge {
  background: #eef2ff;
  color: #4338ca;
  border-color: #c7d2fe;
}

.theme-green::before {
  background: linear-gradient(90deg, #16a34a, #bbf7d0);
}
.theme-green .equipment-icon,
.theme-green .equipment-badge {
  background: #f0fdf4;
  color: #15803d;
  border-color: #bbf7d0;
}

.theme-orange::before {
  background: linear-gradient(90deg, #f97316, #fed7aa);
}
.theme-orange .equipment-icon,
.theme-orange .equipment-badge {
  background: #fff7ed;
  color: #ea580c;
  border-color: #fed7aa;
}

.equipment-note {
  margin-top: 22px;
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 18px 20px;
  border-radius: 24px;
  background: linear-gradient(135deg, #eff6ff, #fff7fb);
  border: 1px solid #dbeafe;
}

.note-icon {
  width: 50px;
  height: 50px;
  border-radius: 16px;
  background: linear-gradient(135deg, #2563eb, #60a5fa);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.equipment-note h4 {
  margin: 0 0 6px;
  color: #0f172a;
  font-size: 1rem;
  font-weight: 900;
}

.equipment-note p {
  margin: 0;
  color: #64748b;
  line-height: 1.65;
}

@media (max-width: 1199px) {
  .equipment-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 767px) {
  .equipment-section {
    padding: 22px;
  }

  .equipment-grid {
    grid-template-columns: 1fr;
  }

  .section-head h3 {
    font-size: 1.55rem;
  }

  .equipment-badge {
    position: static;
    display: inline-block;
    margin-top: 14px;
  }
}
</style>
