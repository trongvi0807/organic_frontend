# Trang chủ chuyển động — 24-12-2026

Lấy cảm hứng từ cách seed.com làm sản phẩm thành tâm điểm (nền tối, ảnh lớn, chú thích quanh sản phẩm). Không dùng ảnh, chữ hay mã của họ và không thêm thư viện.

| Phần | File | Hoạt động |
| --- | --- | --- |
| Banner đầu trang | `components/home/HomeHero.jsx` | Tự chuyển 6,5 giây; có nút tạm dừng |
| Dải chữ chạy | `components/home/HomeTicker.jsx` | Sản phẩm đang giảm giá và danh mục từ API; dừng khi rê chuột |
| Sản phẩm tâm điểm | `components/home/HomeSpotlight.jsx` | Tối đa 5 sản phẩm có ảnh, tự chuyển 5,5 giây, nghiêng theo chuột |
| Câu chuyện nguồn gốc | `components/home/HomeEditorial.jsx` | Ảnh mở rộng và chữ sáng dần theo cuộn |
| Dùng chung | `styles/store-motion.css` | Header nổi, thẻ sản phẩm, banner trang sản phẩm |

- Banner: khi quản trị đăng từ 2 banner trở lên, trang chỉ dùng các banner đó. Ít hơn thì ghép thêm banner có sẵn trong `lib/homeShowcase.js` cho đủ 3.
- `hooks/useSlideshow.js`: thanh tiến trình CSS chính là đồng hồ; chạy hết thì sang banner kế tiếp.
- `prefers-reduced-motion` tắt tự chạy và chuyển động. Trình duyệt chưa hỗ trợ `animation-timeline` thấy bản tĩnh của phần cuộn.
