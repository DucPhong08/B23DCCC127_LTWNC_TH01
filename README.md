# Student Deadline Tracker — LTWNC Bài thực hành 01 (N2)

Ứng dụng quản lý deadline bài tập cá nhân dành cho sinh viên, hỗ trợ theo dõi tiến độ, phân loại mức độ ưu tiên và kiểm soát thời hạn nộp bài theo từng môn học.

---

## Thông tin sinh viên

- **Họ và tên:** Nguyễn Đức Phong
- **Mã sinh viên:** `B23DCCC127`
- **Môn học:** Lập trình Web nâng cao (LTWNC - N2)
- **Tên Repository:** `B23DCCC127_LTWNC_TH01`
- **GitHub URL:** https://github.com/DucPhong08/B23DCCC127_LTWNC_TH01

---

## Bảng đối chiếu tiêu chí kỹ thuật (Buổi 1 — Buổi 2 — Buổi 3)

| Buổi | Kiến thức trọng tâm | Triển khai thực tế trong mã nguồn | File chính |
| :--- | :--- | :--- | :--- |
| **Buổi 1** | **TypeScript nâng cao**<br>• *Generics*<br>• *Utility Types*<br>• *Type Guards* | • Generic types `ApiResponse<T>`, `ApiResult<T>`, `FilterResult<T>`; hàm generic `createSuccessResponse<T>()` và hook generic `useLocalStorage<T>()`<br>• Utility Types: `Omit` (`CreateDeadlineDto`), `Pick` (`DeadlineStatusUpdate`), `Partial` (`DeadlineFormPatch`), `Readonly` + `Record` (`PriorityDisplayMap`), `ReturnType` (`RootState`)<br>• Type Guards (`x is Type` gọi trực tiếp lúc runtime): `isDeadline()`, `isPriority()`, `isFilterStatus()`, `isApiSuccess<T>()` | [`src/features/deadlines/types.ts`](src/features/deadlines/types.ts)<br>[`src/hooks/useLocalStorage.ts`](src/hooks/useLocalStorage.ts) |
| **Buổi 2** | **Design Pattern React**<br>• *Custom Hook nâng cao*<br>• *Compound Component* | • `useDeadlineFilter()` kết hợp lưu trữ bộ lọc qua `useLocalStorage<FilterStatus>()`, tự động đồng bộ mốc ngày qua nửa đêm, sắp xếp & thống kê số lượng<br>• `<DeadlineCard>` Compound Component gồm `.Header`, `.Content`, `.DueBadge`, `.Actions` chia sẻ context an toàn qua `useDeadlineCardContext()` | [`src/features/deadlines/hooks/useDeadlineFilter.ts`](src/features/deadlines/hooks/useDeadlineFilter.ts)<br>[`src/features/deadlines/components/DeadlineCard/`](src/features/deadlines/components/DeadlineCard/) |
| **Buổi 3** | **Redux Toolkit + TypeScript**<br>• *Feature-based structure*<br>• *Typed hooks*<br>• *createAsyncThunk* | • Tổ chức thư mục chuẩn theo feature `src/features/deadlines/`<br>• `useAppDispatch`, `useAppSelector` (`withTypes`)<br>• `deadlinesSlice` + `fetchInitialDeadlines` xử lý trọn vẹn 3 trạng thái `pending`, `fulfilled`, `rejected` (kèm nút *Thử lại*) | [`src/app/store.ts`](src/app/store.ts)<br>[`src/app/hooks.ts`](src/app/hooks.ts)<br>[`src/features/deadlines/deadlinesSlice.ts`](src/features/deadlines/deadlinesSlice.ts)<br>[`src/features/deadlines/deadlinesThunk.ts`](src/features/deadlines/deadlinesThunk.ts) |

---

## Danh sách 7 yêu cầu chức năng hoàn thành

1. **Hiển thị danh sách bài tập:** Đầy đủ 5 trường thông tin gồm môn học, tên bài tập, hạn nộp (`DD/MM/YYYY`), độ ưu tiên (`Thấp` / `Trung bình` / `Khẩn cấp`) và trạng thái hoàn thành.
2. **Thêm bài tập mới qua form:** Kiểm tra hợp lệ dữ liệu đầu vào (không để trống, kiểm tra ngày hợp lệ theo lịch địa phương, kiểm định `Priority` bằng Type Guard).
3. **Đánh dấu hoàn thành / Bỏ đánh dấu:** Chuyển đổi trực tiếp trạng thái bài tập qua action `updateDeadlineStatus` (`Pick<Deadline, 'id' | 'isCompleted'>`).
4. **Xoá bài tập:** Xoá trực tiếp từng bài tập trên thẻ với nhãn trợ năng `aria-label` rõ ràng.
5. **Lọc theo 4 trạng thái:** `Tất cả` / `Chưa hoàn thành` / `Quá hạn` / `Đã hoàn thành` kèm huy hiệu số lượng cập nhật tức thời.
6. **Hiển thị thời hạn trực quan:** Tự động tính toán và hiển thị `"Còn X ngày"`, `"Còn 0 ngày (Hôm nay)"`, `"Quá hạn Y ngày"` hoặc `"Đã hoàn thành"` chính xác theo múi giờ địa phương.
7. **Khởi tạo từ Mock API:** Tự động tải danh sách bài tập mẫu qua `fetchInitialDeadlines` (trễ giả lập 700ms) ngay khi khởi động ứng dụng.

---

## Hướng dẫn cài đặt & chạy dự án

```bash
# 1. Cài đặt các thư viện phụ thuộc
npm install

# 2. Chạy môi trường phát triển
npm run dev

# 3. Kiểm tra lint và đóng gói production
npm run lint
npm run build
```
