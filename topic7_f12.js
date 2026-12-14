window.TOPIC7 = [
  {
    "id": "t7-001",
    "sub": "cau-truc-html",
    "difficulty": 1,
    "lang": "html",
    "question": "Trong một tệp trang web chuẩn HTML5, dòng khai báo `<!DOCTYPE html>` đặt ở vị trí đầu tiên có ý nghĩa chính là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Tạo phần tử gốc chứa toàn bộ nội dung văn bản, hình ảnh và siêu liên kết hiển thị trên cửa sổ trình duyệt.",
      "Thông báo cho trình duyệt biết tài liệu được biên soạn theo chuẩn HTML5 để hiển thị đúng quy chuẩn hiện hành.",
      "Khai báo bảng mã ký tự tiếng Việt UTF-8 giúp văn bản trên trang web không bị lỗi phông chữ có dấu.",
      "Liên kết tự động tệp trang web hiện tại với bảng định kiểu CSS mặc định của hệ điều hành người dùng."
    ],
    "answer": 1,
    "explanation": "Dòng `<!DOCTYPE html>` là chỉ dẫn khai báo kiểu tài liệu, giúp trình duyệt nhận diện đây là tài liệu HTML5 và kết xuất theo chế độ chuẩn thay vì chế độ tương thích cũ. Phần tử gốc bao bọc toàn bộ tài liệu là cặp thẻ `<html>`...`</html>` chứ không phải khai báo DOCTYPE. Việc khai báo bảng mã tiếng Việt do thẻ `<meta charset=\"UTF-8\">` đảm nhiệm. Việc gắn tệp CSS ngoài được thực hiện bằng thẻ `<link rel=\"stylesheet\" href=\"...\">`.",
    "source": "SGK Tin học 12 (KNTT) - Bài 7: HTML và cấu trúc trang web"
  },
  {
    "id": "t7-002",
    "sub": "cau-truc-html",
    "difficulty": 1,
    "lang": "html",
    "question": "Khi tổ chức cấu trúc cơ bản của một tài liệu HTML5 bên trong cặp thẻ `<html>`...`</html>`, sự phân chia vai trò giữa phần tử `<head>` và phần tử `<body>` được hiểu như thế nào là đúng?",
    "code": "",
    "svg": "",
    "options": [
      "Phần `<head>` chứa các tiêu đề mục lớn `<h1>` đến `<h6>` của bài viết, còn phần `<body>` chứa các đoạn văn bả$n <p> v$à hình ảnh.",
      "Phần `<head>` chỉ dùng để tạo thanh điều hướng đầu trang web, còn phần `<body>` chứa phần chân trang và thông tin bản quyền.",
      "Phần `<head>` chứa siêu dữ liệu mô tả tài liệu như `<title>`, `<meta>`, `<style>`, còn phần `<body>` chứa toàn bộ nội dung hiển thị trên trang.",
      "Phần `<head>` là thành phần tùy chọn không thể chứa tệp CSS, còn phần `<body>` là nơi duy nhất được phép đặt thẻ `<link>`."
    ],
    "answer": 2,
    "explanation": "Trong cấu trúc cây HTML chuẩn, `<head>` lưu thông tin cấu hình và siêu dữ liệu của trang (tiêu đề thẻ trình duyệt `<title>`, mã hóa `<meta>`, liên kết CSS `<link>`, định kiểu nội bộ `<style>`), còn `<body>` chứa toàn bộ nội dung hiển thị cho người xem. Các tiêu đề `<h1>`–`<h6>` và thanh điều hướng đều là nội dung hiển thị nên phải đặt trong `<body>` chứ không đặt trong `<head>`. Thẻ `<link>` và `<style>` được khuyến nghị đặt trong `<head>`, không phải chỉ đặt trong `<body>`.",
    "source": "SGK Tin học 12 (KNTT) - Bài 7: HTML và cấu trúc trang web"
  },
  {
    "id": "t7-003",
    "sub": "cau-truc-html",
    "difficulty": 1,
    "lang": "html",
    "question": "Vì sao khi xây dựng trang web tiếng Việt theo chuẩn HTML5, người thiết kế cần đặt thẻ `<meta charset=\"UTF-8\">` bên trong phần `<head>`?",
    "code": "",
    "svg": "",
    "options": [
      "Chỉ định bảng mã ký tự Unicode UTF-8 để trình duyệt giải mã và hiển thị đúng tiếng Việt có dấu cùng nhiều hệ chữ viết khác.",
      "Thiết lập phông chữ mặc định cho toàn bộ văn bản trong thẻ `<body>` sang kiểu chữ không chân hỗ trợ tiếng Việt.",
      "Kích hoạt tính năng kiểm tra chính tả tiếng Việt tự động cho mọi ô nhập văn bản xuất hiện trong biểu mẫu.",
      "Yêu cầu trình duyệt tự động dịch toàn bộ mã nguồn thẻ HTML từ tiếng Anh sang giao diện tiếng Việt tương ứng."
    ],
    "answer": 0,
    "explanation": "Thuộc tính `charset=\"UTF-8\"` khai báo bảng mã ký tự Unicode UTF-8 cho tài liệu HTML, tránh hiện tượng trình duyệt giải mã sai byte gây lỗi ký tự tiếng Việt có dấu. Việc chọn kiểu phông chữ không chân do thuộc tính CSS `font-family` quyết định. HTML không tự kích hoạt bộ kiểm tra chính tả tiếng Việt bằng thẻ charset và cũng không dịch tên thẻ HTML sang tiếng Việt.",
    "source": "SGK Tin học 12 (KNTT) - Bài 7: HTML và cấu trúc trang web"
  },
  {
    "id": "t7-004",
    "sub": "cau-truc-html",
    "difficulty": 2,
    "lang": "html",
    "question": "Trong đoạn mã HTML dưới đây, chuỗi văn bản \"Câu lạc bộ Tin học\" nằm trong thẻ `<title>` sẽ xuất hiện ở vị trí nào khi mở bằng trình duyệt web?",
    "code": "<!DOCTYPE html>\n<html>\n<head>\n  <meta charset=\"UTF-8\">\n  <title>Câu lạc bộ Tin học</title>\n</head>\n<body>\n  <h1>Chào mừng thành viên mới</h1>\n</body>\n</html>",
    "svg": "",
    "options": [
      "Hiển thị thành dòng chữ cỡ lớn in đậm ngay phía trên dòng \"Chào mừng thành viên mới\" trong vùng nội dung trang.",
      "Hiển thị thành dòng chú thích nổi nhỏ màu vàng mỗi khi người dùng di chuyển con trỏ chuột lên dòng tiêu đề `<h1>`.",
      "Chỉ xuất hiện thay thế vào vị trí đầu trang khi tài liệu HTML không khai báo bất kỳ thẻ `<h1>` nào trong phần `<body>`.",
      "Hiển thị trên thanh tiêu đề hoặc tên thẻ (tab) của cửa sổ trình duyệt và dùng làm tên mặc định khi đánh dấu trang."
    ],
    "answer": 3,
    "explanation": "Phần tử `<title>` nằm trong `<head>` xác định tiêu đề chung của tài liệu HTML, hiển thị trên thẻ (tab) trình duyệt, lịch sử duyệt web và dấu trang (bookmark). Tiêu đề cỡ lớn hiển thị trực tiếp trong trang là nhiệm vụ của thẻ `<h1>` thuộc `<body>`, không liên quan đến việc có hay không có `<title>`. Chú thích nổi khi di chuột (tooltip) được tạo nhờ thuộc tính `title=\"...\"` gắn trên phần tử cụ thể chứ không phải thẻ `<title>` trong `<head>`.",
    "source": "SGK Tin học 12 (KNTT) - Bài 7: HTML và cấu trúc trang web"
  },
  {
    "id": "t7-005",
    "sub": "cau-truc-html",
    "difficulty": 2,
    "lang": "html",
    "question": "Trong HTML5, nhóm thẻ nào sau đây chỉ gồm các thẻ đơn rỗng (không chứa nội dung bên trong và không có thẻ đóng tương ứng)?",
    "code": "",
    "svg": "",
    "options": [
      "`<p>`, `<br>`, `<hr>`, `<img>`, `<meta>`",
      "`<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`",
      "`<img>`, `<input>`, `<iframe>`, `<br>`, `<link>`",
      "`<hr>`, `<meta>`, `<link>`, `<title>`, `<a>`"
    ],
    "answer": 1,
    "explanation": "Các phần tử `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>` (cùng với `<link>`, `<source>`) đều là thẻ đơn rỗng trong HTML5, không bao bọc nội dung nên không có thẻ đóng. Nhóm chứa `<p>` sai vì `<p>`...</$p> l$à thẻ đôi bao bọc đoạn văn bản. Nhóm chứa `<iframe>` sai vì `<iframe>`...`</iframe>` bắt buộc phải có thẻ đóng. Nhóm chứa `<title>` và `<a>` sai vì cả hai đều là thẻ đôi có thẻ đóng `</title>` và `</a>`.",
    "source": "SGK Tin học 12 (KNTT) - Bài 7: HTML và cấu trúc trang web"
  },
  {
    "id": "t7-006",
    "sub": "cau-truc-html",
    "difficulty": 2,
    "lang": "html",
    "question": "Khi mở tệp HTML chứa đoạn mã sau trên trình duyệt web, người dùng sẽ nhìn thấy nội dung nào hiển thị trong vùng trang web?",
    "code": "<body>\n  <h2>Lịch học bồi dưỡng</h2>\n  <!-- <p>Thứ Ba: Cấu trúc dữ liệu</p> -->\n  <p>Thứ Năm: Thiết kế web HTML5</p>\n</body>",
    "svg": "",
    "options": [
      "Hiển thị đủ cả tiêu đề và hai đoạn văn bản, trong đó dòng \"Thứ Ba: Cấu trúc dữ liệu\" có màu chữ xám mờ hơn.",
      "Hiển thị tiêu đề và dòng \"Thứ Ba: Cấu trúc dữ liệu\", còn dấu <!-- và --> sẽ hiển thị thành hai mũi tên ở hai đầu dòng.",
      "Chỉ hiển thị tiêu đề \"Lịch học bồi dưỡng\" và đoạn \"Thứ Năm: Thiết kế web HTML5\"; đoạn trong <!-- ... --> bị bỏ qua.",
      "Trình duyệt báo lỗi cú pháp và ngừng hiển thị toàn bộ phần `<body>` vì không được phép đặt thẻ <$p> b$ên trong chú thích."
    ],
    "answer": 2,
    "explanation": "Trong HTML, mọi văn bản hoặc mã thẻ nằm giữa cặp ký hiệu chú thích <!-- và --> đều bị trình duyệt bỏ qua hoàn toàn khi kết xuất giao diện (chỉ dùng để ghi chú cho lập trình viên hoặc tạm ẩn đoạn mã). Do đó đoạn \"Thứ Ba: Cấu trúc dữ liệu\" không hề xuất hiện với chữ mờ hay kèm dấu mũi tên, và việc đặt thẻ HTML bên trong chú thích là hoàn toàn hợp lệ, không gây lỗi dừng hiển thị.",
    "source": "SGK Tin học 12 (KNTT) - Bài 7: HTML và cấu trúc trang web"
  },
  {
    "id": "t7-007",
    "sub": "cau-truc-html",
    "difficulty": 2,
    "lang": "html",
    "question": "Quan sát sơ đồ cây phần tử HTML minh họa dưới đây. Nhận định nào mô tả đúng quan hệ phân cấp giữa các phần tử trong cây?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 560 250\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ cây phần tử HTML\"><rect x=\"0\" y=\"0\" width=\"560\" height=\"250\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><g stroke=\"#64748b\" stroke-width=\"2\" fill=\"none\"><line x1=\"280\" y1=\"44\" x2=\"140\" y2=\"86\"/><line x1=\"280\" y1=\"44\" x2=\"390\" y2=\"86\"/><line x1=\"140\" y1=\"116\" x2=\"85\" y2=\"156\"/><line x1=\"140\" y1=\"116\" x2=\"195\" y2=\"156\"/><line x1=\"390\" y1=\"116\" x2=\"390\" y2=\"156\"/><line x1=\"390\" y1=\"186\" x2=\"325\" y2=\"212\"/><line x1=\"390\" y1=\"186\" x2=\"455\" y2=\"212\"/></g><g font-family=\"Consolas, monospace\" font-size=\"13\" font-weight=\"700\" text-anchor=\"middle\"><rect x=\"238\" y=\"16\" width=\"84\" height=\"28\" rx=\"8\" fill=\"#ea580c\"/><text x=\"280\" y=\"35\" fill=\"#ffffff\">html</text><rect x=\"98\" y=\"86\" width=\"84\" height=\"30\" rx=\"8\" fill=\"#0284c7\"/><text x=\"140\" y=\"106\" fill=\"#ffffff\">head</text><rect x=\"348\" y=\"86\" width=\"84\" height=\"30\" rx=\"8\" fill=\"#0284c7\"/><text x=\"390\" y=\"106\" fill=\"#ffffff\">body</text><rect x=\"42\" y=\"156\" width=\"86\" height=\"30\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"85\" y=\"176\" fill=\"#0c4a6e\">meta</text><rect x=\"152\" y=\"156\" width=\"86\" height=\"30\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\"/><text x=\"195\" y=\"176\" fill=\"#0c4a6e\">title</text><rect x=\"348\" y=\"156\" width=\"84\" height=\"30\" rx=\"8\" fill=\"#ffedd5\" stroke=\"#ea580c\"/><text x=\"390\" y=\"176\" fill=\"#9a3412\">div</text><rect x=\"285\" y=\"212\" width=\"80\" height=\"28\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"325\" y=\"231\" fill=\"#14532d\">h2</text><rect x=\"415\" y=\"212\" width=\"80\" height=\"28\" rx=\"8\" fill=\"#dcfce7\" stroke=\"#16a34a\"/><text x=\"455\" y=\"231\" fill=\"#14532d\">p</text></g></svg>",
    "options": [
      "Phần tử div là con trực tiếp của body, đồng thời là phần tử cha trực tiếp của hai phần tử anh em h2 và `p`.",
      "Phần tử h2 và `p` là hai phần tử con trực tiếp của body, còn div chỉ đóng vai trò phần tử ngang hàng với title.",
      "Phần tử head là cha trực tiếp của cả meta, title và div, còn phần tử body là nút gốc cao nhất của cây.",
      "Phần tử title và div là hai phần tử anh em cùng cha, đều nằm trực tiếp ngay bên dưới phần tử gốc html."
    ],
    "answer": 0,
    "explanation": "Theo sơ đồ cây, nút gốc là html có hai con trực tiếp là head và body; dưới body là con trực tiếp div; dưới div có hai con trực tiếp (anh em của nhau) là h2 và `p`. Nhận định coi h2 và `p` là con trực tiếp của body là sai vì giữa chúng còn phần tử trung gian div. Nhận định coi body là nút gốc hoặc head chứa div đều trái với cấu trúc nhánh trong sơ đồ. Hai phần tử title và div có cha khác nhau (head và body) nên không phải anh em cùng cha.",
    "source": "SGK Tin học 12 (KNTT) - Bài 7: HTML và cấu trúc trang web"
  },
  {
    "id": "t7-008",
    "sub": "cau-truc-html",
    "difficulty": 2,
    "lang": "html",
    "question": "Điểm khác biệt cơ bản nhất về hành vi hiển thị mặc định giữa phần tử khối (block) và phần tử nội tuyến (inline) trong HTML5 là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Phần tử khối chỉ được phép chứa văn bản thuần túy, còn phần tử nội tuyến chỉ dùng để chứa hình ảnh và bảng biểu.",
      "Phần tử khối luôn có đường viền màu đen bao quanh mặc định, còn phần tử nội tuyến luôn hiển thị bằng chữ in nghiêng.",
      "Phần tử khối chỉ có thể khai báo trong phần `<head>`, còn phần tử nội tuyến chỉ được phép khai báo trong phần `<body>`.",
      "Phần tử khối tự xuống dòng mới và chiếm trọn chiều rộng vùng chứa, còn phần tử nội tuyến nằm cùng dòng vừa khít nội dung."
    ],
    "answer": 3,
    "explanation": "Mặc định, phần tử khối (như `<div>`, `<p>`, `<h1>`–`<h6>`, `<ul>`, `<table>`) luôn bắt đầu trên một dòng mới và kéo dài toàn bộ chiều ngang khả dụng của phần tử cha; ngược lại, phần tử nội tuyến (như `<span>`, `<a>`, `<strong>`, `<em>`) nằm nối tiếp trên cùng dòng và chỉ chiếm độ rộng vừa đủ nội dung. Cả hai loại đều nằm trong `<body>`, không có đường viền hay kiểu chữ nghiêng bắt buộc cho mọi thẻ khối/nội tuyến, và phần tử khối có thể chứa nhiều phần tử khác bên trong.",
    "source": "SGK Tin học 12 (KNTT) - Bài 7: HTML và cấu trúc trang web"
  },
  {
    "id": "t7-009",
    "sub": "cau-truc-html",
    "difficulty": 1,
    "lang": "html",
    "question": "Thẻ `<title>` trong phần `<head>` xác định nội dung nào?",
    "code": "",
    "svg": "",
    "options": [
      "Tiêu đề trang hiển thị trên thẻ trình duyệt",
      "Tiêu đề lớn trong phần thân trang",
      "Tên tệp ảnh",
      "Nội dung chân trang"
    ],
    "answer": 0,
    "explanation": "title cung cấp tên trang thường hiển thị trên tab trình duyệt.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-010",
    "sub": "cau-truc-html",
    "difficulty": 1,
    "lang": "html",
    "question": "Thẻ `<title>` trong phần `<head>` xác định nội dung nào?",
    "code": "",
    "svg": "",
    "options": [
      "Tiêu đề trang hiển thị trên thẻ trình duyệt",
      "Tiêu đề lớn trong phần thân trang",
      "Tên tệp ảnh",
      "Nội dung chân trang"
    ],
    "answer": 0,
    "explanation": "title cung cấp tên trang thường hiển thị trên tab trình duyệt.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-011",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 1,
    "lang": "html",
    "question": "Trong hệ thống 6 cấp thẻ tiêu đề mục từ `<h1>` đến `<h6>` của HTML5, phát biểu nào mô tả đúng cả về ngữ nghĩa cấu trúc và cỡ chữ mặc định?",
    "code": "",
    "svg": "",
    "options": [
      "Thẻ `<h6>` là tiêu đề quan trọng nhất với cỡ chữ mặc định lớn nhất, còn `<h1>` là tiêu đề nhỏ nhất ở cấp cuối.",
      "Tất cả các thẻ từ `<h1>` đến `<h6>` đều có cùng cỡ chữ mặc định, chỉ khác nhau ở màu sắc chữ được trình duyệt tô sẵn.",
      "Thẻ `<h1>` biểu thị tiêu đề cấp cao nhất với cỡ chữ mặc định lớn nhất, và cấp độ giảm dần về kích thước tới `<h6>`.",
      "Thẻ `<h1>` chỉ dùng để đặt trong phần `<head>` làm tên trang, còn các thẻ từ `<h2>` đến `<h6>` mới đặt trong `<body>`."
    ],
    "answer": 2,
    "explanation": "Trong HTML, `<h1>` là tiêu đề cấp cao nhất (quan trọng nhất, cỡ chữ mặc định lớn nhất) và giảm dần thứ bậc cũng như kích thước mặc định đến `<h6>`. Cách hiểu coi `<h6>` lớn nhất là bị đảo ngược thứ tự. Các thẻ tiêu đề mặc định khác nhau rõ rệt về cỡ chữ chứ không khác màu chữ. Toàn bộ `<h1>` đến `<h6>` đều là nội dung hiển thị đặt trong `<body>`, không đặt trong `<head>`.",
    "source": "SGK Tin học 12 (KNTT) - Bài 8: Định dạng văn bản"
  },
  {
    "id": "t7-012",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 1,
    "lang": "html",
    "question": "Sự khác biệt trực tiếp giữa ba thẻ `<p>`, `<br>` và `<hr>` khi trình bày nội dung văn bản trên trang web HTML5 là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Thẻ <$p> t$ạo một đoạn văn bản mới có khoảng trống trên dưới, `<br>` ngắt xuống dòng trong cùng đoạn, còn `<hr>` kẻ đường ngang phân tách.",
      "Thẻ <$p> d$ùng để in đậm văn bản, `<br>` dùng để tạo khoảng trống giữa hai từ trên cùng dòng, còn `<hr>` dùng để chèn siêu liên kết.",
      "Thẻ <$p> v$à `<br>` đều là thẻ đơn không cần thẻ đóng, còn `<hr>` là thẻ đôi bắt buộc phải có cặp `<hr>`...`</hr>` để kẻ khung bảng.",
      "Thẻ `<p>` chỉ hiển thị một dòng duy nhất, `<br>` kẻ đường ngang nét đứt, còn `<hr>` căn giữa toàn bộ đoạn văn bản phía sau nó."
    ],
    "answer": 0,
    "explanation": "Thẻ đôi `<p>`...</$p> t$ạo một đoạn văn độc lập kèm lề trống phía trên và dưới; thẻ đơn `<br>` chỉ ép xuống dòng ngay tại vị trí đặt trong cùng một đoạn; thẻ đơn `<hr>` vẽ một đường kẻ ngang phân chia chủ đề nội dung. Thẻ `<p>` không dùng để in đậm hay bị giới hạn một dòng; `<br>` không tạo khoảng trắng ngang hay vẽ đường nét đứt; `<hr>` là thẻ đơn rỗng chứ không phải thẻ đôi hay thẻ căn lề/liên kết.",
    "source": "SGK Tin học 12 (KNTT) - Bài 8: Định dạng văn bản"
  },
  {
    "id": "t7-013",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 1,
    "lang": "html",
    "question": "Khi cần nhấn mạnh nội dung quan trọng trong HTML5, điểm khác nhau về mặt ngữ nghĩa giữa `<strong>`, `<em>` và `<mark>` với `<b>`, <$i> l$à gì?",
    "code": "",
    "svg": "",
    "options": [
      "Các thẻ `<strong>` và `<em>` không làm thay đổi hình thức hiển thị chữ, cò$n <b> v$à <$i> t$ự động phóng to cỡ chữ lên gấp đôi.",
      "Thẻ `<strong>` chỉ dùng cho số học, thẻ `<em>` chỉ dùng cho công thức hóa học, còn `<mark>` dùng để tạo đường gạch ngang xóa chữ.",
      "Các thẻ <$b> v$à `<i>` đã bị xóa bỏ hoàn toàn khỏi HTML5 nên trình duyệt hiện đại sẽ báo lỗi nếu gặp chúng trong mã nguồn.",
      "Thẻ `<strong>` (đậm) và `<em>` (nghiêng) nhấn mạnh ngữ nghĩa, `<mark>` tô nền nổi bật, cò$n <b> v$à `<i>` chủ yếu tạo kiểu chữ trực quan."
    ],
    "answer": 3,
    "explanation": "Trong HTML5, `<strong>` thể hiện nội dung có tầm quan trọng cao (mặc định in đậm), `<em>` biểu thị sự nhấn mạnh giọng điệu (mặc định in nghiêng), `<mark>` đánh dấu tô sáng nền (thường màu vàng), cò$n <b> v$à `<i>` chủ yếu mang ý nghĩa định dạng kiểu chữ mà không truyền tải mức độ nhấn mạnh ngữ nghĩa cho công cụ đọc màn hình. Cả <$b> v$à <$i> v$ẫn hợp lệ trong HTML5; `<strong>` và `<em>` vẫn hiển thị đậm/nghiêng; `<mark>` không tạo gạch ngang xóa chữ.",
    "source": "SGK Tin học 12 (KNTT) - Bài 8: Định dạng văn bản"
  },
  {
    "id": "t7-014",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 1,
    "lang": "html",
    "question": "Để hiển thị đúng công thức hóa học của nước (H₂O) và biểu thức lũy thừa (a² + b²) trên trang web HTML5, đoạn mã nào dưới đây là chính xác?",
    "code": "",
    "svg": "",
    "options": [
      "H`<sup>`2`</sup>`O và `a``<sub>`2`</sub>` + `b``<sub>`2`</sub>`",
      "H`<sub>`2`</sub>`O và `a``<sup>`2`</sup>` + `b``<sup>`2`</sup>`",
      "H`<small>`2`</small>`O và `a``<mark>`2`</mark>` + `b``<mark>`2`</mark>`",
      "H`<em>`2`</em>`O và `a``<strong>`2`</strong>` + `b``<strong>`2`</strong>`"
    ],
    "answer": 1,
    "explanation": "Thẻ `<sub>` (subscript) tạo chỉ số dưới dùng cho công thức hóa học như H`<sub>`2`</sub>`O, còn thẻ `<sup>` (superscript) tạo chỉ số trên dùng cho số mũ như `a``<sup>`2`</sup>` + `b``<sup>`2`</sup>`. Phương án đảo ngược `<sup>` và `<sub>` sẽ khiến H²O có số 2 bay lên trên và a₂ tụt xuống dưới. Thẻ `<small>` chỉ làm chữ nhỏ hơn trên cùng đường cơ sở, `<mark>` tô sáng nền, còn `<em>` và `<strong>` chỉ làm nghiêng hoặc đậm chứ không tạo chỉ số trên/dưới.",
    "source": "SGK Tin học 12 (KNTT) - Bài 8: Định dạng văn bản"
  },
  {
    "id": "t7-015",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 1,
    "lang": "css",
    "question": "Theo chuẩn HTML5 và CSS3 hiện hành, cách viết nào sau đây là chuẩn xác nhất để định dạng một đoạn văn bản dùng phông chữ Arial, cỡ `18px` và in đậm?",
    "code": "",
    "svg": "",
    "options": [
      "`<font face=\"Arial\" size=\"18\" weight=\"bold\">`Nội dung ôn tập`</font>`",
      "`<p font=\"Arial\" size=\"18px\" bold=\"true\">`Nội dung ôn tập`</p>`",
      "`<p style=\"font-family: Arial; font-size: 18px; font-weight: bold;\">`Nội dung ôn tập`</p>`",
      "`<text style=\"font-name: Arial; text-size: 18px; font-style: bold;\">`Nội dung ôn tập`</text>`"
    ],
    "answer": 2,
    "explanation": "HTML5 đã loại bỏ thẻ `<font>` cũ và chuyển toàn bộ việc định dạng phông chữ sang CSS thông qua các thuộc tính chuẩn `font-family`, `font-size` và `font-weight` (như `font-weight`: bold). Cách dùng thẻ `<font>` bị lỗi thời không đúng chuẩn HTML5. Thẻ `<p>` không có các thuộc tính HTML riêng như font, size hay bold. Các tên thuộc tính CSS font-name, text-size hay giá trị `font-style`: bold đều sai cú pháp (`font-style` dùng cho italic/normal, không dùng cho bold).",
    "source": "SGK Tin học 12 (KNTT) - Bài 14: Định dạng văn bản bằng CSS"
  },
  {
    "id": "t7-016",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 1,
    "lang": "html",
    "question": "Khi bổ sung thuộc tính `target=\"_blank\"` vào thẻ siêu liên kế$t <a$ `href=\"https://moet.gov.vn\"` `target=\"_blank\"`>Bộ GD&ĐT`</a>`, trình duyệt sẽ thực hiện hành vi gì khi người dùng nhấp chuột?",
    "code": "",
    "svg": "",
    "options": [
      "Tải trực tiếp tệp trang chủ về thư mục máy tính cá nhân thay vì mở hiển thị trên cửa sổ trình duyệt.",
      "Mở trang web đích ngay trên thẻ (tab) hiện tại và xóa sạch lịch sử của trang web vừa rời đi.",
      "Tạo một siêu liên kết rỗng không dẫn đến địa chỉ nào để giữ chỗ tạm thời trong quá trình thiết kế.",
      "Mở trang web đích trong một thẻ (tab) hoặc cửa sổ trình duyệt mới, đồng thời giữ nguyên trang hiện tại."
    ],
    "answer": 3,
    "explanation": "Giá trị `target=\"_blank\"` yêu cầu trình duyệt mở tài liệu đích ở một thẻ (tab) mới hoặc cửa sổ mới, giúp người dùng không bị thoát khỏi trang hiện tại. Việc tải tệp xuống được gợi ý bằng thuộc tính download chứ không phải `target=\"_blank\"`. Mở đè lên thẻ hiện tại là hành vi mặc định (tương đương `target=\"_self\"`). Liên kết giữ chỗ tạm thường dùng `href=\"#\"` chứ không do `target=\"_blank\"` quy định.",
    "source": "SGK Tin học 12 (KNTT) - Bài 10: Tạo liên kết"
  },
  {
    "id": "t7-017",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 2,
    "lang": "html",
    "question": "Trình duyệt web sẽ hiển thị đoạn mã HTML bên dưới như thế nào trên giao diện (với định dạng CSS mặc định)?",
    "code": "<p>Tin     học\n   lớp\n   12</p>",
    "svg": "",
    "options": [
      "Hiển thị thành một dòng duy nhất \"Tin học lớp 12\" vì nhiều khoảng trắng và dấu xuống dòng liên tiếp bị gộp thành một dấu cách.",
      "Hiển thị đúng 3 dòng riêng biệt tương ứng với vị trí phím Enter trong mã nguồn và giữ nguyên 5 dấu cách giữa \"Tin\" và \"học\".",
      "Hiển thị dính liền không có khoảng trắng thành chuỗi \"Tinhọclớp12\" vì trình duyệt loại bỏ toàn bộ ký tự trắng trong thẻ `<p>`.",
      "Báo lỗi phân tích cú pháp ở dòng thứ hai vì nội dung một đoạn văn bả$n <p> b$ắt buộc phải viết trên cùng một dòng mã nguồn."
    ],
    "answer": 0,
    "explanation": "Theo quy tắc xử lý khoảng trắng của HTML, mọi chuỗi ký tự khoảng trắng, tab và xuống dòng liên tiếp trong mã nguồn thông thường đều được trình duyệt thu gọn thành duy nhất một dấu cách khi hiển thị. Vì thế đoạn mã hiển thị thành \"Tin học lớp 12\" trên một dòng (muốn xuống dòng phải dùng `<br>`). Trình duyệt không giữ nguyên 5 dấu cách hay các phím Enter như trong `<pre>`, cũng không xóa trắng toàn bộ thành dính chữ và hoàn toàn cho phép viết nội dung `<p>` trên nhiều dòng mã nguồn.",
    "source": "SGK Tin học 12 (KNTT) - Bài 8: Định dạng văn bản"
  },
  {
    "id": "t7-018",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 2,
    "lang": "css",
    "question": "Trong khai báo CSS `font-family`: \"Times New Roman\", Georgia, serif;, vì sao lại liệt kê nhiều tên phông chữ ngăn cách bởi dấu phẩy và đặt \"Times New Roman\" trong cặp dấu nháy kép?",
    "code": "",
    "svg": "",
    "options": [
      "Để trình duyệt trộn ngẫu nhiên các chữ cái từ cả ba phông chữ, còn dấu nháy kép dùng để bắt buộc in nghiêng phông đầu tiên.",
      "Để tạo danh sách phông dự phòng theo thứ tự ưu tiên từ trái sang phải; tên phông chứa dấu cách cần đặt trong dấu nháy kép.",
      "Để trình duyệt tự động tải đồng thời ba phông chữ về ổ cứng, còn dấu nháy kép quy định đây là phông chữ không chân.",
      "Để dùng phông đầu tiên cho tiêu đề `<h1>`, phông thứ hai cho `<h2>` và phông cuối cho đoạn văn bản `<p>`."
    ],
    "answer": 1,
    "explanation": "Thuộc tính `font-family` hỗ trợ cơ chế dự phòng (fallback): trình duyệt thử dùng \"Times New Roman\" trước; nếu máy người dùng không cài sẵn thì chuyển sang Georgia; nếu vẫn không có thì dùng phông có chân mặc định (serif). Những tên phông gồm nhiều từ có khoảng trắng như \"Times New Roman\" cần đặt trong dấu nháy kép. CSS không trộn chữ từ nhiều phông, không dùng dấu nháy kép để in nghiêng hay khai báo phông không chân, và cũng không chia từng phông theo từng thẻ tiêu đề.",
    "source": "SGK Tin học 12 (KNTT) - Bài 14: Định dạng văn bản bằng CSS"
  },
  {
    "id": "t7-019",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 2,
    "lang": "css",
    "question": "Đoạn văn bản trong mã HTML kèm CSS nội tuyến sau đây sẽ được hiển thị với kiểu dáng như thế nào?",
    "code": "<p style=\"font-family: Verdana, sans-serif; font-size: 20px; font-weight: bold; font-style: italic;\">Kỳ thi HSG Tin học</p>",
    "svg": "",
    "options": [
      "Phông chữ có chân, cỡ 20px, chữ mảnh bình thường và có đường gạch chân chạy bên dưới dòng chữ.",
      "Phông Verdana (hoặc không chân), cỡ 20px, chỉ in nghiêng mà không in đậm vì `font-style` ghi đè `font-weight`.",
      "Phông Verdana (hoặc không chân), cỡ 20px, chỉ in đậm mà không in nghiêng vì `font-weight` đứng trước `font-style`.",
      "Phông Verdana (hoặc không chân dự phòng), cỡ chữ 20px, đồng thời được in đậm và in nghiêng."
    ],
    "answer": 3,
    "explanation": "Bốn thuộc tính CSS `font-family`, `font-size`, `font-weight` và `font-style` điều khiển các khía cạnh độc lập nhau của phông chữ nên cùng có hiệu lực: chữ dùng phông Verdana (nhóm sans-serif không chân), kích thước 20px, in đậm (bold) và in nghiêng (italic). Hai thuộc tính `font-weight` và `font-style` không hề ghi đè lẫn nhau; ngoài ra không có khai báo `text-decoration`: underline nên không xuất hiện gạch chân.",
    "source": "SGK Tin học 12 (KNTT) - Bài 14: Định dạng văn bản bằng CSS"
  },
  {
    "id": "t7-020",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 2,
    "lang": "html",
    "question": "Khi nào người thiết kế web nên dùng đường dẫn tuyệt đối thay vì đường dẫn tương đối trong thuộc tính `href` của thẻ `<a>`?",
    "code": "",
    "svg": "",
    "options": [
      "Khi liên kết tới một trang HTML khác nằm trong cùng thư mục dự án để trang web chạy được khi chưa có Internet.",
      "Khi tạo liên kết di chuyển nhanh đến một đề mục có gắn thuộc tính `id` nằm ở phần cuối của chính trang web đang mở.",
      "Khi liên kết tới một tài nguyên nằm trên trang web bên ngoài có tên miền khác, bắt buộc kèm giao thức như `https`://...",
      "Khi muốn trình duyệt tự động mở trang đích trong thẻ mới mà không cần viết thêm thuộc tính `target=\"_blank\"`."
    ],
    "answer": 2,
    "explanation": "Đường dẫn tuyệt đối (URL đầy đủ gồm giao thức và tên miền, ví dụ `https`://example.edu.vn/bai1.html) dùng khi trỏ tới tài nguyên ở website ngoài. Với các trang trong cùng dự án web, nên dùng đường dẫn tương đối để dễ di chuyển thư mục và chạy ngoại tuyến. Liên kết trong cùng trang dùng ký hiệu `#id`. Đường dẫn tuyệt đối không tự động mở thẻ mới nếu thiếu `target=\"_blank\"`.",
    "source": "SGK Tin học 12 (KNTT) - Bài 10: Tạo liên kết"
  },
  {
    "id": "t7-021",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 2,
    "lang": "html",
    "question": "Thư mục dự án web chứa tệp index.html và thư mục con pages (bên trong pages có tệp lienhe.html). Trong tệp index.html, thẻ siêu liên kết nào sau đây dẫn đúng tới tệp lienhe.html?",
    "code": "website/\n├── index.html\n└── pages/\n    └── lienhe.html",
    "svg": "",
    "options": [
      "`<a href=\"../pages/lienhe.html\">`Liên hệ`</a>`",
      "`<a href=\"./pages/lienhe.html\">`Liên hệ`</a>`",
      "`<a href=\"lienhe.html\">`Liên hệ`</a>`",
      "`<a href=\"pages/../index.html\">`Liên hệ`</a>`"
    ],
    "answer": 1,
    "explanation": "Tệp index.html nằm ở thư mục website/, còn lienhe.html nằm trong thư mục con pages/ ngay tại đó, nên đường dẫn tương đối chính xác là ./pages/lienhe.html (hoặc pages/lienhe.html), trong đó ./ chỉ thư mục hiện hành. Ký hiệu ../pages/lienhe.html lại đi lùi lên thư mục cha của website/ nên sai đường dẫn. Viết mỗi lienhe.html sẽ tìm trực tiếp ở website/ nên không thấy tệp. Đường dẫn pages/../index.html quay ngược lại chính index.html.",
    "source": "SGK Tin học 12 (KNTT) - Bài 10: Tạo liên kết"
  },
  {
    "id": "t7-022",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 2,
    "lang": "html",
    "question": "Cho cây thư mục dự án web như dưới đây. Từ tệp bai8.html nằm trong thư mục baihoc/html/, đường dẫn tương đối nào giúp liên kết ngược về trang chủ index.html ở thư mục gốc website/?",
    "code": "website/\n├── index.html\n└── baihoc/\n    └── html/\n        └── bai8.html",
    "svg": "",
    "options": [
      "`<a href=\"../../index.html\">`Về trang chủ`</a>`",
      "`<a href=\"../index.html\">`Về trang chủ`</a>`",
      "`<a href=\"./index.html\">`Về trang chủ`</a>`",
      "`<a href=\"baihoc/html/index.html\">`Về trang chủ`</a>`"
    ],
    "answer": 0,
    "explanation": "Từ baihoc/html/bai8.html cần lùi 1 cấp bằng ../ để lên thư mục baihoc/, rồi lùi thêm 1 cấp nữa bằng ../ để lên thư mục gốc website/ nơi chứa index.html, do đó đường dẫn đúng là ../../index.html. Đường dẫn ../index.html chỉ lên tới baihoc/ nên thiếu một cấp. Đường dẫn ./index.html chỉ tìm ngay trong baihoc/html/. Đường dẫn baihoc/html/index.html lại đi sâu thêm hai cấp con nữa nên hoàn toàn sai.",
    "source": "SGK Tin học 12 (KNTT) - Bài 10: Tạo liên kết"
  },
  {
    "id": "t7-023",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 2,
    "lang": "html",
    "question": "Để người dùng nhấp vào mục lục ở đầu trang web thì trình duyệt tự động cuộn xuống đúng tiêu đề \"Phần 2: Bài tập thực hành\" nằm ở cuối cùng trang đó, cách viết HTML nào dưới đây là đúng?",
    "code": "",
    "svg": "",
    "options": [
      "Mục lục viế$t <a$ `href=\"phan2\"`>Phần 2</$a> v$à tiêu đề đích viết `<h2 name=\"phan2\">`Phần 2: Bài tập thực hành`</h2>`.",
      "Mục lục viế$t <a$ `href=\"\u0000FMT4\u0000\"`>Phần 2</$a> v$à tiêu đề đích viết `<h2 class=\"phan2\">`Phần 2: Bài tập thực hành`</h2>`.",
      "Mục lục viế$t <a$ `id=\"phan2\"`>Phần 2</$a> v$à tiêu đề đích viết `<h2 href=\"#phan2\">`Phần 2: Bài tập thực hành`</h2>`.",
      "Mục lục viế$t <a$ `href=\"\u0000FMT4\u0000\"`>Phần 2</$a> v$à tiêu đề đích viết `<h2 id=\"phan2\">`Phần 2: Bài tập thực hành`</h2>`."
    ],
    "answer": 3,
    "explanation": "Liên kết nội trang (anchor link) trong HTML5 sử dụng thuộc tính `id=\"phan2\"` để đánh dấu phần tử đích, còn thẻ liên kết đặt dấu thăng trước tên định danh là `href=\"\u0000FMT2\u0000\"`. Viết `href=\"phan2\"` không có dấu # sẽ khiến trình duyệt tìm tệp tên phan2. Dấu chấm `.phan2` và thuộc tính `class` dùng trong CSS chứ không dùng làm đích liên kết nội trang. Việc hoán đổi thuộc tính `id` và `href` giữa thẻ <$a> v$à `<h2>` là sai hoàn toàn cú pháp HTML.",
    "source": "SGK Tin học 12 (KNTT) - Bài 10: Tạo liên kết"
  },
  {
    "id": "t7-024",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 2,
    "lang": "html",
    "question": "Khi trình bày danh sách trên trang web HTML5, nhận định nào sau đây là đúng về mối quan hệ giữa các thẻ `<ol>`, `<ul>` và `<li>`?",
    "code": "",
    "svg": "",
    "options": [
      "Thẻ `<ol>` tạo danh sách đánh dấu chấm tròn, thẻ `<ul>` tạo danh sách đánh số thứ tự, và mỗi mục đặt trong thẻ `<p>`.",
      "Thẻ `<ol>` tạo danh sách có thứ tự, thẻ `<ul>` tạo danh sách không thứ tự, và từng mục con bên trong đều đặt trong cặp thẻ `<li>`.",
      "Thẻ `<li>` có thể tự động đánh số thứ tự mà không cần đặt trong `<ol>` hay `<ul>`, chỉ cần thêm thuộc tính `list=\"number\"`.",
      "Thẻ `<ol>` chỉ cho phép chứa tối đa 9 mục `<li>`, còn khi cần nhiều mục hơn người viết bắt buộc phải chuyển sang dùng thẻ `<ul>`."
    ],
    "answer": 1,
    "explanation": "Trong HTML, `<ol>` (ordered list) tạo danh sách có thứ tự (số, chữ cái, số La Mã), `<ul>` (unordered list) tạo danh sách không thứ tự (dấu đầu dòng), và các mục con của cả hai loại danh sách đều khai báo bằng `<li>` (list item). Phương án đầu bị đảo ngược ý nghĩa giữa `<ol>` và `<ul>` đồng thời dùng sai `<p>` thay cho `<li>`. Thẻ `<li>` cần nằm trong thẻ danh sách cha (`<ol>`/`<ul>`) và không có thuộc tính `list=\"number\"`. Cả `<ol>` và `<ul>` đều không giới hạn tối đa 9 mục.",
    "source": "SGK Tin học 12 (KNTT) - Bài 9: Tạo danh sách, bảng"
  },
  {
    "id": "t7-025",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 2,
    "lang": "html",
    "question": "Đoạn mã HTML tạo danh sách có thứ tự dưới đây sẽ hiển thị các ký hiệu đầu mục lần lượt là gì trên trình duyệt?",
    "code": "<ol type=\"A\" start=\"3\">\n  <li>Tổ 1</li>\n  <li>Tổ 2</li>\n  <li>Tổ 3</li>\n</ol>",
    "svg": "",
    "options": [
      "1., 2., 3. vì thuộc tính `start=\"3\"` bị bỏ qua khi đã khai báo thuộc tính `type=\"A\"`.",
      "`A`., B., C. vì thuộc tính `start` chỉ có tác dụng khi `type` nhận giá trị mặc định là số \"1\".",
      "C., D., E. vì `type=\"A\"` chọn chữ cái in hoa và `start=\"3\"` bắt đầu từ chữ cái thứ 3 là C.",
      "3A., 4A., 5A. vì trình duyệt ghép trực tiếp giá trị số của `start` với ký tự của `type`."
    ],
    "answer": 2,
    "explanation": "Trong thẻ `<ol>`, thuộc tính `type=\"A\"` quy định đánh thứ tự bằng chữ cái in hoa (`A`, B, C, D...), còn thuộc tính `start` luôn nhận một số nguyên cho biết vị trí bắt đầu đếm (`start=\"3\"` ứng với ký tự thứ ba là C). Do đó ba mục hiển thị là C., D., E. Thuộc tính `start` hoạt động với mọi giá trị hợp lệ của `type` (1, `a`, `A`, `i`, I), không bị bỏ qua và cũng không ghép chuỗi kiểu 3A., 4A.",
    "source": "SGK Tin học 12 (KNTT) - Bài 9: Tạo danh sách, bảng"
  },
  {
    "id": "t7-026",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 2,
    "lang": "html",
    "question": "Bộ ba thẻ `<dl>`, `<dt>` và `<dd>` trong đoạn mã HTML sau đây được dùng để biểu diễn loại cấu trúc nào trên trang web?",
    "code": "<dl>\n  <dt>HTML</dt>\n  <dd>Ngôn ngữ đánh dấu siêu văn bản dùng tạo cấu trúc trang web.</dd>\n  <dt>CSS</dt>\n  <dd>Ngôn ngữ định kiểu quy định màu sắc, phông chữ và bố cục.</dd>\n</dl>",
    "svg": "",
    "options": [
      "Danh sách mô tả gồm khối `<dl>`, tên thuật ngữ trong `<dt>` và nội dung giải thích thụt lề trong `<dd>`.",
      "Bảng dữ liệu hai cột trong đó `<dl>` là khung bảng, `<dt>` là cột tiêu đề bên trái và `<dd>` là hàng chân bảng.",
      "Danh sách liên kết ngoài trong đó `<dt>` tự động biến thành siêu liên kết còn `<dd>` hiển thị khi di chuột.",
      "Danh sách đánh số tự động theo hai cấp, trong đó `<dt>` đánh số 1, 2 còn `<dd>` đánh số 1.1, 2.1."
    ],
    "answer": 0,
    "explanation": "Trong HTML5, `<dl>` (description list) tạo danh sách mô tả, `<dt>` (description term) chứa tên khái niệm/thuật ngữ và `<dd>` (description details) chứa phần giải thích thường được trình duyệt tự động thụt lề vào trong. Bộ thẻ này không tạo bảng dữ liệu (đó là `<table>`/`<tr>`/`<td>`), không tự tạo siêu liên kết hay tooltip, và cũng không tự đánh số thứ tự hai cấp.",
    "source": "SGK Tin học 12 (KNTT) - Bài 9: Tạo danh sách, bảng"
  },
  {
    "id": "t7-027",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 1,
    "lang": "html",
    "question": "Thẻ `<a href=\"bai.html\">` dùng để tạo thành phần nào?",
    "code": "",
    "svg": "",
    "options": [
      "Liên kết tới tài nguyên được chỉ ra bởi `href`",
      "Một hàng trong bảng",
      "Một tiêu đề cấp một",
      "Một ô nhập liệu"
    ],
    "answer": 0,
    "explanation": "Thẻ `a` tạo siêu liên kết; `href` chỉ địa chỉ đích.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-028",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 1,
    "lang": "html",
    "question": "Thẻ `<a href=\"bai.html\">` dùng để tạo thành phần nào?",
    "code": "",
    "svg": "",
    "options": [
      "Liên kết tới tài nguyên được chỉ ra bởi `href`",
      "Một hàng trong bảng",
      "Một tiêu đề cấp một",
      "Một ô nhập liệu"
    ],
    "answer": 0,
    "explanation": "Thẻ `a` tạo siêu liên kết; `href` chỉ địa chỉ đích.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-029",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 1,
    "lang": "html",
    "question": "Thẻ `<a href=\"bai.html\">` dùng để tạo thành phần nào?",
    "code": "",
    "svg": "",
    "options": [
      "Liên kết tới tài nguyên được chỉ ra bởi `href`",
      "Một hàng trong bảng",
      "Một tiêu đề cấp một",
      "Một ô nhập liệu"
    ],
    "answer": 0,
    "explanation": "Thẻ `a` tạo siêu liên kết; `href` chỉ địa chỉ đích.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-030",
    "sub": "van-ban-lien-ket-danh-sach",
    "difficulty": 1,
    "lang": "html",
    "question": "Thẻ `<a href=\"bai.html\">` dùng để tạo thành phần nào?",
    "code": "",
    "svg": "",
    "options": [
      "Liên kết tới tài nguyên được chỉ ra bởi `href`",
      "Một hàng trong bảng",
      "Một tiêu đề cấp một",
      "Một ô nhập liệu"
    ],
    "answer": 0,
    "explanation": "Thẻ `a` tạo siêu liên kết; `href` chỉ địa chỉ đích.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-031",
    "sub": "da-phuong-tien",
    "difficulty": 1,
    "lang": "html",
    "question": "Khi chèn ảnh bằng thẻ `<img src=\"logo.png\" alt=\"Biểu trưng trường THPT\">`, thuộc tính `alt` có vai trò thiết thực nào sau đây?",
    "code": "",
    "svg": "",
    "options": [
      "Tự động tạo đường viền bóng đổ xung quanh bức ảnh và căn giữa ảnh vào chính giữa trang web.",
      "Chỉ định đường dẫn ảnh dự phòng thứ hai để trình duyệt tự tải nếu ảnh chính có dung lượng quá lớn.",
      "Hiển thị văn bản thay thế khi ảnh không tải được và cung cấp mô tả cho trình đọc màn hình hỗ trợ người khiếm thị.",
      "Tự động nén dung lượng tệp ảnh trước khi hiển thị để tăng tốc độ tải trang trên kết nối mạng chậm."
    ],
    "answer": 2,
    "explanation": "Thuộc tính `alt` (alternative text) cung cấp chuỗi mô tả bằng chữ cho hình ảnh: trình duyệt sẽ hiển thị văn bản này nếu ảnh bị lỗi đường dẫn hoặc không tải được, đồng thời phần mềm đọc màn hình đọc nội dung `alt` cho người khiếm thị. Thuộc tính `alt` không tạo viền bóng đổ (việc đó dùng CSS), không khai báo đường dẫn tệp ảnh thay thế và không có chức năng nén tệp ảnh.",
    "source": "SGK Tin học 12 (KNTT) - Bài 11: Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web"
  },
  {
    "id": "t7-032",
    "sub": "da-phuong-tien",
    "difficulty": 1,
    "lang": "html",
    "question": "Trong thẻ `<audio>` và `<video>` của HTML5, việc bổ sung thuộc tính controls mang lại tác dụng trực tiếp nào cho người truy cập trang web?",
    "code": "",
    "svg": "",
    "options": [
      "Ép tệp âm thanh hoặc video luôn phát lặp lại vô hạn ngay cả khi người dùng đã chuyển sang trang web khác.",
      "Hiển thị thanh điều khiển mặc định của trình duyệt gồm các nút phát, tạm dừng, tua thời gian và chỉnh âm lượng.",
      "Cho phép người dùng chỉnh sửa cắt ghép nội dung video hoặc ghi âm giọng nói trực tiếp vào tệp gốc trên máy chủ.",
      "Tự động chuyển đổi tệp âm thanh MP3 sang định dạng video MP4 để tương thích với mọi loại trình duyệt."
    ],
    "answer": 1,
    "explanation": "Thuộc tính boolean controls yêu cầu trình duyệt hiển thị bộ nút điều khiển đa phương tiện chuẩn (phát/tạm dừng, thanh tiến trình, âm lượng, toàn màn hình với video). Việc phát lặp lại do thuộc tính loop đảm nhiệm chứ không phải controls. Thuộc tính controls chỉ phục vụ phát lại chứ không chỉnh sửa tệp gốc trên máy chủ và cũng không chuyển đổi định dạng tệp.",
    "source": "SGK Tin học 12 (KNTT) - Bài 11: Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web"
  },
  {
    "id": "t7-033",
    "sub": "da-phuong-tien",
    "difficulty": 1,
    "lang": "html",
    "question": "Một học sinh muốn chèn bức ảnh truong.jpg nằm cùng thư mục với tệp HTML vào trang web. Cách viết thẻ `<img>` nào sau đây là đúng cú pháp chuẩn HTML5?",
    "code": "",
    "svg": "",
    "options": [
      "`<img href=\"truong.jpg\" alt=\"Cổng trường\">``</img>``",
      "`<image src=\"truong.jpg\" alt=\"Cổng trường\">`",
      "`<img link=\"truong.jpg\" title=\"Cổng trường\">`",
      "`<img src=\"truong.jpg\" alt=\"Cổng trường\">`"
    ],
    "answer": 3,
    "explanation": "Thẻ chèn ảnh chuẩn HTML5 là thẻ đơn rỗng `<img>` sử dụng thuộc tính `src` để chỉ định đường dẫn nguồn ảnh và `alt` để mô tả thay thế. Thẻ `<img>` không dùng thuộc tính `href` hay link (`href` dùng cho <$a> v$à `<link>`) và không có thẻ đóng `</img>`. Tên thẻ `<image>` không phải là tên thẻ chèn ảnh hợp lệ trong tài liệu HTML chuẩn.",
    "source": "SGK Tin học 12 (KNTT) - Bài 11: Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web"
  },
  {
    "id": "t7-034",
    "sub": "da-phuong-tien",
    "difficulty": 2,
    "lang": "html",
    "question": "Một bức ảnh gốc có kích thước 800×400 pixel (rộng 800px, cao 400px). Nếu chèn bằng thẻ `<img src=\"san_truong.jpg\" alt=\"Sân trường\" width=\"400\">` mà KHÔNG khai báo thuộc tính `height`, ảnh sẽ hiển thị với kích thước bao nhiêu?",
    "code": "",
    "svg": "",
    "options": [
      "Rộng 400px và cao 200px vì trình duyệt tự động tính chiều cao theo đúng tỉ lệ khung hình gốc của ảnh.",
      "Rộng 400px và cao 400px vì chiều cao vẫn giữ nguyên kích thước gốc khiến bức ảnh bị bóp méo theo chiều ngang.",
      "Rộng 800px và cao 400px vì trình duyệt bỏ qua thuộc tính `width` khi lập trình viên không ghi kèm thuộc tính `height`.",
      "Rộng 400px và cao 0px khiến bức ảnh bị ẩn hoàn toàn khỏi giao diện cho tới khi khai báo đủ cả hai chiều."
    ],
    "answer": 0,
    "explanation": "Khi chỉ thiết lập một kích thước (`width=\"400\"`) trên thẻ `<img>` và để trống chiều còn lại, trình duyệt tự động tính chiều cao theo đúng tỉ lệ khung hình gốc (800:400 = 2:1, nên `width` 400px kéo theo `height` 200px), giúp ảnh không bị méo. Trình duyệt không giữ `height` ở 400px gây biến dạng, không bỏ qua `width` khi thiếu `height` và cũng không đặt `height` bằng 0px.",
    "source": "SGK Tin học 12 (KNTT) - Bài 11: Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web"
  },
  {
    "id": "t7-035",
    "sub": "da-phuong-tien",
    "difficulty": 2,
    "lang": "html",
    "question": "Trong đoạn mã chèn video HTML5 sau đây, vì sao người thiết kế lại đặt hai thẻ `<source>` khác định dạng cùng một dòng văn bản ở cuối bên trong cặp thẻ `<video>`...`</video>`?",
    "code": "<video width=\"480\" controls>\n  <source src=\"baigiang.mp4\" type=\"video/mp4\">\n  <source src=\"baigiang.webm\" type=\"video/webm\">\n  Trình duyệt của bạn không hỗ trợ phát thẻ video HTML5.\n</video>",
    "svg": "",
    "options": [
      "Để trình duyệt phát đồng thời hai video cạnh nhau và hiển thị dòng văn bản làm phụ đề chạy phía dưới màn hình.",
      "Để trình duyệt phát xong tệp baigiang.mp4 rồi tự động chuyển sang phát nối tiếp tệp baigiang.webm như danh sách phát.",
      "Để trình duyệt chọn phát định dạng đầu tiên mà nó hỗ trợ; dòng văn bản chỉ hiển thị nếu trình duyệt không hỗ trợ thẻ `<video>`.",
      "Để bắt buộc người dùng chọn một trong hai định dạng trước khi tải về, còn dòng văn bản là tiêu đề mặc định của khung video."
    ],
    "answer": 2,
    "explanation": "Nhiều thẻ `<source>` bên trong `<video>` cung cấp các nguồn thay thế cho cùng một nội dung ở các định dạng khác nhau: trình duyệt duyệt từ trên xuống và phát nguồn đầu tiên nó hỗ trợ; chuỗi văn bản nằm trong `<video>`...`</video>` là nội dung dự phòng chỉ hiện ra ở các trình duyệt quá cũ không hiểu thẻ `<video>`. Các thẻ `<source>` không tạo danh sách phát nối tiếp, không phát song song hai màn hình và dòng chữ cuối không phải phụ đề hay tiêu đề khung.",
    "source": "SGK Tin học 12 (KNTT) - Bài 11: Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web"
  },
  {
    "id": "t7-036",
    "sub": "da-phuong-tien",
    "difficulty": 2,
    "lang": "html",
    "question": "Thuộc tính `poster=\"anh_bia.jpg\"` khi được thêm vào thẻ `<video controls poster=\"anh_bia.jpg\">` có chức năng gì?",
    "code": "",
    "svg": "",
    "options": [
      "Đặt hình ảnh anh_bia.jpg làm hình nền xuyên suốt toàn bộ trang web mỗi khi video đang ở trạng thái phát.",
      "Hiển thị hình ảnh anh_bia.jpg làm ảnh bìa đại diện trong khung video trước khi video được tải xong hoặc người dùng bấm phát.",
      "Tự động đóng dấu bản quyền (watermark) hình ảnh anh_bia.jpg vào góc trên bên phải mọi khung hình của video.",
      "Thay thế hoàn toàn nội dung video bằng ảnh tĩnh anh_bia.jpg khi người dùng truy cập trang web trên điện thoại."
    ],
    "answer": 1,
    "explanation": "Thuộc tính poster chỉ định một tệp hình ảnh đại diện (thumbnail/ảnh bìa) hiển thị trong khung phát của thẻ `<video>` trong lúc chờ tải hoặc trước khi người dùng nhấn nút phát. Thuộc tính này không đặt nền cho toàn trang web, không chèn watermark đè lên các khung hình đang chạy và không biến video thành ảnh tĩnh trên thiết bị di động.",
    "source": "SGK Tin học 12 (KNTT) - Bài 11: Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web"
  },
  {
    "id": "t7-037",
    "sub": "da-phuong-tien",
    "difficulty": 2,
    "lang": "html",
    "question": "Khi khai báo thẻ `<audio src=\"nhacnen.mp3\" controls loop muted>``</audio>``, hai thuộc tính loop và muted lần lượt quy định hành vi gì?",
    "code": "",
    "svg": "",
    "options": [
      "loop làm chậm tốc độ phát xuống một nửa, còn muted ẩn hoàn toàn thanh điều khiển âm thanh khỏi trang web.",
      "loop cho phép tua nhanh từng đoạn 10 giây, còn muted khóa chặt âm lượng khiến người dùng không thể mở tiếng lại.",
      "loop phát ngẫu nhiên các tệp MP3 trong thư mục, còn muted tự động giảm âm lượng xuống mức 50% khi bắt đầu.",
      "loop tự động phát lặp lại từ đầu khi bản nhạc kết thúc, còn muted tắt tiếng ban đầu khi bắt đầu tải bản nhạc."
    ],
    "answer": 3,
    "explanation": "Thuộc tính boolean loop khiến âm thanh/video tự quay lại từ đầu để phát lặp lại mỗi khi chạy hết thời lượng; thuộc tính muted đặt trạng thái âm thanh mặc định là tắt tiếng (người dùng vẫn có thể bật lại qua thanh controls). Hai thuộc tính này không điều chỉnh tốc độ phát hay bước tua, không ẩn thanh controls, không khóa vĩnh viễn nút bật tiếng và cũng không phát ngẫu nhiên các tệp khác.",
    "source": "SGK Tin học 12 (KNTT) - Bài 11: Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web"
  },
  {
    "id": "t7-038",
    "sub": "da-phuong-tien",
    "difficulty": 2,
    "lang": "html",
    "question": "Một học sinh chèn âm thanh vào trang web bằng dòng mã bên dưới nhưng khi mở trên trình duyệt lại không thấy bất kỳ thanh phát nhạc nào xuất hiện và cũng không nghe thấy tiếng. Nguyên nhân chính xác nhất là gì?",
    "code": "<audio src=\"quoc_ca.mp3\"></audio>",
    "svg": "",
    "options": [
      "Thẻ `<audio>` thiếu thuộc tính controls nên trình duyệt không vẽ thanh điều khiển phát, và cũng không có cơ chế tự phát.",
      "Thẻ `<audio>` bắt buộc không được dùng thuộc tính `src` trực tiếp mà chỉ được phép đặt đường dẫn trong thẻ `<source>`.",
      "Định dạng tệp âm thanh `.mp3` không được hỗ trợ trong chuẩn HTML5 nên trình duyệt tự động ẩn toàn bộ phần tử `<audio>`.",
      "Thẻ `<audio>` là phần tử rỗng không có thẻ đóng; việc viết thêm thẻ đóng `</audio>` làm trình duyệt hủy bỏ phần tử này."
    ],
    "answer": 0,
    "explanation": "Theo đặc tả HTML5, nếu thẻ `<audio>` không có thuộc tính controls thì trình duyệt không hiển thị giao diện điều khiển nào trên màn hình, và nếu không tự phát thì người dùng không có nút để bấm nghe. Thẻ `<audio>` hoàn toàn chấp nhận dùng trực tiếp thuộc tính `src` (bên cạnh cách dùng thẻ con `<source>`), định dạng MP3 được hỗ trợ rộng rãi trong HTML5, và `<audio>`...`</audio>` là cặp thẻ đôi bắt buộc có thẻ đóng.",
    "source": "SGK Tin học 12 (KNTT) - Bài 11: Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web"
  },
  {
    "id": "t7-039",
    "sub": "da-phuong-tien",
    "difficulty": 1,
    "lang": "html",
    "question": "Thuộc tính `alt` của thẻ `<img>` thường cung cấp nội dung gì?",
    "code": "",
    "svg": "",
    "options": [
      "Văn bản thay thế mô tả ảnh",
      "Địa chỉ của video",
      "Màu nền của ảnh",
      "Kích thước tệp ảnh"
    ],
    "answer": 0,
    "explanation": "`alt` mô tả nội dung ảnh khi ảnh không hiển thị và hỗ trợ khả năng tiếp cận.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-040",
    "sub": "da-phuong-tien",
    "difficulty": 1,
    "lang": "html",
    "question": "Thuộc tính `alt` của thẻ `<img>` thường cung cấp nội dung gì?",
    "code": "",
    "svg": "",
    "options": [
      "Văn bản thay thế mô tả ảnh",
      "Địa chỉ của video",
      "Màu nền của ảnh",
      "Kích thước tệp ảnh"
    ],
    "answer": 0,
    "explanation": "`alt` mô tả nội dung ảnh khi ảnh không hiển thị và hỗ trợ khả năng tiếp cận.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-041",
    "sub": "bang-iframe",
    "difficulty": 1,
    "lang": "html",
    "question": "Khi tạo bảng trong HTML5, điểm khác nhau giữa thẻ `<th>` và thẻ `<td>` đặt bên trong một hàng `<tr>` là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Thẻ `<th>` tạo ô tiêu đề của cột hoặc hàng (mặc định in đậm và căn giữa), còn thẻ `<td>` tạo ô dữ liệu thông thường (chữ thường, căn trái).",
      "Thẻ `<th>` dùng để tạo một hàng mới theo chiều ngang của bảng, còn thẻ `<td>` dùng để tạo đường viền xung quanh toàn bộ bảng.",
      "Thẻ `<th>` chỉ được phép chứa các con số thống kê, còn thẻ `<td>` chỉ được phép chứa chữ cái và không thể chèn hình ảnh.",
      "Thẻ `<th>` tự động gộp toàn bộ các cột trên cùng một hàng, còn thẻ `<td>` chỉ chiếm đúng một nửa chiều rộng của ô bảng."
    ],
    "answer": 0,
    "explanation": "Bên trong mỗi hàng `<tr>`, thẻ `<th>` (table header) biểu diễn ô tiêu đề với kiểu mặc định của trình duyệt là chữ in đậm và căn giữa, còn thẻ `<td>` (table data) chứa dữ liệu bình thường với chữ thường và căn trái. Tạo hàng mới là vai trò của `<tr>` chứ không phải `<th>`. Cả `<th>` và `<td>` đều có thể chứa chữ, số hay hình ảnh, và `<th>` không tự động gộp cột nếu không có thuộc tính colspan.",
    "source": "SGK Tin học 12 (KNTT) - Bài 9: Tạo danh sách, bảng"
  },
  {
    "id": "t7-042",
    "sub": "bang-iframe",
    "difficulty": 1,
    "lang": "html",
    "question": "Thẻ `<caption>` khi sử dụng trong bảng `<table>` có công dụng gì và nên được đặt ở vị trí nào theo đúng chuẩn HTML5?",
    "code": "",
    "svg": "",
    "options": [
      "Dùng để tạo dòng ghi chú bản quyền ở cuối trang web và đặt ngay bên ngoài sau thẻ đóng `</table>`.",
      "Dùng để tạo hàng tổng cộng ở cuối bảng dữ liệu và bắt buộc đặt bên trong cặp thẻ `<tr>` cuối cùng.",
      "Dùng để đặt tiêu đề mô tả cho toàn bộ bảng và cần đặt ngay sau thẻ mở `<table>` trước các hàng `<tr>`.",
      "Dùng để đặt tên cho từng ô dữ liệu nhỏ trong bảng và có thể viết lặp lại nhiều lần bên trong mỗi thẻ `<td>`."
    ],
    "answer": 2,
    "explanation": "Thẻ `<caption>` khai báo tiêu đề chung cho toàn bộ bảng dữ liệu (mặc định hiển thị căn giữa phía trên bảng) và theo chuẩn HTML5 phải đặt làm phần tử con đầu tiên ngay sau thẻ mở `<table>`. Đặt `<caption>` ngoài `</table>`, trong `<tr>` cuối hay lặp lại trong `<td>` đều sai cấu trúc bảng chuẩn.",
    "source": "SGK Tin học 12 (KNTT) - Bài 9: Tạo danh sách, bảng"
  },
  {
    "id": "t7-043",
    "sub": "bang-iframe",
    "difficulty": 1,
    "lang": "html",
    "question": "Để nhúng một trang web khác hoặc bản đồ trực tuyến vào một khung hiển thị ngay bên trong trang web hiện tại theo đúng chuẩn HTML5, phát biểu nào sau đây là đúng?",
    "code": "",
    "svg": "",
    "options": [
      "Phải dùng cặp thẻ `<frameset>` và `<frame>` chia cửa sổ trình duyệt vì HTML5 không còn hỗ trợ nhúng khung nội tuyến.",
      "Dùng cặp thẻ `<iframe src=\"...\" width=\"...\" height=\"...\" title=\"...\">``</iframe>`; các thẻ `<frame>` và `<frameset>`` đã bị loại bỏ khỏi HTML5.",
      "Dùng thẻ đơn `<iframe href=\"...\">` không cần thẻ đóng và chỉ nhúng được các tệp HTML nằm cùng thư mục máy cục bộ.",
      "Dùng thẻ `<embed-page>` đặt bên trong phần `<head>` để trình duyệt tự vẽ khung nhúng ở góc trên bên phải trang."
    ],
    "answer": 1,
    "explanation": "Trong HTML5, khung nội tuyến được tạo bằng cặp thẻ đôi `<iframe src=\"...\" width=\"...\" height=\"...\" title=\"...\">``</iframe>`, còn các thẻ `<frame>` và `<frameset>` của HTML4 đã lỗi thời và bị loại bỏ. Thẻ `<iframe>` sử dụng thuộc tính `src` (không phải `href`), bắt buộc có thẻ đóng `</iframe>`, có thể nhúng cả tài nguyên cục bộ lẫn địa chỉ ngoài, và không tồn tại thẻ `<embed-page>` đặt trong `<head>``.",
    "source": "SGK Tin học 12 (KNTT) - Bài 11: Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web"
  },
  {
    "id": "t7-044",
    "sub": "bang-iframe",
    "difficulty": 1,
    "lang": "html",
    "question": "Trong bảng HTML, thẻ `<tr>` dùng để tạo thành phần nào?",
    "code": "",
    "svg": "",
    "options": [
      "Một hàng của bảng",
      "Một ô dữ liệu",
      "Một liên kết",
      "Một biểu mẫu"
    ],
    "answer": 0,
    "explanation": "`<tr>` bao quanh các ô của một hàng trong bảng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-045",
    "sub": "bang-iframe",
    "difficulty": 1,
    "lang": "html",
    "question": "Trong bảng HTML, thẻ `<tr>` dùng để tạo thành phần nào?",
    "code": "",
    "svg": "",
    "options": [
      "Một hàng của bảng",
      "Một ô dữ liệu",
      "Một liên kết",
      "Một biểu mẫu"
    ],
    "answer": 0,
    "explanation": "`<tr>` bao quanh các ô của một hàng trong bảng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-046",
    "sub": "bang-iframe",
    "difficulty": 1,
    "lang": "html",
    "question": "Trong bảng HTML, thẻ `<tr>` dùng để tạo thành phần nào?",
    "code": "",
    "svg": "",
    "options": [
      "Một hàng của bảng",
      "Một ô dữ liệu",
      "Một liên kết",
      "Một biểu mẫu"
    ],
    "answer": 0,
    "explanation": "`<tr>` bao quanh các ô của một hàng trong bảng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-047",
    "sub": "bang-iframe",
    "difficulty": 1,
    "lang": "html",
    "question": "Trong bảng HTML, thẻ `<tr>` dùng để tạo thành phần nào?",
    "code": "",
    "svg": "",
    "options": [
      "Một hàng của bảng",
      "Một ô dữ liệu",
      "Một liên kết",
      "Một biểu mẫu"
    ],
    "answer": 0,
    "explanation": "`<tr>` bao quanh các ô của một hàng trong bảng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-048",
    "sub": "bang-iframe",
    "difficulty": 1,
    "lang": "html",
    "question": "Trong bảng HTML, thẻ `<tr>` dùng để tạo thành phần nào?",
    "code": "",
    "svg": "",
    "options": [
      "Một hàng của bảng",
      "Một ô dữ liệu",
      "Một liên kết",
      "Một biểu mẫu"
    ],
    "answer": 0,
    "explanation": "`<tr>` bao quanh các ô của một hàng trong bảng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-049",
    "sub": "bang-iframe",
    "difficulty": 1,
    "lang": "html",
    "question": "Trong bảng HTML, thẻ `<tr>` dùng để tạo thành phần nào?",
    "code": "",
    "svg": "",
    "options": [
      "Một hàng của bảng",
      "Một ô dữ liệu",
      "Một liên kết",
      "Một biểu mẫu"
    ],
    "answer": 0,
    "explanation": "`<tr>` bao quanh các ô của một hàng trong bảng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-050",
    "sub": "bang-iframe",
    "difficulty": 1,
    "lang": "html",
    "question": "Trong bảng HTML, thẻ `<tr>` dùng để tạo thành phần nào?",
    "code": "",
    "svg": "",
    "options": [
      "Một hàng của bảng",
      "Một ô dữ liệu",
      "Một liên kết",
      "Một biểu mẫu"
    ],
    "answer": 0,
    "explanation": "`<tr>` bao quanh các ô của một hàng trong bảng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-051",
    "sub": "bieu-mau",
    "difficulty": 1,
    "lang": "html",
    "question": "Trong phần tử `<form action=\"xuly.php\" method=\"POST\">`, hai thuộc tính action và method lần lượt xác định thông tin gì?",
    "code": "",
    "svg": "",
    "options": [
      "action quy định màu nền của toàn bộ biểu mẫu, còn method quy định phông chữ của các nút bấm gửi đi.",
      "action xác định tên tệp ảnh minh họa cho biểu mẫu, còn method xác định số lượng ô nhập liệu tối đa được phép tạo.",
      "action quy định hành động xóa trắng các ô sau khi nhập, còn method chọn ngôn ngữ hiển thị thông báo lỗi trên trang.",
      "action chỉ định địa chỉ đích tiếp nhận dữ liệu khi gửi biểu mẫu, còn method quy định phương thức gửi dữ liệu (như GET hoặc POST)."
    ],
    "answer": 3,
    "explanation": "Trên thẻ `<form>`, thuộc tính action khai báo URL đích (chương trình phía máy chủ) sẽ nhận và xử lý dữ liệu biểu mẫu, còn thuộc tính method quy định giao thức/phương thức gửi dữ liệu HTTP (phổ biến là GET hoặc POST). Hai thuộc tính này không điều khiển màu nền, phông chữ, hình ảnh minh họa, số lượng ô nhập hay xóa trắng nội dung.",
    "source": "SGK Tin học 12 (KNTT) - Bài 12: Tạo biểu mẫu"
  },
  {
    "id": "t7-052",
    "sub": "bieu-mau",
    "difficulty": 1,
    "lang": "html",
    "question": "Điểm khác biệt trực quan rõ rệt nhất khi người dùng gõ ký tự vào ô `<input type=\"password\">` so với ô `<input type=\"text\">` là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Ô `type=\"password\"` tự động chuyển toàn bộ chữ thường sang chữ in hoa và không cho phép nhập chữ số.",
      "Ô `type=\"password\"` che ẩn các ký tự gõ vào bằng dấu chấm tròn hoặc dấu hoa thị để tránh người bên cạnh nhìn thấy.",
      "Ô `type=\"password\"` tự động mã hóa mạnh dữ liệu bằng khóa công khai ngay trên bàn phím trước khi hiện dấu chấm.",
      "Ô `type=\"password\"` cho phép nhập văn bản nhiều dòng có thanh cuộn dọc, còn `type=\"text\"` chỉ nhập một dòng."
    ],
    "answer": 1,
    "explanation": "Ô nhập `<input type=\"password\">` che mặt ký tự hiển thị trên màn hình thành các dấu chấm tròn hoặc dấu sao (*) nhằm hạn chế bị nhìn trộm trực tiếp (để bảo mật truyền tải thực sự vẫn cần giao thức HTTPS và `method=\"POST\"`). Kiểu password vẫn nhập được cả chữ thường, chữ hoa lẫn chữ số, không tự mã hóa khóa công khai tại bàn phím và chỉ nhập một dòng chứ không tạo vùng nhiều dòng như `<textarea>`.",
    "source": "SGK Tin học 12 (KNTT) - Bài 12: Tạo biểu mẫu"
  },
  {
    "id": "t7-053",
    "sub": "bieu-mau",
    "difficulty": 1,
    "lang": "html",
    "question": "Bên trong một thẻ `<form>`, sự khác biệt về hành vi khi người dùng nhấn nút `<input type=\"submit\">` so với nút `<input type=\"reset\">` là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Nút `type=\"submit\"` gửi dữ liệu biểu mẫu tới địa chỉ ở thuộc tính action, còn nút `type=\"reset\"` khôi phục các ô về giá trị mặc định ban đầu.",
      "Nút `type=\"submit\"` lưu tạm dữ liệu vào máy tính người dùng, còn nút `type=\"reset\"` tải lại toàn bộ trang web từ máy chủ.",
      "Nút `type=\"submit\"` chỉ dùng cho biểu mẫu `method=\"POST\"`, còn nút `type=\"reset\"` chỉ dùng cho biểu mẫu `method=\"GET\"`.",
      "Nút `type=\"submit\"` xóa sạch dữ liệu đã nhập trên màn hình, còn nút `type=\"reset\"` mở cửa sổ in biểu mẫu ra máy in."
    ],
    "answer": 0,
    "explanation": "Nút `type=\"submit\"` thực hiện xác thực cơ bản và gửi dữ liệu của biểu mẫu tới địa chỉ đích trong action, còn nút `type=\"reset\"` đưa toàn bộ điều khiển trong biểu mẫu quay về trạng thái/giá trị mặc định lúc mới mở trang (không gửi dữ liệu đi và không tải lại cả trang). Cả hai loại nút đều dùng được với cả GET lẫn POST, và reset không dùng để in tài liệu.",
    "source": "SGK Tin học 12 (KNTT) - Bài 12: Tạo biểu mẫu"
  },
  {
    "id": "t7-054",
    "sub": "bieu-mau",
    "difficulty": 1,
    "lang": "html",
    "question": "Khi thiết kế biểu mẫu đăng ký câu lạc bộ, trường hợp nào sau đây phân biệt đúng cách chọn giữa `<input type=\"radio\">` và `<input type=\"checkbox\">`?",
    "code": "",
    "svg": "",
    "options": [
      "Dùng `type=\"radio\"` khi cho phép chọn nhiều sở thích cùng lúc, và dùng `type=\"checkbox\"` khi chỉ cho chọn một khối lớp duy nhất.",
      "Dùng `type=\"radio\"` khi cần nhập câu trả lời tự do bằng chữ, và dùng `type=\"checkbox\"` khi cần chọn ngày tháng năm sinh.",
      "Dùng `type=\"radio\"` khi người dùng chỉ được chọn duy nhất một phương án trong nhóm, và dùng `type=\"checkbox\"` khi được chọn nhiều phương án.",
      "Dùng `type=\"radio\"` và `type=\"checkbox\"` hoàn toàn thay thế được cho nhau vì chúng chỉ khác nhau ở hình tròn và hình vuông."
    ],
    "answer": 2,
    "explanation": "Nút chọn radio (`type=\"radio\"`) dùng cho lựa chọn loại trừ (chỉ chọn 1 phương án trong cùng nhóm, ví dụ giới tính hoặc khối lớp), còn hộp kiểm checkbox (`type=\"checkbox\"`) dùng khi người dùng có thể chọn không, một hoặc nhiều phương án độc lập (ví dụ các môn thể thao yêu thích). Hai loại này khác nhau căn bản về hành vi chọn chứ không chỉ khác hình tròn/vuông, và đều không dùng để nhập chữ tự do hay chọn ngày.",
    "source": "SGK Tin học 12 (KNTT) - Bài 12: Tạo biểu mẫu"
  },
  {
    "id": "t7-055",
    "sub": "bieu-mau",
    "difficulty": 1,
    "lang": "html",
    "question": "Để tạo vùng nhập \"Ý kiến góp ý\" cho phép học sinh viết nhiều đoạn văn dài trên nhiều dòng trong biểu mẫu HTML5, thẻ nào là lựa chọn phù hợp nhất?",
    "code": "",
    "svg": "",
    "options": [
      "`<input type=\"text\" rows=\"4\" cols=\"40\">`",
      "`<input type=\"multiline\" size=\"40\">`",
      "`<p content=\"input\" lines=\"4\">``</p>``",
      "`<textarea name=\"gopy\" rows=\"4\" cols=\"40\">``</textarea>``"
    ],
    "answer": 3,
    "explanation": "HTML5 cung cấp thẻ đôi `<textarea rows=\"...\" cols=\"...\">``</textarea>` chuyên dùng để nhập văn bản nhiều dòng (như ghi chú, địa chỉ chi tiết, góp ý). Thẻ `<input type=\"text\">` chỉ nhập trên một dòng đơn và không hỗ trợ thuộc tính `rows`/`cols`. Trong HTML5 không tồn tại `type=\"multiline\"` hay thuộc tính `content=\"input\"` trên thẻ `<p>``.",
    "source": "SGK Tin học 12 (KNTT) - Bài 12: Tạo biểu mẫu"
  },
  {
    "id": "t7-056",
    "sub": "bieu-mau",
    "difficulty": 2,
    "lang": "html",
    "question": "Trong đoạn mã biểu mẫu dưới đây, việc gán thuộc tính `for=\"email_hs\"` trên thẻ `<label>` trùng khớp với thuộc tính `id=\"email_hs\"` trên thẻ `<input>` mang lại lợi ích gì?",
    "code": "<label for=\"email_hs\">Địa chỉ thư điện tử:</label>\n<input type=\"email\" id=\"email_hs\" name=\"email\">",
    "svg": "",
    "options": [
      "Tự động điền sẵn địa chỉ thư điện tử của máy tính vào ô nhập ngay khi vừa mở trang web.",
      "Gắn kết nhãn với ô nhập liệu: khi nhấp vào dòng chữ nhãn, con trỏ tự đặt vào ô nhập và trình đọc màn hình đọc đúng tên trường.",
      "Bắt buộc người dùng phải nhập đúng định dạng chữ hoa mới cho phép gửi dữ liệu biểu mẫu lên máy chủ.",
      "Ẩn dòng chữ \"Địa chỉ thư điện tử:\" vào bên trong ô nhập như một dòng gợi ý mờ tương tự thuộc tính placeholder."
    ],
    "answer": 1,
    "explanation": "Liên kết `<label for=\"...\">` với `<input id=\"...\">` tạo mối quan hệ ngữ nghĩa trực tiếp giữa nhãn và điều khiển nhập: nhấp chuột vào chữ nhãn sẽ tự kích hoạt (focus/chọn) điều khiển tương ứng, đồng thời hỗ trợ công nghệ trợ năng đọc đúng mô tả của ô nhập. Việc gắn label không tự điền email, không ép nhập chữ hoa và không biến nhãn thành chữ gợi ý mờ placeholder bên trong ô.",
    "source": "SGK Tin học 12 (KNTT) - Bài 12: Tạo biểu mẫu"
  },
  {
    "id": "t7-057",
    "sub": "bieu-mau",
    "difficulty": 2,
    "lang": "html",
    "question": "Để ba nút chọn `<input type=\"radio\">` biểu diễn ba khối lớp 10, 11, 12 chỉ cho phép chọn duy nhất một khối và gửi đúng giá trị khối được chọn về máy chủ, điều kiện nào về thuộc tính name và value là đúng?",
    "code": "",
    "svg": "",
    "options": [
      "Cả ba nút có giá trị name khác nhau để tránh trùng tên, và có chung một giá trị `value=\"khoi\"` để gom nhóm.",
      "Cả ba nút có cùng giá trị `id=\"khoi\"` và không cần khai báo thuộc tính name hay value vì trình duyệt lấy chữ bên cạnh.",
      "Cả ba nút phải có cùng giá trị thuộc tính name (ví dụ `name=\"khoi\"`) và mỗi nút mang một giá trị value riêng biệt (10, 11, 12).",
      "Chỉ cần đặt cả ba nút nằm cạnh nhau trong cùng một thẻ `<p>`, còn giá trị name và value có thể để trống hoàn toàn."
    ],
    "answer": 2,
    "explanation": "Trình duyệt gom các nút radio thành một nhóm loại trừ lẫn nhau dựa trên việc chúng có CÙNG thuộc tính name (như `name=\"khoi\"`); đồng thời mỗi nút cần một giá trị value khác nhau (\"10\", \"11\", \"12\") để máy chủ biết người dùng chọn phương án nào. Nếu khác name thì chọn được cùng lúc nhiều nút; `id` không được trùng nhau trên cùng trang và không thay thế cho name; đặt chung trong `<p>` không tự gom nhóm radio.",
    "source": "SGK Tin học 12 (KNTT) - Bài 12: Tạo biểu mẫu"
  },
  {
    "id": "t7-058",
    "sub": "bieu-mau",
    "difficulty": 2,
    "lang": "html",
    "question": "Khi so sánh hai phương thức gửi dữ liệu biểu mẫu `method=\"GET\"` và `method=\"POST\"`, nhận định nào sau đây phản ánh đúng bản chất và tình huống áp dụng của từng phương thức?",
    "code": "",
    "svg": "",
    "options": [
      "GET gắn dữ liệu trực tiếp lên cuối địa chỉ URL (phù hợp ô tìm kiếm, lọc dữ liệu), còn POST gửi dữ liệu trong thân yêu cầu HTTP (phù hợp đăng nhập, dữ liệu dài hoặc nhạy cảm).",
      "GET gửi dữ liệu ẩn trong thân yêu cầu HTTP nên an toàn hơn cho biểu mẫu mật khẩu, còn POST hiển thị toàn bộ dữ liệu công khai trên thanh địa chỉ URL.",
      "GET chỉ gửi được dữ liệu kiểu số nguyên và ngày tháng, còn POST chỉ gửi được dữ liệu văn bản tiếng Việt từ thẻ `<textarea>`.",
      "GET và POST có cơ chế truyền dữ liệu giống hệt nhau trên mạng, chỉ khác ở chỗ GET yêu cầu nhấn Enter còn POST yêu cầu nhấn nút submit."
    ],
    "answer": 0,
    "explanation": "Phương thức GET đính kèm các cặp tên=giá_trị trực tiếp vào sau dấu ? trên thanh địa chỉ URL (dễ lưu dấu trang, phù hợp tìm kiếm/tra cứu nhưng lộ thông tin và giới hạn độ dài), còn POST đóng gói dữ liệu trong phần thân (body) của yêu cầu HTTP nên phù hợp cho biểu mẫu đăng nhập, đăng ký hoặc dữ liệu lớn. Phương án thứ hai bị đảo ngược hoàn toàn giữa GET và POST; cả hai đều gửi được dữ liệu dạng chuỗi bất kể kiểu nhập và đều gửi khi submit.",
    "source": "SGK Tin học 12 (KNTT) - Bài 12: Tạo biểu mẫu"
  },
  {
    "id": "t7-059",
    "sub": "bieu-mau",
    "difficulty": 2,
    "lang": "html",
    "question": "Trong biểu mẫu đăng ký dự thi sau đây, cặp thẻ `<fieldset>` và `<legend>` có vai trò gì đối với giao diện và cấu trúc biểu mẫu?",
    "code": "<form>\n  <fieldset>\n    <legend>Thông tin thí sinh</legend>\n    <label for=\"ten\">Họ tên:</label>\n    <input type=\"text\" id=\"ten\" name=\"ten\">\n  </fieldset>\n</form>",
    "svg": "",
    "options": [
      "Tạo một danh sách thả xuống có tiêu đề \"Thông tin thí sinh\" để người dùng chọn một họ tên có sẵn.",
      "Bắt buộc người dùng phải điền đủ mọi ô nhập nằm trong `<fieldset>` mà không cần thêm thuộc tính required.",
      "Tạo một khung nội tuyến nhúng trang web khác vào bên trong biểu mẫu tương tự như thẻ `<iframe>`.",
      "Gom nhóm các điều khiển liên quan thành một khung viền riêng với tiêu đề \"Thông tin thí sinh\" nằm trên đường viền khung."
    ],
    "answer": 3,
    "explanation": "Thẻ `<fieldset>` nhóm các trường nhập có liên quan về mặt nội dung và mặc định vẽ một đường viền bao quanh, còn thẻ `<legend>` đặt tiêu đề ngắn gọn cho nhóm đó ngay trên cạnh trên của đường viền. Cặp thẻ này không tạo danh sách thả xuống (`<select>`/`<option>`), không thay thế chức năng bắt buộc nhập của required và không phải khung nhúng trang web `<iframe>`.",
    "source": "SGK Tin học 12 (KNTT) - Bài 12: Tạo biểu mẫu"
  },
  {
    "id": "t7-060",
    "sub": "bieu-mau",
    "difficulty": 2,
    "lang": "html",
    "question": "Với đoạn mã tạo danh sách thả xuống bên dưới, mục nào được hiển thị sẵn khi vừa mở trang và giá trị thực tế gửi lên máy chủ nếu người dùng giữ nguyên lựa chọn đó là gì?",
    "code": "<select name=\"mon\">\n  <option value=\"toan\">Toán học</option>\n  <option value=\"tin\" selected>Tin học</option>\n  <option value=\"ly\">Vật lí</option>\n</select>",
    "svg": "",
    "options": [
      "Hiển thị sẵn \"Toán học\" vì là mục đầu tiên, và gửi cặp dữ liệu mon=Toán học lên máy chủ.",
      "Hiển thị sẵn \"Tin học\" nhờ thuộc tính selected, và gửi cặp dữ liệu `mon=tin` theo thuộc tính value.",
      "Hiển thị sẵn \"Tin học\" nhưng không gửi dữ liệu gì vì danh sách thả xuống chỉ gửi khi người dùng tự nhấp đổi mục.",
      "Hiển thị sẵn \"Vật lí\" và gửi cả ba giá trị toan, tin, ly lên máy chủ vì thiếu thuộc tính single trên thẻ `<select>`."
    ],
    "answer": 1,
    "explanation": "Thuộc tính selected trên thẻ `<option>` thứ hai đặt \"Tin học\" làm lựa chọn mặc định khi mở trang; khi gửi biểu mẫu, trình duyệt gửi cặp `name=value` tương ứng là `mon=tin` (lấy theo thuộc tính `value=\"tin\"`, không phải nhãn hiển thị). Nếu người dùng giữ nguyên lựa chọn mặc định thì dữ liệu vẫn được gửi bình thường. Mặc định `<select>` chỉ cho chọn một mục duy nhất (không có thuộc tính single).",
    "source": "SGK Tin học 12 (KNTT) - Bài 12: Tạo biểu mẫu"
  },
  {
    "id": "t7-061",
    "sub": "bieu-mau",
    "difficulty": 2,
    "lang": "html",
    "question": "Nhóm giá trị thuộc tính `type` nào của thẻ `<input>` trong HTML5 tương ứng đúng lần lượt với các nhu cầu: chọn ngày sinh, nhập tuổi dạng số, nhập địa chỉ email và tải tệp đính kèm?",
    "code": "",
    "svg": "",
    "options": [
      "`type=\"date\"`, `type=\"number\"`, `type=\"email\"`, `type=\"file\"`",
      "`type=\"calendar\"`, `type=\"int\"`, `type=\"mail\"`, `type=\"upload\"`",
      "`type=\"day\"`, `type=\"digit\"`, `type=\"email\"`, `type=\"document\"`",
      "`type=\"date\"`, `type=\"numeric\"`, `type=\"address\"`, `type=\"file\"`"
    ],
    "answer": 0,
    "explanation": "Các kiểu `<input>` chuyên biệt chuẩn HTML5 tương ứng là `type=\"date\"` (bộ chọn lịch ngày tháng), `type=\"number\"` (nhập giá trị số), `type=\"email\"` (kiểm tra cú pháp thư điện tử) và `type=\"file\"` (mở hộp thoại chọn tệp từ thiết bị). Các giá trị như calendar, `int`, mail, upload, day, digit, document, numeric hay address đều không phải tên giá trị chuẩn của thuộc tính `type` trong HTML5.",
    "source": "SGK Tin học 12 (KNTT) - Bài 12: Tạo biểu mẫu"
  },
  {
    "id": "t7-062",
    "sub": "bieu-mau",
    "difficulty": 2,
    "lang": "html",
    "question": "Khi thiết kế một ô nhập họ tên `<input type=\"text\" name=\"hoten\" placeholder=\"Nhập họ và tên\" required>`, phát biểu nào sau đây phân biệt đúng vai trò của placeholder và required?",
    "code": "",
    "svg": "",
    "options": [
      "placeholder điền sẵn giá trị gửi lên máy chủ nếu bỏ trống, còn required tự động điền chữ in hoa cho ô nhập.",
      "placeholder khóa ô nhập ở chế độ chỉ đọc không cho sửa, còn required giới hạn độ dài tối đa 20 ký tự.",
      "placeholder đặt tiêu đề nằm phía bên trái ô nhập như `<label>`, còn required ẩn ký tự nhập thành dấu chấm.",
      "placeholder hiển thị gợi ý mờ bên trong ô và biến mất khi gõ (không gửi làm dữ liệu), còn required bắt buộc phải nhập trước khi gửi."
    ],
    "answer": 3,
    "explanation": "Thuộc tính placeholder chỉ hiển thị dòng chữ hướng dẫn mờ bên trong ô khi ô đang trống và KHÔNG được gửi đi như giá trị nhập liệu (khác với thuộc tính value); còn thuộc tính boolean required ngăn biểu mẫu gửi đi nếu người dùng để trống ô đó. Thuộc tính placeholder không khóa chỉ đọc (đó là readonly), không thay thế `<label>`, còn required không đổi chữ hoa, không giới hạn 20 ký tự (maxlength) và không che mật khẩu.",
    "source": "SGK Tin học 12 (KNTT) - Bài 12: Tạo biểu mẫu"
  },
  {
    "id": "t7-063",
    "sub": "bieu-mau",
    "difficulty": 1,
    "lang": "html",
    "question": "Thẻ `<label>` trong biểu mẫu có tác dụng chính nào?",
    "code": "",
    "svg": "",
    "options": [
      "Tạo nhãn mô tả cho điều khiển nhập liệu",
      "Gửi dữ liệu lên máy chủ",
      "Tạo bảng dữ liệu",
      "Chèn video"
    ],
    "answer": 0,
    "explanation": "Nhãn giúp người dùng biết ý nghĩa của trường nhập liệu.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-064",
    "sub": "bieu-mau",
    "difficulty": 1,
    "lang": "html",
    "question": "Thẻ `<label>` trong biểu mẫu có tác dụng chính nào?",
    "code": "",
    "svg": "",
    "options": [
      "Tạo nhãn mô tả cho điều khiển nhập liệu",
      "Gửi dữ liệu lên máy chủ",
      "Tạo bảng dữ liệu",
      "Chèn video"
    ],
    "answer": 0,
    "explanation": "Nhãn giúp người dùng biết ý nghĩa của trường nhập liệu.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-065",
    "sub": "bieu-mau",
    "difficulty": 1,
    "lang": "html",
    "question": "Thẻ `<label>` trong biểu mẫu có tác dụng chính nào?",
    "code": "",
    "svg": "",
    "options": [
      "Tạo nhãn mô tả cho điều khiển nhập liệu",
      "Gửi dữ liệu lên máy chủ",
      "Tạo bảng dữ liệu",
      "Chèn video"
    ],
    "answer": 0,
    "explanation": "Nhãn giúp người dùng biết ý nghĩa của trường nhập liệu.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-066",
    "sub": "thuoc-tinh-css",
    "difficulty": 1,
    "lang": "css",
    "question": "Ba cách nhúng CSS chuẩn vào trang web HTML5 (nội tuyến Inline, trong trang Internal, ngoài trang External) tương ứng với cú pháp nào sau đây?",
    "code": "",
    "svg": "",
    "options": [
      "Inline dùng thẻ `<style>` ở `<head>`; Internal dùng thẻ `<link>`; External dùng thuộc tính `style=\"...\"` trên thẻ.",
      "Inline dùng thẻ `<css>`; Internal dùng thẻ `<script src=\"...\">`; External dùng thuộc tính `class=\"...\"` trên thẻ.",
      "Inline dùng thuộc tính `css=\"...\"` trên thẻ; Internal dùng thẻ `<link>`; External dùng cặp thẻ `<style>`...`</style>`.",
      "Inline dùng thuộc tính `style=\"...\"` ngay trên thẻ HTML; Internal dùng thẻ `<style>` trong `<head>`; External dùng `<link rel=\"stylesheet\" href=\"...\">`."
    ],
    "answer": 3,
    "explanation": "Ba phương pháp nhúng CSS chuẩn gồm: Inline CSS viết trực tiếp trong thuộc tính `style=\"...\"` của thẻ HTML; Internal CSS viết các quy tắc trong cặp thẻ `<style>`...`</style>` (thường đặt ở `<head>`); External CSS viết ở tệp `.css` riêng và liên kết bằng thẻ `<link rel=\"stylesheet\" href=\"style.css\">` trong `<head>`. Các phương án khác đảo lộn vị trí ba cách hoặc dùng các tên thẻ/thuộc tính không tồn tại như `<css>`, `css=\"...\"`, hay nhầm sang thẻ `<script>` của JavaScript.",
    "source": "SGK Tin học 12 (KNTT) - Bài 13: Khái niệm, vai trò của CSS"
  },
  {
    "id": "t7-067",
    "sub": "thuoc-tinh-css",
    "difficulty": 1,
    "lang": "css",
    "question": "Khi định dạng một tiêu đề bằng quy tắc CSS h1 { `color`: white; `background-color`: navy; }, tiêu đề đó sẽ hiển thị màu sắc như thế nào?",
    "code": "",
    "svg": "",
    "options": [
      "Chữ màu xanh đậm (navy) nằm trên nền màu trắng (white) với đường viền màu trắng.",
      "Chữ màu trắng (white) hiển thị nổi bật trên vùng nền màu xanh đậm (navy).",
      "Toàn bộ trang web chuyển sang màu xanh đậm, còn riêng khung tiêu đề `<h1>` chuyển thành màu trắng.",
      "Chỉ đổi màu đường viền thành xanh đậm vì muốn đổi màu chữ phải dùng thuộc tính font-`color`."
    ],
    "answer": 1,
    "explanation": "Trong CSS, thuộc tính `color` quy định màu của chữ (tiền cảnh), còn thuộc tính `background-color` quy định màu nền của chính phần tử được chọn (ở đây là `<h1>`). Vì vậy tiêu đề `<h1>` có chữ màu trắng trên nền màu xanh navy. Thuộc tính `color` và `background-color` không đảo ngược ý nghĩa cho nhau, quy tắc trên `<h1>` không tô nền toàn bộ trang `<body>`, và CSS không có thuộc tính font-`color`.",
    "source": "SGK Tin học 12 (KNTT) - Bài 15: Tạo màu cho chữ và nền"
  },
  {
    "id": "t7-068",
    "sub": "thuoc-tinh-css",
    "difficulty": 1,
    "lang": "css",
    "question": "Hai thuộc tính CSS `text-align` và `text-decoration` lần lượt đảm nhiệm vai trò định dạng văn bản nào sau đây?",
    "code": "",
    "svg": "",
    "options": [
      "`text-align` chọn kiểu phông chữ có chân hay không chân, còn `text-decoration` chỉnh độ đậm nhạt của nét chữ.",
      "`text-align` đặt khoảng cách giữa các đoạn văn bản, còn `text-decoration` tô màu nền nổi bật cho dòng chữ.",
      "`text-align` căn lề ngang văn bản (left, center, right), còn `text-decoration` tạo hoặc bỏ đường kẻ trang trí chữ.",
      "`text-align` chỉnh kích thước chiều rộng khung văn bản, còn `text-decoration` tạo khung viền bốn cạnh cho đoạn văn."
    ],
    "answer": 2,
    "explanation": "Thuộc tính `text-align` dùng để căn lề ngang văn bản bên trong phần tử khối (trái, giữa, phải, căn đều hai bên), còn `text-decoration` quản lý đường gạch chân (underline), gạch ngang giữa chữ (line-through), gạch trên (overline) hoặc bỏ đường gạch (none). Các chức năng chọn phông, độ đậm, màu nền hay chiều rộng khung thuộc về `font-family`, `font-weight`, `background-color`, `width` và `border`.",
    "source": "SGK Tin học 12 (KNTT) - Bài 14: Định dạng văn bản bằng CSS"
  },
  {
    "id": "t7-069",
    "sub": "thuoc-tinh-css",
    "difficulty": 2,
    "lang": "css",
    "question": "Khi xây dựng một website trường học gồm 30 trang HTML có chung giao diện, vì sao cách dùng CSS ngoài (External CSS qua thẻ `<link>`) được ưu tiên hơn nhiều so với CSS nội tuyến (Inline) hay CSS trong trang (Internal)?",
    "code": "",
    "svg": "",
    "options": [
      "Tách biệt hoàn toàn nội dung HTML khỏi định dạng, chỉ cần sửa một tệp `.css` duy nhất là đồng bộ giao diện cho cả 30 trang.",
      "Chỉ có External CSS mới cho phép sử dụng các thuộc tính như `color`, `border`, `padding` và bộ chọn lớp `.class`.",
      "External CSS có độ ưu tiên mặc định cao hơn cả Inline CSS nên không bao giờ bị ghi đè bởi mã viết trong HTML.",
      "External CSS giúp trình duyệt tự động sinh ra cấu trúc thẻ HTML cho 29 trang còn lại mà không cần viết mã HTML."
    ],
    "answer": 0,
    "explanation": "Ưu điểm cốt lõi của External CSS là tách riêng cấu trúc nội dung (`.html`) và hình thức trình bày (`.css`): toàn bộ 30 trang cùng liên kết tới một tệp `.css`, nên khi cần đổi màu chủ đạo hay phông chữ chỉ cần sửa một chỗ duy nhất thay vì sửa thủ công từng trang. Các thuộc tính và bộ chọn đều dùng được trong Internal CSS; độ ưu tiên của Inline CSS cao hơn External CSS; và CSS chỉ định kiểu chứ không tự sinh nội dung HTML.",
    "source": "SGK Tin học 12 (KNTT) - Bài 13: Khái niệm, vai trò của CSS"
  },
  {
    "id": "t7-070",
    "sub": "thuoc-tinh-css",
    "difficulty": 2,
    "lang": "css",
    "question": "Khai báo rút gọn `border`: 2px dashed blue; đặt trên một thẻ `<div>` sẽ tạo ra đường viền có đặc điểm như thế nào?",
    "code": "div {\n  width: 300px;\n  height: 120px;\n  border: 2px dashed blue;\n}",
    "svg": "",
    "options": [
      "Đường viền nét liền dày 2px màu xanh dương, chỉ vẽ ở cạnh trên và cạnh dưới của khối `<div>`.",
      "Đường viền chấm tròn dày 2px màu xanh dương, vẽ cách mép khối `<div>` ra ngoài đúng 2px.",
      "Đường viền nét đứt màu đen vì CSS không cho phép viết gộp độ dày, kiểu nét và màu trên cùng một dòng `border`.",
      "Đường viền nét đứt đoạn (dashed) dày 2px, màu xanh dương (blue) bao quanh cả bốn cạnh của khối `<div>`."
    ],
    "answer": 3,
    "explanation": "Thuộc tính viết tắt `border` nhận ba thành phần: độ dày (2px), kiểu đường nét (dashed là nét đứt, khác với solid là nét liền và dotted là chấm tròn) và màu sắc (blue), áp dụng đều cho cả bốn cạnh của phần tử. Khai báo viết gộp trên một dòng là hoàn toàn chuẩn cú pháp CSS và viền bao quanh sát vùng `padding` của bốn cạnh chứ không chỉ cạnh trên dưới.",
    "source": "SGK Tin học 12 (KNTT) - Bài 16: Định dạng khung"
  },
  {
    "id": "t7-071",
    "sub": "thuoc-tinh-css",
    "difficulty": 2,
    "lang": "css",
    "question": "Quan sát sơ đồ minh họa mô hình khoảng cách cơ bản của một phần tử khung HTML/CSS dưới đây. Hai vùng (1) và (2) lần lượt tương ứng với hai thuộc tính CSS nào?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 540 215\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ Margin Border Padding Nội dung\"><rect x=\"25\" y=\"12\" width=\"490\" height=\"190\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><rect x=\"80\" y=\"46\" width=\"380\" height=\"122\" rx=\"6\" fill=\"#fed7aa\" stroke=\"#0f172a\" stroke-width=\"4\"/><rect x=\"135\" y=\"80\" width=\"270\" height=\"54\" rx=\"4\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.5\"/><g font-family=\"Segoe UI, Arial, sans-serif\" text-anchor=\"middle\" fill=\"#0f172a\"><text x=\"270\" y=\"34\" font-size=\"14\" font-weight=\"700\" fill=\"#92400e\">Vùng (1): Khoảng trống bên ngoài đường viền</text><text x=\"270\" y=\"69\" font-size=\"14\" font-weight=\"700\" fill=\"#9a3412\">Vùng (2): Khoảng đệm giữa nội dung và viền</text><text x=\"270\" y=\"112\" font-size=\"15\" font-weight=\"700\" fill=\"#1e3a8a\">Nội dung (Content)</text><text x=\"462\" y=\"186\" font-size=\"12\" font-weight=\"600\" fill=\"#334155\">Viền đen đậm = Border</text></g></svg>",
    "options": [
      "Vùng (1) là `padding`, còn vùng (2) là `margin`.",
      "Vùng (1) là `margin`, còn vùng (2) là `padding`.",
      "Vùng (1) là `width`, còn vùng (2) là `height`.",
      "Vùng (1) là `border`, còn vùng (2) là `background-color`."
    ],
    "answer": 1,
    "explanation": "Trong mô hình khung CSS cơ bản từ ngoài vào trong là: `margin` (lề ngoài — vùng (1) ngăn cách phần tử với các phần tử xung quanh) → `border` (đường viền đen đậm) → `padding` (khoảng đệm trong — vùng (2) nằm giữa đường viền và nội dung) → nội dung (content). Các phương án đảo ngược `padding`/`margin` hoặc gán `width`/`height`/`border`/`background-color` đều không khớp với vị trí hai vùng trên sơ đồ.",
    "source": "SGK Tin học 12 (KNTT) - Bài 16: Định dạng khung"
  },
  {
    "id": "t7-072",
    "sub": "thuoc-tinh-css",
    "difficulty": 2,
    "lang": "css",
    "question": "Khi thiết kế thanh điều hướng gồm các thẻ siêu liên kết `<a>`, quy tắc CSS `a` { `text-decoration`: none; } thường được viết nhằm mục đích gì?",
    "code": "",
    "svg": "",
    "options": [
      "Loại bỏ đường gạch chân mặc định của các siêu liên kết để giao diện thanh điều hướng gọn gàng hơn.",
      "Vô hiệu hóa hoàn toàn khả năng nhấp chuột chuyển trang của thẻ `<a>` trên toàn bộ trang web.",
      "Ẩn toàn bộ văn bản bên trong thẻ `<a>` khỏi màn hình để chỉ giữ lại biểu tượng hình ảnh.",
      "Xóa bỏ màu chữ xanh dương mặc định và tự động chuyển màu chữ liên kết sang màu đen."
    ],
    "answer": 0,
    "explanation": "Trình duyệt mặc định hiển thị đường gạch chân dưới mọi thẻ `<a>`; khai báo `text-decoration`: none; xóa bỏ đường gạch chân đó trong khi vẫn giữ nguyên chức năng nhấp chuột chuyển trang. Quy tắc này không vô hiệu hóa liên kết, không ẩn chữ (ẩn là `display`: none) và không tự đổi màu chữ mặc định (muốn đổi màu chữ cần khai báo thêm thuộc tính `color`).",
    "source": "SGK Tin học 12 (KNTT) - Bài 14: Định dạng văn bản bằng CSS"
  },
  {
    "id": "t7-073",
    "sub": "thuoc-tinh-css",
    "difficulty": 2,
    "lang": "css",
    "question": "Với quy tắc CSS `.hop` { `margin`: 12px 24px; `padding`: 8px `16px` 4px 10px; }, giá trị lề ngoài (`margin`) và khoảng đệm (`padding`) được trình duyệt áp dụng cho bốn phía theo thứ tự nào?",
    "code": "",
    "svg": "",
    "options": [
      "`margin` trái–phải 12px, trên–dưới 24px; còn `padding` lần lượt theo thứ tự trái, phải, trên, dưới.",
      "`margin` trên 12px, phải 24px, còn dưới và trái tự động bằng 0px; `padding` chỉ áp dụng hai giá trị đầu.",
      "`margin` trên–dưới 12px, trái–phải 24px; còn `padding` lần lượt theo chiều kim đồng hồ: trên 8px, phải `16px`, dưới 4px, trái 10px.",
      "Cả `margin` và `padding` đều chỉ lấy giá trị đầu tiên áp dụng đều cho bốn cạnh, các giá trị phía sau là giá trị dự phòng."
    ],
    "answer": 2,
    "explanation": "Trong CSS, quy tắc viết tắt 2 giá trị (`margin`: 12px 24px) quy định giá trị thứ nhất cho trên và dưới (12px), giá trị thứ hai cho trái và phải (24px). Quy tắc viết tắt 4 giá trị (`padding`: 8px `16px` 4px 10px) luôn đi theo chiều kim đồng hồ bắt đầu từ trên: trên (8px) → phải (`16px`) → dưới (4px) → trái (10px). Do đó các cách hiểu đảo ngang–dọc, bỏ trống cạnh dưới–trái hay coi là giá trị dự phòng đều sai.",
    "source": "SGK Tin học 12 (KNTT) - Bài 16: Định dạng khung"
  },
  {
    "id": "t7-074",
    "sub": "thuoc-tinh-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Quy tắc CSS `color`: blue; thay đổi đặc điểm nào của văn bản?",
    "code": "",
    "svg": "",
    "options": [
      "Màu chữ thành xanh",
      "Màu nền thành xanh",
      "Đường viền thành xanh",
      "Kích thước ảnh thành xanh"
    ],
    "answer": 0,
    "explanation": "Thuộc tính `color` đặt màu chữ; màu nền dùng `background-color`.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-075",
    "sub": "thuoc-tinh-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Quy tắc CSS `color`: blue; thay đổi đặc điểm nào của văn bản?",
    "code": "",
    "svg": "",
    "options": [
      "Màu chữ thành xanh",
      "Màu nền thành xanh",
      "Đường viền thành xanh",
      "Kích thước ảnh thành xanh"
    ],
    "answer": 0,
    "explanation": "Thuộc tính `color` đặt màu chữ; màu nền dùng `background-color`.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-076",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "css",
    "question": "Trong CSS, ba bộ chọn `p`, `.noibat` và `#tieude` lần lượt tương ứng với loại bộ chọn nào và tác động tới phần tử HTML nào?",
    "code": "",
    "svg": "",
    "options": [
      "`p` là bộ chọn định danh, `.noibat` là bộ chọn thẻ HTML, còn `#tieude` là bộ chọn lớp dùng chung.",
      "`p` chọn phần tử đầu tiên trên trang, `.noibat` chọn mọi thẻ có `id=\"noibat\"`, còn `#tieude` chọn mọi thẻ có `class=\"tieude\"`.",
      "`p` là bộ chọn thẻ (`<p>`), `.noibat` là bộ chọn lớp (`class=\"noibat\"`), còn `#tieude` là bộ chọn định danh (`id=\"tieude\"`).",
      "Cả ba cách viết đều hoàn toàn tương đương nhau và đều chỉ áp dụng cho duy nhất một thẻ `<p>` đầu tiên."
    ],
    "answer": 2,
    "explanation": "Theo cú pháp bộ chọn CSS cơ bản: viết tên thẻ trực tiếp (`p`) là bộ chọn thẻ áp dụng cho tất cả thẻ `<p>`; bắt đầu bằng dấu chấm (`.noibat`) là bộ chọn lớp áp dụng cho mọi phần tử mang `class=\"noibat\"`; bắt đầu bằng dấu thăng (`#tieude`) là bộ chọn định danh áp dụng cho phần tử mang `id=\"tieude\"`. Các phương án còn lại đều gán nhầm ký hiệu dấu chấm (.) và dấu thăng (#) hoặc hiểu sai phạm vi tác động.",
    "source": "SGK Tin học 12 (KNTT) - Bài 16: Định dạng khung"
  },
  {
    "id": "t7-077",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "css",
    "question": "Khi gán thuộc tính `class` và `id` cho các phần tử trong cùng một trang HTML để định kiểu bằng CSS, quy tắc nào sau đây là đúng chuẩn?",
    "code": "",
    "svg": "",
    "options": [
      "Một tên `class` có thể tái sử dụng cho nhiều phần tử và một phần tử có thể mang nhiều `class`; còn mỗi giá trị `id` phải là duy nhất trên cả trang.",
      "Mỗi tên `class` chỉ được dùng cho duy nhất một phần tử trên trang; còn cùng một giá trị `id` nên gán giống nhau cho toàn bộ các đoạn văn.",
      "Một phần tử HTML chỉ được phép chọn hoặc gắn `class` hoặc gắn `id`, tuyệt đối không thể mang đồng thời cả hai thuộc tính này.",
      "Thuộc tính `id` chỉ dùng được trên thẻ `<h1>` và `<div>`, còn thuộc tính `class` chỉ dùng được trên thẻ <$p> v$à `<span>`."
    ],
    "answer": 0,
    "explanation": "Thuộc tính `class` được thiết kế để nhóm và tái sử dụng định dạng cho nhiều phần tử (một phần tử còn có thể gắn nhiều lớp cách nhau bằng dấu cách như `class=\"box highlight\"`), trong khi `id` là định danh duy nhất xác định đúng một phần tử trên toàn trang HTML. Một phần tử hoàn toàn có thể mang đồng thời cả `id` lẫn `class`, và cả hai thuộc tính toàn cục này dùng được trên hầu hết các thẻ hiển thị trong `<body>`.",
    "source": "SGK Tin học 12 (KNTT) - Bài 16: Định dạng khung"
  },
  {
    "id": "t7-078",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "css",
    "question": "Quy tắc CSS dùng bộ chọn nhóm bên dưới sẽ áp dụng màu chữ xanh đậm (navy) cho những phần tử nào trong trang HTML?",
    "code": "h1, h2, .ghi-chu {\n  color: navy;\n}",
    "svg": "",
    "options": [
      "Chỉ áp dụng cho những phần tử mang lớp ghi-chu nằm lồng bên trong thẻ `<h2>` và thẻ `<h1>`.",
      "Chỉ áp dụng cho các thẻ `<h1>` nào có gắn đồng thời cả thẻ con `<h2>` và lớp ghi-chu.",
      "Không áp dụng cho phần tử nào vì CSS cấm trộn lẫn bộ chọn thẻ với bộ chọn lớp trong cùng một quy tắc.",
      "Áp dụng đồng thời cho tất cả các thẻ `<h1>`, tất cả các thẻ `<h2>` và tất cả các phần tử có `class=\"ghi-chu\"`."
    ],
    "answer": 3,
    "explanation": "Dấu phẩy (,) tạo bộ chọn nhóm (grouping selector), giúp gộp chung một khối khai báo định kiểu cho nhiều bộ chọn độc lập: mọi thẻ `<h1>`, mọi thẻ `<h2>` và mọi phần tử có `class=\"ghi-chu\"` đều nhận `color`: navy. Dấu phẩy không biểu thị quan hệ lồng nhau (lồng nhau dùng dấu cách hoặc >), và CSS hoàn toàn cho phép nhóm lẫn bộ chọn thẻ, lớp và định danh.",
    "source": "SGK Tin học 12 (KNTT) - Bài 17: Các mức ưu tiên của bộ chọn"
  },
  {
    "id": "t7-079",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Bộ chọn CSS `.nhan` dùng để chọn phần tử nào?",
    "code": "",
    "svg": "",
    "options": [
      "Phần tử có `class=\"nhan\"`",
      "Phần tử có `id=\"nhan\"`",
      "Tất cả thẻ `<nhan>`",
      "Mọi phần tử có thuộc tính `style`"
    ],
    "answer": 0,
    "explanation": "Dấu chấm đứng trước tên lớp là cú pháp chọn `class` trong CSS.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-080",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Bộ chọn CSS `.nhan` dùng để chọn phần tử nào?",
    "code": "",
    "svg": "",
    "options": [
      "Phần tử có `class=\"nhan\"`",
      "Phần tử có `id=\"nhan\"`",
      "Tất cả thẻ `<nhan>`",
      "Mọi phần tử có thuộc tính `style`"
    ],
    "answer": 0,
    "explanation": "Dấu chấm đứng trước tên lớp là cú pháp chọn `class` trong CSS.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-081",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Bộ chọn CSS `.nhan` dùng để chọn phần tử nào?",
    "code": "",
    "svg": "",
    "options": [
      "Phần tử có `class=\"nhan\"`",
      "Phần tử có `id=\"nhan\"`",
      "Tất cả thẻ `<nhan>`",
      "Mọi phần tử có thuộc tính `style`"
    ],
    "answer": 0,
    "explanation": "Dấu chấm đứng trước tên lớp là cú pháp chọn `class` trong CSS.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-082",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Bộ chọn CSS `.nhan` dùng để chọn phần tử nào?",
    "code": "",
    "svg": "",
    "options": [
      "Phần tử có `class=\"nhan\"`",
      "Phần tử có `id=\"nhan\"`",
      "Tất cả thẻ `<nhan>`",
      "Mọi phần tử có thuộc tính `style`"
    ],
    "answer": 0,
    "explanation": "Dấu chấm đứng trước tên lớp là cú pháp chọn `class` trong CSS.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-083",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Bộ chọn CSS `.nhan` dùng để chọn phần tử nào?",
    "code": "",
    "svg": "",
    "options": [
      "Phần tử có `class=\"nhan\"`",
      "Phần tử có `id=\"nhan\"`",
      "Tất cả thẻ `<nhan>`",
      "Mọi phần tử có thuộc tính `style`"
    ],
    "answer": 0,
    "explanation": "Dấu chấm đứng trước tên lớp là cú pháp chọn `class` trong CSS.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-084",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Bộ chọn CSS `.nhan` dùng để chọn phần tử nào?",
    "code": "",
    "svg": "",
    "options": [
      "Phần tử có `class=\"nhan\"`",
      "Phần tử có `id=\"nhan\"`",
      "Tất cả thẻ `<nhan>`",
      "Mọi phần tử có thuộc tính `style`"
    ],
    "answer": 0,
    "explanation": "Dấu chấm đứng trước tên lớp là cú pháp chọn `class` trong CSS.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-085",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Bộ chọn CSS `.nhan` dùng để chọn phần tử nào?",
    "code": "",
    "svg": "",
    "options": [
      "Phần tử có `class=\"nhan\"`",
      "Phần tử có `id=\"nhan\"`",
      "Tất cả thẻ `<nhan>`",
      "Mọi phần tử có thuộc tính `style`"
    ],
    "answer": 0,
    "explanation": "Dấu chấm đứng trước tên lớp là cú pháp chọn `class` trong CSS.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-086",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Bộ chọn CSS `.nhan` dùng để chọn phần tử nào?",
    "code": "",
    "svg": "",
    "options": [
      "Phần tử có `class=\"nhan\"`",
      "Phần tử có `id=\"nhan\"`",
      "Tất cả thẻ `<nhan>`",
      "Mọi phần tử có thuộc tính `style`"
    ],
    "answer": 0,
    "explanation": "Dấu chấm đứng trước tên lớp là cú pháp chọn `class` trong CSS.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-087",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Bộ chọn CSS `.nhan` dùng để chọn phần tử nào?",
    "code": "",
    "svg": "",
    "options": [
      "Phần tử có `class=\"nhan\"`",
      "Phần tử có `id=\"nhan\"`",
      "Tất cả thẻ `<nhan>`",
      "Mọi phần tử có thuộc tính `style`"
    ],
    "answer": 0,
    "explanation": "Dấu chấm đứng trước tên lớp là cú pháp chọn `class` trong CSS.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-088",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Bộ chọn CSS `.nhan` dùng để chọn phần tử nào?",
    "code": "",
    "svg": "",
    "options": [
      "Phần tử có `class=\"nhan\"`",
      "Phần tử có `id=\"nhan\"`",
      "Tất cả thẻ `<nhan>`",
      "Mọi phần tử có thuộc tính `style`"
    ],
    "answer": 0,
    "explanation": "Dấu chấm đứng trước tên lớp là cú pháp chọn `class` trong CSS.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-089",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Bộ chọn CSS `.nhan` dùng để chọn phần tử nào?",
    "code": "",
    "svg": "",
    "options": [
      "Phần tử có `class=\"nhan\"`",
      "Phần tử có `id=\"nhan\"`",
      "Tất cả thẻ `<nhan>`",
      "Mọi phần tử có thuộc tính `style`"
    ],
    "answer": 0,
    "explanation": "Dấu chấm đứng trước tên lớp là cú pháp chọn `class` trong CSS.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t7-090",
    "sub": "selector-css",
    "difficulty": 1,
    "lang": "html",
    "question": "Bộ chọn CSS `.nhan` dùng để chọn phần tử nào?",
    "code": "",
    "svg": "",
    "options": [
      "Phần tử có `class=\"nhan\"`",
      "Phần tử có `id=\"nhan\"`",
      "Tất cả thẻ `<nhan>`",
      "Mọi phần tử có thuộc tính `style`"
    ],
    "answer": 0,
    "explanation": "Dấu chấm đứng trước tên lớp là cú pháp chọn `class` trong CSS.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  }
];
