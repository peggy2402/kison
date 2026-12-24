---
name: kison-project-case-study
description: Hướng dẫn thêm mới hoặc cập nhật dự án (case study) vào portfolio của KISON SOFTWARE đảm bảo chuẩn song ngữ VI/EN và không bịa đặt số liệu.
---

# Skill: Managing KISON SOFTWARE Projects

## Quy trình thêm dự án mới
1. Thêm ảnh preview/screenshot thực tế vào `/public/assets/images/projects/<slug>.png` (nếu có).
2. Mở `src/data/projects.ts` và thêm object `Project` mới với đầy đủ:
   - `slug`, `title`, `category`, `status`, `year`, `liveUrl` (nếu có).
   - Nội dung song ngữ đầy đủ cho cả `vi` và `en` (`shortSummary`, `overview`, `challenge`, `solution`, `keyFeatures`, `processSteps`, `outcome`).
3. **Nguyên tắc trung thực dữ liệu:**
   - Tuyệt đối không tự bịa số liệu kinh doanh, tên khách hàng chưa được cung cấp, hoặc giải thưởng.
   - Nếu chưa có số liệu thật, sử dụng `placeholderMetrics` để ghi chú rõ.
4. Chạy `npx tsc --noEmit && npm run build` để kiểm tra static generation cho `/projects/[slug]`.
