<template>
  <section id="loiich" class="guest-benefits-section">
    <div class="benefits-shell">
      <div class="section-heading">
        <div>
          <span class="section-tag">Tiện ích phòng trọ</span>
          <h2>Tiện ích nổi bật dành cho sinh viên</h2>
          <p>
            Các phòng được bố trí những tiện nghi cơ bản và cần thiết để sinh
            hoạt, học tập và nghỉ ngơi thuận tiện hơn.
          </p>
        </div>

        <div class="heading-badge">
          <i class="bi bi-stars"></i>
          <span>Thiết kế thực tế · Dễ sử dụng</span>
        </div>
      </div>

      <div class="benefit-grid">
        <article
          v-for="item in amenities"
          :key="item.title"
          class="benefit-card"
          :class="item.theme"
        >
          <div class="benefit-icon">
            <i :class="item.icon"></i>
          </div>

          <div class="benefit-content">
            <div class="benefit-top">
              <h3>{{ item.title }}</h3>
              <span class="benefit-chip">{{ item.badge }}</span>
            </div>

            <p>{{ item.description }}</p>
          </div>
        </article>
      </div>

      <div class="benefits-note">
        <div class="note-icon">
          <i class="bi bi-lightbulb-fill"></i>
        </div>

        <div class="note-content">
          <h4>Gợi ý khi xem phòng</h4>
          <p>
            Khi bấm vào từng phòng để xem chi tiết, bạn có thể đối chiếu thêm
            ảnh minh hoạ, sức chứa, giá phòng và tình trạng còn chỗ để chọn
            phương án phù hợp nhất.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "GuestBenefitsSection",
  data() {
    return {
      amenities: [
        {
          title: "Giường nệm",
          description:
            "Mỗi phòng đều có khu vực nghỉ ngơi gọn gàng, phù hợp cho sinh viên ở lâu dài.",
          icon: "bi bi-bed-fill",
          badge: "Thiết yếu",
          theme: "theme-blue",
        },
        {
          title: "Máy lạnh",
          description:
            "Hỗ trợ không gian mát mẻ, dễ chịu hơn vào những ngày thời tiết nóng.",
          icon: "bi bi-snow",
          badge: "Phổ biến",
          theme: "theme-cyan",
        },
        {
          title: "Bàn học",
          description:
            "Có góc học tập cơ bản để sinh viên học bài, dùng laptop và đọc tài liệu.",
          icon: "bi bi-journal-text",
          badge: "Học tập",
          theme: "theme-purple",
        },
        {
          title: "Tủ quần áo",
          description:
            "Sắp xếp đồ dùng cá nhân ngăn nắp, giúp không gian phòng gọn gàng hơn.",
          icon: "bi bi-door-open-fill",
          badge: "Gọn gàng",
          theme: "theme-pink",
        },
        {
          title: "Wifi ổn định",
          description:
            "Hỗ trợ học online, tra cứu tài liệu và giải trí cơ bản hằng ngày.",
          icon: "bi bi-wifi",
          badge: "Kết nối",
          theme: "theme-green",
        },
        {
          title: "Nhà vệ sinh riêng",
          description:
            "Tăng tính riêng tư và thuận tiện hơn trong sinh hoạt cá nhân.",
          icon: "bi bi-droplet-half",
          badge: "Tiện lợi",
          theme: "theme-orange",
        },
        {
          title: "Khu bếp nhỏ",
          description:
            "Một số phòng có khu vực hỗ trợ nấu ăn đơn giản, phù hợp sinh hoạt hằng ngày.",
          icon: "bi bi-cup-hot-fill",
          badge: "Sinh hoạt",
          theme: "theme-yellow",
        },
        {
          title: "Chỗ để xe an toàn",
          description:
            "Hỗ trợ nơi để xe thuận tiện, an tâm hơn khi ở trọ dài hạn.",
          icon: "bi bi-bicycle",
          badge: "An tâm",
          theme: "theme-indigo",
        },
      ],
    };
  },
};
</script>

<style scoped>
.guest-benefits-section {
  width: 100%;
  padding: 24px 0 10px;
}

.benefits-shell {
  width: 100%;
  padding: 32px;
  border-radius: 32px;
  background: linear-gradient(135deg, #ffffff 0%, #f8fbff 52%, #fff8fb 100%);
  border: 1px solid #e7edf6;
  box-shadow: 0 20px 45px rgba(15, 23, 42, 0.06);
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 24px;
  margin-bottom: 26px;
}

.section-tag {
  display: inline-flex;
  align-items: center;
  padding: 8px 14px;
  border-radius: 999px;
  background: linear-gradient(135deg, #eaf2ff 0%, #f4ebff 100%);
  color: #2554d7;
  font-weight: 700;
  font-size: 0.88rem;
  margin-bottom: 14px;
}

.section-heading h2 {
  margin: 0 0 8px;
  font-size: clamp(1.8rem, 3vw, 2.35rem);
  font-weight: 800;
  color: #0f172a;
}

.section-heading p {
  margin: 0;
  max-width: 760px;
  color: #5f6f8a;
  font-size: 1rem;
  line-height: 1.7;
}

.heading-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 18px;
  border-radius: 18px;
  background: linear-gradient(135deg, #eef4ff 0%, #fff0f8 100%);
  border: 1px solid #dbe7ff;
  color: #2753d7;
  font-weight: 700;
  white-space: nowrap;
}

.heading-badge i {
  font-size: 1rem;
}

.benefit-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
}

.benefit-card {
  position: relative;
  min-height: 210px;
  padding: 22px 20px;
  border-radius: 24px;
  border: 1px solid #e8edf5;
  background: rgba(255, 255, 255, 0.88);
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.05);
  transition:
    transform 0.22s ease,
    box-shadow 0.22s ease,
    border-color 0.22s ease;
  overflow: hidden;
}

.benefit-card::before {
  content: "";
  position: absolute;
  inset: 0 auto auto 0;
  width: 100%;
  height: 4px;
  opacity: 0.95;
}

.benefit-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 22px 40px rgba(37, 84, 215, 0.12);
  border-color: #d8e4fb;
}

.benefit-icon {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
  font-size: 1.55rem;
}

.benefit-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 12px;
}

.benefit-content h3 {
  margin: 0;
  font-size: 1.18rem;
  font-weight: 800;
  color: #0f172a;
}

.benefit-content p {
  margin: 0;
  color: #5b6880;
  line-height: 1.72;
  font-size: 0.96rem;
}

.benefit-chip {
  flex-shrink: 0;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  border: 1px solid transparent;
}

.benefits-note {
  margin-top: 28px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px 22px;
  border-radius: 24px;
  background: linear-gradient(135deg, #eff6ff 0%, #fff7fb 100%);
  border: 1px solid #dfeaff;
}

.note-icon {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  background: linear-gradient(135deg, #2f63f0, #5a86ff);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.15rem;
  box-shadow: 0 12px 24px rgba(47, 99, 240, 0.2);
}

.note-content h4 {
  margin: 0 0 6px;
  font-size: 1.05rem;
  font-weight: 800;
  color: #0f172a;
}

.note-content p {
  margin: 0;
  color: #5d6a81;
  line-height: 1.72;
}

/* Theme màu từng card */
.theme-blue::before {
  background: linear-gradient(90deg, #2f63f0, #78a1ff);
}
.theme-blue .benefit-icon {
  background: linear-gradient(135deg, #e8f0ff, #f3f7ff);
  color: #2f63f0;
}
.theme-blue .benefit-chip {
  background: #edf4ff;
  color: #2f63f0;
  border-color: #d9e7ff;
}

.theme-cyan::before {
  background: linear-gradient(90deg, #08b6d6, #7dd3fc);
}
.theme-cyan .benefit-icon {
  background: linear-gradient(135deg, #ecfeff, #f0f9ff);
  color: #0891b2;
}
.theme-cyan .benefit-chip {
  background: #ecfeff;
  color: #0e7490;
  border-color: #c7f5ff;
}

.theme-purple::before {
  background: linear-gradient(90deg, #7c3aed, #b794f4);
}
.theme-purple .benefit-icon {
  background: linear-gradient(135deg, #f4edff, #faf5ff);
  color: #7c3aed;
}
.theme-purple .benefit-chip {
  background: #f5f0ff;
  color: #7c3aed;
  border-color: #e7d9ff;
}

.theme-pink::before {
  background: linear-gradient(90deg, #ec4899, #f9a8d4);
}
.theme-pink .benefit-icon {
  background: linear-gradient(135deg, #fff1f7, #fff5fa);
  color: #db2777;
}
.theme-pink .benefit-chip {
  background: #fff1f7;
  color: #db2777;
  border-color: #ffd6e8;
}

.theme-green::before {
  background: linear-gradient(90deg, #16a34a, #86efac);
}
.theme-green .benefit-icon {
  background: linear-gradient(135deg, #ecfdf3, #f4fff7);
  color: #16a34a;
}
.theme-green .benefit-chip {
  background: #ecfdf3;
  color: #15803d;
  border-color: #c8f3d8;
}

.theme-orange::before {
  background: linear-gradient(90deg, #f97316, #fdba74);
}
.theme-orange .benefit-icon {
  background: linear-gradient(135deg, #fff5ed, #fff9f4);
  color: #ea580c;
}
.theme-orange .benefit-chip {
  background: #fff5ed;
  color: #ea580c;
  border-color: #ffdcbc;
}

.theme-yellow::before {
  background: linear-gradient(90deg, #eab308, #fde68a);
}
.theme-yellow .benefit-icon {
  background: linear-gradient(135deg, #fffbe8, #fffdf2);
  color: #ca8a04;
}
.theme-yellow .benefit-chip {
  background: #fff9db;
  color: #a16207;
  border-color: #f7eb9f;
}

.theme-indigo::before {
  background: linear-gradient(90deg, #4f46e5, #a5b4fc);
}
.theme-indigo .benefit-icon {
  background: linear-gradient(135deg, #eef2ff, #f5f7ff);
  color: #4f46e5;
}
.theme-indigo .benefit-chip {
  background: #eef2ff;
  color: #4338ca;
  border-color: #dbe1ff;
}

@media (max-width: 1199px) {
  .benefit-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .section-heading {
    flex-direction: column;
  }

  .heading-badge {
    white-space: normal;
  }
}

@media (max-width: 767px) {
  .benefits-shell {
    padding: 22px 16px;
    border-radius: 24px;
  }

  .benefit-grid {
    grid-template-columns: 1fr;
  }

  .benefit-top {
    flex-direction: column;
    align-items: flex-start;
  }

  .benefit-card {
    min-height: auto;
  }

  .benefits-note {
    flex-direction: column;
  }
}
</style>
