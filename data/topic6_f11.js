window.TOPIC6 = [
  {
    "id": "t6-001",
    "sub": "mo-hinh-quan-he",
    "difficulty": 1,
    "lang": "",
    "question": "Trong hệ thống quản lý thư viện trường học dùng `MySQL` để lưu dữ liệu sách và phần mềm web cho thủ thư mượn trả, phát biểu nào phân loại đúng ba thành phần của Hệ cơ sở dữ liệu?",
    "code": "",
    "svg": "",
    "options": [
      "Tập bảng lưu sách và độc giả là CSDL; `MySQL` là Hệ quản trị CSDL; phần mềm web cho thủ thư là Phần mềm ứng dụng.",
      "Tập bảng lưu sách và độc giả là Hệ quản trị CSDL; `MySQL` là Phần mềm ứng dụng; phần mềm web cho thủ thư là CSDL.",
      "Máy chủ đặt tại trường là CSDL; hệ điều hành máy chủ là Hệ quản trị CSDL; trình duyệt web là Phần mềm ứng dụng.",
      "Tập bảng lưu sách và độc giả là Phần mềm ứng dụng; `MySQL` là CSDL vật lý; phần mềm web là Hệ quản trị CSDL."
    ],
    "answer": 0,
    "explanation": "Theo `SGK` Tin học 11 (`KNTT`), Hệ CSDL gồm ba thành phần: CSDL là tập hợp dữ liệu có tổ chức (các bảng sách, độc giả), Hệ `QTCSDL` (`DBMS`) là phần mềm quản lý dữ liệu như `MySQL`, còn Phần mềm ứng dụng CSDL là giao diện giúp thủ thư thực hiện nghiệp vụ mượn trả. Các cách ghép gán `MySQL` làm phần mềm ứng dụng hay CSDL vật lý đều nhầm vai trò của `DBMS`. Cách ghép lấy máy chủ vật lý làm CSDL và hệ điều hành làm `DBMS` nhầm sang hạ tầng phần cứng và phần mềm hệ thống.",
    "source": "SGK Tin học 11 (KNTT) - Bài 11: Cơ sở dữ liệu"
  },
  {
    "id": "t6-002",
    "sub": "mo-hinh-quan-he",
    "difficulty": 1,
    "lang": "",
    "question": "Trong mô hình cơ sở dữ liệu quan hệ, bảng `DOCGIA` lưu thông tin người mượn sách gồm các cột `MaDG`, `HoTen`, `NgaySinh`, Lop. Mỗi dòng chứa thông tin đầy đủ của một độc giả được gọi là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Một trường dữ liệu hay thuộc tính mô tả đặc trưng chung của tất cả độc giả.",
      "Một bản ghi hay một bộ biểu diễn dữ liệu cụ thể của một đối tượng độc giả.",
      "Một miền giá trị quy định kiểu dữ liệu hợp lệ cho toàn bộ các cột trong bảng.",
      "Một lược đồ quan hệ định nghĩa cấu trúc và mối liên kết giữa các bảng dữ liệu."
    ],
    "answer": 1,
    "explanation": "Trong mô hình quan hệ, mỗi hàng (dòng) của bảng được gọi là một bản ghi (record) hoặc một bộ (tuple), biểu diễn thông tin cụ thể của một cá thể hay đối tượng như một độc giả. Trường dữ liệu (thuộc tính) tương ứng với mỗi cột của bảng chứ không phải mỗi hàng. Miền giá trị là tập các giá trị hợp lệ mà một cột có thể nhận. Lược đồ quan hệ mô tả tên bảng và danh sách các thuộc tính chứ không phải một dòng dữ liệu cụ thể.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-003",
    "sub": "mo-hinh-quan-he",
    "difficulty": 1,
    "lang": "",
    "question": "Theo đặc trưng của bảng trong CSDL quan hệ, vì sao mỗi ô giao giữa một hàng và một cột chỉ nên chứa một giá trị đơn (nguyên tử) thay vì danh sách nhiều giá trị ghép chung?",
    "code": "",
    "svg": "",
    "options": [
      "Vì hệ quản trị CSDL quan hệ không cho phép lưu bất kỳ chuỗi ký tự nào dài quá 10 chữ cái trong một ô.",
      "Vì lưu nhiều giá trị chung trong một ô khiến bảng không thể đặt tên cột bằng tiếng Việt có dấu được.",
      "Vì giá trị đơn giúp hệ quản trị CSDL kiểm tra miền giá trị, tìm kiếm, sắp xếp và liên kết bảng chính xác.",
      "Vì giá trị đơn làm giảm tổng số bản ghi của bảng xuống luôn nhỏ hơn số lượng thuộc tính trong bảng."
    ],
    "answer": 2,
    "explanation": "Tính nguyên tử (mỗi ô chỉ chứa một giá trị đơn) là đặc trưng cơ bản của bảng quan hệ, giúp Hệ `QTCSDL` dễ dàng kiểm tra kiểu dữ liệu, lọc điều kiện, sắp xếp và thiết lập khóa liên kết chính xác. Nhận định giới hạn chuỗi quá 10 ký tự là sai vì kiểu `VARCHAR` lưu được chuỗi rất dài. Nhận định về đặt tên cột tiếng Việt không liên quan gì đến tính nguyên tử của dữ liệu trong ô. Nhận định về số bản ghi nhỏ hơn số thuộc tính cũng hoàn toàn sai vì số bản ghi thực tế thường lớn hơn rất nhiều.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-004",
    "sub": "mo-hinh-quan-he",
    "difficulty": 1,
    "lang": "",
    "question": "Khi xem bảng `MONHOC` trong một CSDL quan hệ, nếu người quản trị hoán đổi vị trí hiển thị của hai hàng bất kỳ hoặc hai cột bất kỳ thì điều gì xảy ra với ý nghĩa dữ liệu của bảng?",
    "code": "",
    "svg": "",
    "options": [
      "Bảng bị mất hoàn toàn khóa chính vì khóa chính bắt buộc phải nằm ở cột đầu tiên bên trái của bảng.",
      "Các mối liên kết khóa ngoài sang bảng điểm sẽ bị phá vỡ ngay lập tức do thứ tự bản ghi đã thay đổi.",
      "Dữ liệu của từng môn học bị ghép nhầm sang môn học khác vì giá trị các ô gắn cứng theo số thứ tự hàng.",
      "Ý nghĩa của quan hệ không thay đổi vì trong bảng quan hệ thứ tự các hàng và thứ tự các cột không quan trọng."
    ],
    "answer": 3,
    "explanation": "Một đặc trưng quan trọng của bảng quan hệ là tập hợp các hàng không phụ thuộc thứ tự và mỗi cột được xác định qua tên thuộc tính, nên hoán đổi vị trí hàng hay cột không làm đổi bản chất và ý nghĩa dữ liệu. Khóa chính không nhất thiết phải đứng ở cột đầu tiên. Liên kết khóa ngoài dựa trên giá trị khóa chứ không dựa vào số thứ tự dòng. Mỗi hàng là một bản ghi hoàn chỉnh nên đảo vị trí hàng không làm trộn lẫn dữ liệu giữa các môn học.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-005",
    "sub": "mo-hinh-quan-he",
    "difficulty": 1,
    "lang": "",
    "question": "Trong bảng quan hệ, quy tắc về miền giá trị (kiểu dữ liệu) của mỗi cột quy định điều gì đối với dữ liệu nhập vào bảng?",
    "code": "",
    "svg": "",
    "options": [
      "Mọi giá trị trong cùng một cột phải có cùng kiểu dữ liệu và thuộc miền giá trị đã định nghĩa cho cột đó.",
      "Mọi cột trong cùng một bảng bắt buộc phải khai báo chung một kiểu dữ liệu giống hệt nhau như `VARCHAR`.",
      "Mỗi hàng có thể tự do dùng kiểu dữ liệu khác nhau ở cùng một cột miễn là tổng số ký tự không vượt giới hạn.",
      "Chỉ cột khóa chính mới cần khai báo kiểu dữ liệu cố định, còn các cột thông thường không cần quy định kiểu."
    ],
    "answer": 0,
    "explanation": "Trong CSDL quan hệ, mỗi cột (thuộc tính) có một miền giá trị và kiểu dữ liệu xác định; mọi ô nằm trên cột đó phải tuân thủ đúng kiểu đã khai báo (ví dụ cột `NgaySinh` chỉ nhận ngày tháng hợp lệ). Các cột khác nhau trong cùng một bảng có thể mang kiểu dữ liệu khác nhau như `INT`, `VARCHAR`, `DATE`, FLOAT. Không thể trộn lẫn nhiều kiểu dữ liệu tùy ý trên cùng một cột giữa các hàng. Mọi cột trong bảng đều phải khai báo kiểu dữ liệu chứ không riêng cột khóa chính.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-006",
    "sub": "mo-hinh-quan-he",
    "difficulty": 1,
    "lang": "",
    "question": "Khi thiết kế bảng `NHANVIEN`, vì sao cột `SoDienThoai` (ví dụ 0912345678) nên khai báo kiểu xâu ký tự `VARCHAR` thay vì kiểu số nguyên `INT`?",
    "code": "",
    "svg": "",
    "options": [
      "Vì kiểu số nguyên `INT` không thể lưu được những dãy chữ số nào có độ dài lớn hơn 5 chữ số thập phân.",
      "Vì kiểu `VARCHAR` giữ nguyên chữ số 0 ở đầu, tránh tràn giới hạn số nguyên và phù hợp dữ liệu không tính toán.",
      "Vì kiểu `VARCHAR` luôn chiếm dung lượng bộ nhớ nhỏ hơn gấp mười lần so với kiểu số nguyên `INT` trong mọi bảng.",
      "Vì hệ quản trị CSDL chỉ cho phép thực hiện lệnh tìm kiếm `WHERE` trên cột kiểu `VARCHAR` chứ không hỗ trợ `INT`."
    ],
    "answer": 1,
    "explanation": "Số điện thoại hay số CCCD không dùng để cộng trừ nhân chia mà cần giữ nguyên chữ số 0 đứng đầu (như 091...) và có thể vượt quá phạm vi số nguyên 32-bit, nên kiểu `VARCHAR` là lựa chọn chính xác. Kiểu `INT` 32-bit lưu được tới hơn 2 tỷ (10 chữ số) nên nói giới hạn 5 chữ số là sai. Kiểu `VARCHAR` không hề tiết kiệm gấp mười lần bộ nhớ so với `INT`. Hệ `QTCSDL` hỗ trợ lọc `WHERE` trên mọi kiểu dữ liệu bao gồm cả `INT`, `DATE`, FLOAT và `VARCHAR`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-007",
    "sub": "mo-hinh-quan-he",
    "difficulty": 1,
    "lang": "",
    "question": "Trong các nhóm thao tác trên dữ liệu của Hệ CSDL, cặp thao tác nào sau đây đều thuộc nhóm khai thác dữ liệu (không làm thay đổi nội dung lưu trữ trong bảng)?",
    "code": "",
    "svg": "",
    "options": [
      "Thêm bản ghi học sinh mới vào bảng và sửa địa chỉ liên hệ của học sinh đã có.",
      "Xóa các phiếu mượn đã quá hạn lưu trữ và cập nhật lại số lượng sách tồn kho.",
      "Tìm kiếm danh sách bản nhạc theo tên nhạc sĩ và sắp xếp kết quả theo năm sáng tác.",
      "Tạo lập cấu trúc bảng mới trong CSDL và bổ sung thêm cột điểm trung bình môn."
    ],
    "answer": 2,
    "explanation": "Khai thác dữ liệu gồm các thao tác truy vấn tìm kiếm, lọc, sắp xếp và kết xuất báo cáo, chỉ đọc dữ liệu mà không làm biến đổi dữ liệu gốc trong bảng. Thêm bản ghi mới, sửa địa chỉ, xóa phiếu mượn hay cập nhật số lượng tồn kho đều thuộc nhóm cập nhật dữ liệu (làm thay đổi nội dung bảng). Tạo bảng mới và bổ sung cột thuộc nhóm định nghĩa và cập nhật cấu trúc dữ liệu.",
    "source": "SGK Tin học 11 (KNTT) - Bài 12: Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu"
  },
  {
    "id": "t6-008",
    "sub": "mo-hinh-quan-he",
    "difficulty": 1,
    "lang": "",
    "question": "Vai trò cốt lõi của Hệ quản trị cơ sở dữ liệu (`DBMS`) trong một Hệ cơ sở dữ liệu là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Thay thế hoàn toàn hệ điều hành để điều khiển phần cứng màn hình, bàn phím và máy in của người dùng.",
      "Chuyển đổi toàn bộ bảng dữ liệu thành tệp hình ảnh tĩnh để người dùng xem trực tiếp không cần truy vấn.",
      "Trực tiếp thiết kế giao diện đồ họa, biểu mẫu nhập liệu và báo cáo riêng biệt cho từng nghiệp vụ cụ thể.",
      "Cung cấp môi trường tạo lập, cập nhật, khai thác dữ liệu, kiểm soát quyền truy cập và bảo đảm an toàn dữ liệu."
    ],
    "answer": 3,
    "explanation": "Hệ `QTCSDL` (`DBMS`) cung cấp các nhóm chức năng chính: định nghĩa cấu trúc CSDL, hỗ trợ cập nhật và truy xuất dữ liệu, kiểm soát truy cập đồng thời, bảo mật, sao lưu và phục hồi. `DBMS` chạy trên nền hệ điều hành chứ không thay thế hệ điều hành. `DBMS` quản lý dữ liệu có cấu trúc chứ không biến bảng thành ảnh tĩnh. Giao diện nghiệp vụ cụ thể cho người dùng cuối là nhiệm vụ của Phần mềm ứng dụng CSDL.",
    "source": "SGK Tin học 11 (KNTT) - Bài 12: Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu"
  },
  {
    "id": "t6-009",
    "sub": "mo-hinh-quan-he",
    "difficulty": 2,
    "lang": "",
    "question": "Nhờ thuộc tính độc lập dữ liệu của Hệ CSDL, khi bộ phận kỹ thuật nâng cấp thiết bị lưu trữ hoặc bổ sung thêm một cột `GhiChu` vào bảng `HOCVIEN` thì điều gì xảy ra?",
    "code": "",
    "svg": "",
    "options": [
      "Các phần mềm ứng dụng đang chạy vẫn hoạt động ổn định mà không phải viết lại toàn bộ mã nguồn truy cập tệp.",
      "Toàn bộ dữ liệu cũ trong bảng `HOCVIEN` bị xóa trắng để hệ thống định dạng lại từ đầu theo cấu trúc mới.",
      "Mọi phần mềm ứng dụng kết nối đến CSDL đều ngừng hoạt động cho đến khi biên dịch lại hệ điều hành máy chủ.",
      "Bảng `HOCVIEN` tự động bị ngắt mọi liên kết khóa ngoài với các bảng điểm và lớp học khác trong CSDL."
    ],
    "answer": 0,
    "explanation": "Tính độc lập dữ liệu tách biệt cách tổ chức lưu trữ dữ liệu với chương trình ứng dụng thông qua Hệ `QTCSDL`; nhờ đó việc thay đổi thiết bị lưu trữ hay mở rộng cấu trúc bảng (như thêm cột mới) không làm hỏng các chức năng ứng dụng hiện có. Việc nâng cấp lưu trữ hay thêm cột không xóa dữ liệu cũ, không đòi hỏi biên dịch lại hệ điều hành và không làm mất các khóa ngoài đang có.",
    "source": "SGK Tin học 11 (KNTT) - Bài 11: Cơ sở dữ liệu"
  },
  {
    "id": "t6-010",
    "sub": "mo-hinh-quan-he",
    "difficulty": 2,
    "lang": "",
    "question": "Cho bảng dữ liệu `DANGKY` dưới đây:\n`MaHV` | `HoTen`       | `MonDangKy`\n`HV01` | Tran Minh   | Tin hoc, Toan\n`HV02` | Le Quynh    | Vat li\n`HV02` | Le Quynh    | Vat li\nBảng trên vi phạm những đặc trưng nào của một bảng trong CSDL quan hệ?",
    "code": "",
    "svg": "",
    "options": [
      "Chỉ vi phạm quy tắc tên cột vì cột `HoTen` có chứa khoảng trắng bên trong giá trị của từng bản ghi.",
      "Vi phạm cả tính nguyên tử ở ô chứa nhiều môn học và quy tắc không có hai bản ghi giống hệt nhau.",
      "Chỉ vi phạm quy tắc thứ tự sắp xếp vì mã học viên `HV01` đứng trước mã `HV02` theo thứ tự tăng dần.",
      "Chỉ vi phạm miền giá trị vì cột `MaHV` kết hợp cả chữ cái tiếng Anh lẫn chữ số thập phân cùng lúc."
    ],
    "answer": 1,
    "explanation": "Bảng `DANGKY` vi phạm đồng thời hai đặc trưng cơ bản của bảng quan hệ: ô 'Tin hoc, Toan' ở hàng đầu chứa hai giá trị ghép chung (vi phạm tính nguyên tử), và hai hàng cuối có toàn bộ giá trị giống hệt nhau (vi phạm quy tắc không tồn tại hai bản ghi trùng hoàn toàn). Giá trị chuỗi có khoảng trắng như 'Tran Minh' hoàn toàn hợp lệ. Bảng quan hệ không ràng buộc thứ tự hàng. Mã dạng '`HV01`' thuộc kiểu `VARCHAR` là hoàn toàn hợp lệ.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-011",
    "sub": "mo-hinh-quan-he",
    "difficulty": 2,
    "lang": "",
    "question": "Khi tạo bảng `BENHNHAN(MaBN, HoTen, NgaySinh, ChieuCao, SoLanKham)` với `ChieuCao` tính theo mét (ví dụ 1.68) và `SoLanKham` là số nguyên, bộ kiểu dữ liệu nào lần lượt phù hợp nhất cho năm cột?",
    "code": "",
    "svg": "",
    "options": [
      "`INT`, `VARCHAR`, `VARCHAR`, `INT`, FLOAT.",
      "`VARCHAR`, `DATE`, `VARCHAR`, FLOAT, FLOAT.",
      "`VARCHAR`, `VARCHAR`, `DATE`, FLOAT, `INT`.",
      "`DATE`, `VARCHAR`, `INT`, `VARCHAR`, `INT`."
    ],
    "answer": 2,
    "explanation": "Mã bệnh nhân (như 'BN001') và họ tên là xâu ký tự nên dùng `VARCHAR`; ngày sinh dùng `DATE` để kiểm soát lịch và tính tuổi; chiều cao theo mét có phần thập phân (1.68) nên dùng FLOAT; số lần khám là số đếm nguyên nên dùng `INT`. Các bộ kiểu dữ liệu còn lại gán sai kiểu cho ít nhất hai cột (như dùng `INT` cho `ChieuCao` sẽ mất phần thập phân, dùng `DATE` cho `HoTen` hoặc `VARCHAR` cho `NgaySinh` không đúng chuẩn).",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-012",
    "sub": "mo-hinh-quan-he",
    "difficulty": 2,
    "lang": "",
    "question": "Trong quá trình quản lý CSDL trường học, thao tác nào sau đây là cập nhật cấu trúc bảng thay vì cập nhật dữ liệu bên trong bảng?",
    "code": "",
    "svg": "",
    "options": [
      "Nhập bổ sung 35 bản ghi học sinh mới trúng tuyển vào bảng `HOCVIEN` đầu năm học.",
      "Sửa số điện thoại phụ huynh của học sinh có mã HV105 do gia đình đổi số liên hệ.",
      "Xóa các bản ghi đăng ký câu lạc bộ của những học sinh đã chuyển sang trường khác.",
      "Bổ sung thêm cột EmailLienHe kiểu `VARCHAR` vào định nghĩa của bảng `HOCVIEN`."
    ],
    "answer": 3,
    "explanation": "Bổ sung thêm cột mới làm thay đổi lược đồ (định nghĩa cấu trúc) của bảng, thuộc nhóm cập nhật cấu trúc bảng (DDL). Các thao tác thêm 35 học sinh mới, sửa số điện thoại phụ huynh và xóa bản ghi đăng ký đều chỉ tác động đến các dòng dữ liệu bên trong bảng hiện có, thuộc nhóm cập nhật dữ liệu (DML).",
    "source": "SGK Tin học 11 (KNTT) - Bài 12: Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu"
  },
  {
    "id": "t6-013",
    "sub": "mo-hinh-quan-he",
    "difficulty": 2,
    "lang": "",
    "question": "Vì sao trong bảng `HOPDONG`, cột `NgayKy` nên khai báo kiểu `DATE` thay vì lưu tự do dưới dạng chuỗi `VARCHAR` như '15/03/2025'?",
    "code": "",
    "svg": "",
    "options": [
      "Để Hệ `QTCSDL` tự động kiểm tra ngày hợp lệ, so sánh mốc thời gian và sắp xếp đúng trình tự lịch.",
      "Vì kiểu `VARCHAR` không thể chứa dấu gạch chéo '/' hoặc dấu gạch ngang '-' bên trong nội dung chuỗi.",
      "Vì kiểu `DATE` luôn tự động chuyển đổi ngày tháng sang hệ nhị phân hiển thị cho người dùng đọc nhanh hơn.",
      "Vì chỉ cột kiểu `DATE` mới được phép xuất hiện trong mệnh đề `SELECT` khi kết xuất báo cáo tổng hợp."
    ],
    "answer": 0,
    "explanation": "Khai báo kiểu `DATE` giúp Hệ `QTCSDL` ngăn chặn ngày sai lịch (như 31/02/2025) và đảm bảo phép so sánh, sắp xếp theo đúng thứ tự thời gian thay vì so sánh từng ký tự từ trái sang phải (nơi '09/12/2025' có thể bị xếp trước '15/01/2024' nếu lưu dạng dd/mm/yyyy). Chuỗi `VARCHAR` vẫn chứa được ký tự '/' và '-'. Kiểu `DATE` không hiển thị dạng nhị phân cho người dùng, và mệnh đề `SELECT` dùng được với mọi kiểu dữ liệu.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-014",
    "sub": "mo-hinh-quan-he",
    "difficulty": 2,
    "lang": "",
    "question": "Một trường học lưu gộp `TenGVCN` và `SDT_GVCN` lặp lại ở cả 40 dòng học sinh trong cùng một lớp. Khi giáo viên chủ nhiệm đổi số điện thoại nhưng nhân viên chỉ sửa ở 35 dòng, hệ quả trực tiếp xảy ra là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Hệ quản trị CSDL tự động xóa 5 bản ghi học sinh chưa được sửa số điện thoại để làm sạch bảng.",
      "Dữ liệu bị dư thừa và phát sinh mâu thuẫn thiếu nhất quán về số điện thoại của cùng một giáo viên.",
      "Khóa chính của bảng học sinh bị vô hiệu hóa khiến không thể thêm học sinh mới vào lớp đó nữa.",
      "Tất cả 40 bản ghi học sinh bị gộp lại thành một dòng duy nhất do trùng tên giáo viên chủ nhiệm."
    ],
    "answer": 1,
    "explanation": "Việc lưu lặp lại thông tin giáo viên ở từng dòng học sinh vi phạm tính không dư thừa; khi cập nhật không đồng bộ hết mọi bản sao sẽ gây ra dị thường cập nhật, làm dữ liệu mâu thuẫn thiếu nhất quán (cùng một giáo viên nhưng có hai số điện thoại khác nhau trong cùng bảng). Hệ `QTCSDL` không tự xóa bản ghi, không vô hiệu hóa khóa chính của học sinh và cũng không tự gộp 40 dòng thành một dòng.",
    "source": "SGK Tin học 11 (KNTT) - Bài 11: Cơ sở dữ liệu"
  },
  {
    "id": "t6-015",
    "sub": "mo-hinh-quan-he",
    "difficulty": 2,
    "lang": "",
    "question": "Xét hai yêu cầu trong hệ thống ngân hàng: (1) Số dư tài khoản không được nhận giá trị âm; (2) Sau khi chuyển 2 triệu từ tài khoản X sang tài khoản Y, tổng số dư của hai tài khoản không đổi dù mất điện giữa chừng. Cặp thuộc tính CSDL nào tương ứng lần lượt với (1) và (2)?",
    "code": "",
    "svg": "",
    "options": [
      "Yêu cầu (1) là tính không dư thừa; yêu cầu (2) là tính độc lập dữ liệu vật lý.",
      "Yêu cầu (1) là tính bảo mật truy cập; yêu cầu (2) là tính cấu trúc bảng quan hệ.",
      "Yêu cầu (1) là tính toàn vẹn dữ liệu; yêu cầu (2) là tính nhất quán dữ liệu.",
      "Yêu cầu (1) là tính chia sẻ đồng thời; yêu cầu (2) là tính tối ưu hóa tốc độ đọc."
    ],
    "answer": 2,
    "explanation": "Tính toàn vẹn bảo đảm mọi giá trị dữ liệu luôn tuân thủ các ràng buộc nghiệp vụ đã đặt ra (như số dư >= 0). Tính nhất quán bảo đảm dữ liệu phản ánh trạng thái thống nhất, không mâu thuẫn trước và sau mọi giao dịch hay khi gặp sự cố đột ngột (không xảy ra cảnh trừ tiền ở X mà chưa cộng ở Y). Các thuộc tính không dư thừa, độc lập, bảo mật, cấu trúc hay chia sẻ đồng thời đề cập đến những khía cạnh khác của CSDL.",
    "source": "SGK Tin học 11 (KNTT) - Bài 11: Cơ sở dữ liệu"
  },
  {
    "id": "t6-016",
    "sub": "mo-hinh-quan-he",
    "difficulty": 2,
    "lang": "",
    "question": "Khi thủ thư dùng phần mềm quản lý thư viện để lọc ra các phiếu mượn quá hạn, sắp xếp theo tên độc giả và in thành bảng báo cáo, thao tác này tác động thế nào đến bảng dữ liệu gốc?",
    "code": "",
    "svg": "",
    "options": [
      "Xóa tạm thời các phiếu mượn chưa quá hạn ra khỏi bảng gốc cho đến khi người dùng tắt báo cáo.",
      "Thay đổi vĩnh viễn thứ tự lưu trữ vật lý của mọi bản ghi trên ổ đĩa theo thứ tự bảng chữ cái.",
      "Gộp toàn bộ dữ liệu của bảng độc giả và bảng phiếu mượn thành một bảng duy nhất lưu trên đĩa.",
      "Không làm thay đổi dữ liệu gốc trong bảng mà chỉ truy xuất và trình bày tập kết quả theo yêu cầu."
    ],
    "answer": 3,
    "explanation": "Các thao tác lọc, sắp xếp và kết xuất báo cáo thuộc nhóm truy xuất và khai thác thông tin; Hệ `QTCSDL` chỉ đọc dữ liệu từ các bảng và dựng tập kết quả hiển thị hoặc in ấn mà hoàn toàn không xóa bản ghi, không đảo thứ tự vật lý vĩnh viễn và không gộp cố định các bảng gốc trên đĩa.",
    "source": "SGK Tin học 11 (KNTT) - Bài 12: Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu"
  },
  {
    "id": "t6-017",
    "sub": "mo-hinh-quan-he",
    "difficulty": 2,
    "lang": "",
    "question": "Một phòng khám trước đây lưu hồ sơ bệnh nhân bằng nhiều tệp bảng tính rời rạc ở từng phòng ban, nay chuyển sang Hệ CSDL quan hệ dùng chung. Lợi ích nổi bật nào đạt được nhờ sự chuyển đổi này?",
    "code": "",
    "svg": "",
    "options": [
      "Giảm dư thừa dữ liệu, kiểm soát ràng buộc tự động và cho phép nhiều nhân viên truy cập đồng thời an toàn.",
      "Loại bỏ hoàn toàn nhu cầu sao lưu dữ liệu định kỳ vì CSDL quan hệ không bao giờ gặp lỗi phần cứng.",
      "Cho phép mọi nhân viên phòng khám tự do sửa đổi mọi bảng dữ liệu mà không cần phân quyền tài khoản.",
      "Tự động tạo ra chẩn đoán `y` khoa thay cho bác sĩ mà không cần nhập kết quả xét nghiệm vào hệ thống."
    ],
    "answer": 0,
    "explanation": "Chuyển từ các tệp rời rạc sang Hệ CSDL quan hệ giúp tập trung dữ liệu dùng chung, hạn chế lưu trùng lặp, tự động thực thi ràng buộc toàn vẹn (khóa chính, khóa ngoài, miền giá trị) và hỗ trợ nhiều người dùng truy cập đồng thời có kiểm soát. CSDL vẫn cần sao lưu phòng sự cố phần cứng và vẫn phải phân quyền chặt chẽ theo vai trò; `DBMS` cũng không thể tự chẩn đoán `y` khoa thay bác sĩ.",
    "source": "SGK Tin học 11 (KNTT) - Bài 11: Cơ sở dữ liệu"
  },
  {
    "id": "t6-018",
    "sub": "mo-hinh-quan-he",
    "difficulty": 2,
    "lang": "",
    "question": "Cho bảng `KHOHANG` ban đầu gồm 4 cột (`MaHang`, `TenHang`, `DonGia`, `TonKho`) và 5 bản ghi. Sau khi nhân viên thêm 2 mặt hàng mới, sửa `DonGia` của 1 mặt hàng, xóa 1 mặt hàng ngừng kinh doanh và bổ sung 1 cột `NgayNhap`, bảng `KHOHANG` có bao nhiêu cột và bao nhiêu bản ghi?",
    "code": "",
    "svg": "",
    "options": [
      "4 cột và 6 bản ghi.",
      "5 cột và 6 bản ghi.",
      "5 cột và 7 bản ghi.",
      "4 cột và 5 bản ghi."
    ],
    "answer": 1,
    "explanation": "Ban đầu bảng có 4 cột và 5 bản ghi. Việc thêm 2 mặt hàng làm số bản ghi thành 7; sửa `DonGia` của 1 mặt hàng không làm đổi số bản ghi; xóa 1 mặt hàng làm số bản ghi còn 6. Việc bổ sung 1 cột `NgayNhap` làm số cột tăng từ 4 lên 5. Vì vậy sau tất cả thao tác bảng có 5 cột và 6 bản ghi. Các đáp án còn lại tính thiếu cột mới thêm, quên trừ bản ghi đã xóa hoặc tính nhầm thao tác sửa thành thêm/xóa.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-019",
    "sub": "mo-hinh-quan-he",
    "difficulty": 1,
    "lang": "sql",
    "question": "Trong CSDL quan hệ, mỗi hàng của một bảng thường biểu diễn điều gì?",
    "code": "",
    "svg": "",
    "options": [
      "Một bản ghi về một đối tượng",
      "Tên của toàn bộ CSDL",
      "Một lệnh SQL",
      "Một kiểu phông chữ"
    ],
    "answer": 0,
    "explanation": "Mỗi hàng (bản ghi) chứa các giá trị thuộc tính của một đối tượng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-020",
    "sub": "mo-hinh-quan-he",
    "difficulty": 1,
    "lang": "sql",
    "question": "Trong CSDL quan hệ, mỗi hàng của một bảng thường biểu diễn điều gì?",
    "code": "",
    "svg": "",
    "options": [
      "Một bản ghi về một đối tượng",
      "Tên của toàn bộ CSDL",
      "Một lệnh SQL",
      "Một kiểu phông chữ"
    ],
    "answer": 0,
    "explanation": "Mỗi hàng (bản ghi) chứa các giá trị thuộc tính của một đối tượng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-021",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 1,
    "lang": "",
    "question": "Một tập thuộc tính được chọn làm khóa chính (`PRIMARY KEY`) của một bảng quan hệ phải luôn thỏa mãn đồng thời hai điều kiện bắt buộc nào?",
    "code": "",
    "svg": "",
    "options": [
      "Giá trị duy nhất phân biệt các bản ghi (`UNIQUE`) và không được nhận giá trị rỗng (`NOT NULL`).",
      "Giá trị phải là số nguyên tăng dần liên tiếp (`INT`) và luôn đứng ở cột đầu tiên của bảng.",
      "Giá trị phải có độ dài chính xác 8 ký tự và không được chứa bất kỳ chữ số nào bên trong.",
      "Giá trị được phép để trống khi chưa nhập xong nhưng không được trùng lặp giữa hai bản ghi."
    ],
    "answer": 0,
    "explanation": "Khóa chính (`PRIMARY KEY`) dùng để xác định duy nhất mỗi bản ghi trong bảng nên bắt buộc thỏa mãn hai ràng buộc: không trùng lặp (`UNIQUE`) và không để trống (`NOT NULL`). Khóa chính có thể là kiểu `VARCHAR`, `DATE` hoặc khóa ghép nhiều cột và không bắt buộc đứng cột đầu tiên. Quy định độ dài 8 ký tự không chữ số là hoàn toàn không có trong lý thuyết CSDL. Khóa chính tuyệt đối không được phép để trống (`NULL`).",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-022",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 1,
    "lang": "",
    "question": "Trong bảng `SINHVIEN(MaSV, HoTen, NgaySinh, QueQuan)`, vì sao thuộc tính `HoTen` không phù hợp để chọn làm khóa chính của bảng?",
    "code": "",
    "svg": "",
    "options": [
      "Vì thuộc tính kiểu xâu ký tự `VARCHAR` không bao giờ được phép khai báo làm khóa chính trong SQL.",
      "Vì nhiều sinh viên khác nhau trong trường hoàn toàn có thể trùng họ tên nên không bảo đảm tính duy nhất.",
      "Vì độ dài họ tên của mỗi sinh viên thay đổi khác nhau nên hệ quản trị CSDL không thể lưu trữ được.",
      "Vì thuộc tính `HoTen` không nằm ở cột đầu tiên bên trái trong lược đồ bảng `SINHVIEN` đã cho."
    ],
    "answer": 1,
    "explanation": "Trong thực tế, nhiều sinh viên có thể có cùng họ và tên (ví dụ cùng là 'Nguyen Minh Anh'), nên `HoTen` vi phạm điều kiện duy nhất của khóa chính; cần dùng `MaSV` được cấp riêng cho từng sinh viên. Cột kiểu `VARCHAR` hoàn toàn làm khóa chính được (như `MaSV` dạng 'SV001'). Độ dài chuỗi thay đổi không cản trở việc lưu trữ, và vị trí cột không quyết định quyền làm khóa chính.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-023",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 1,
    "lang": "",
    "question": "Phát biểu nào sau đây đúng về số lượng khóa chính và số lượng thuộc tính cấu thành khóa chính trong một bảng quan hệ?",
    "code": "",
    "svg": "",
    "options": [
      "Một bảng có thể khai báo đồng thời nhiều khóa chính độc lập, nhưng mỗi khóa chính chỉ gồm một cột.",
      "Một bảng bắt buộc phải có ít nhất hai khóa chính để phòng trường hợp một khóa bị trùng giá trị.",
      "Mỗi bảng chỉ có tối đa một khóa chính, nhưng khóa chính đó có thể gồm một cột hoặc nhiều cột ghép lại.",
      "Một bảng chỉ có thể khai báo khóa chính gồm đúng một cột kiểu số nguyên tự tăng AUTO_INCREMENT."
    ],
    "answer": 2,
    "explanation": "Mỗi bảng quan hệ có tối đa một khóa chính (`PRIMARY KEY`); khóa chính đó có thể là khóa đơn (1 cột) hoặc khóa ghép (từ 2 cột trở lên cùng nhau xác định duy nhất bản ghi). Không thể khai báo hai `PRIMARY KEY` riêng biệt trên cùng một bảng (nếu cần thêm cột không trùng thì dùng `UNIQUE`). Khóa chính cũng không bắt buộc chỉ có một cột hay chỉ dùng số nguyên tự tăng.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-024",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 1,
    "lang": "",
    "question": "Trong thiết kế bảng quan hệ, khi nào người thiết kế cần sử dụng khóa chính ghép (khóa chính gồm nhiều thuộc tính)?",
    "code": "",
    "svg": "",
    "options": [
      "Khi bảng có quá nhiều cột dữ liệu nên một cột khóa chính không đủ dung lượng bộ nhớ để lưu mã.",
      "Khi bảng cần sắp xếp dữ liệu theo hai tiêu chí khác nhau trong các câu lệnh truy vấn `SELECT`.",
      "Khi người thiết kế muốn cho phép một số bản ghi trong bảng được quyền để trống giá trị khóa chính.",
      "Khi không có thuộc tính đơn lẻ nào đủ xác định duy nhất bản ghi mà phải kết hợp nhiều thuộc tính."
    ],
    "answer": 3,
    "explanation": "Khóa chính ghép được dùng khi từng thuộc tính riêng lẻ đều có thể lặp lại giữa các dòng, chỉ khi kết hợp chúng với nhau mới xác định duy nhất mỗi bản ghi (ví dụ cặp `MaHD` và `MaSP` trong chi tiết hóa đơn). Dung lượng lưu trữ, nhu cầu sắp xếp `ORDER BY` không phải lý do tạo khóa chính ghép. Dù là khóa chính ghép thì mọi cột thành phần trong khóa chính vẫn phải `NOT NULL`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-025",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 1,
    "lang": "",
    "question": "Cho bảng `NHANVIEN(MaNV, HoTen, PhongBan, NgayVaoLam, Luong)` của một doanh nghiệp, trong đó mỗi nhân viên được cấp một mã định danh riêng không trùng nhau. Thuộc tính nào nên chọn làm khóa chính?",
    "code": "",
    "svg": "",
    "options": [
      "Thuộc tính `MaNV` vì mỗi nhân viên có một mã riêng duy nhất, ổn định và không bao giờ để trống.",
      "Thuộc tính `PhongBan` vì tên phòng ban ngắn gọn và giúp nhóm các nhân viên làm việc chung một chỗ.",
      "Thuộc tính `NgayVaoLam` vì ngày tuyển dụng luôn chính xác theo định dạng `DATE` của hệ quản trị CSDL.",
      "Thuộc tính Luong vì mức lương là giá trị số giúp hệ thống dễ dàng so sánh và sắp xếp tăng dần."
    ],
    "answer": 0,
    "explanation": "`MaNV` được cấp riêng cho từng nhân viên nên bảo đảm tính duy nhất và không rỗng, phù hợp nhất làm khóa chính. `PhongBan` lặp lại ở mọi nhân viên cùng phòng. `NgayVaoLam` có thể trùng nhau khi nhiều người vào làm cùng ngày. Luong cũng có thể trùng nhau giữa nhiều nhân viên cùng bậc lương và thường xuyên thay đổi.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-026",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 1,
    "lang": "",
    "question": "Điểm khác biệt cơ bản giữa ràng buộc khóa chính (`PRIMARY KEY`) và ràng buộc khóa cấm trùng lặp (`UNIQUE`) trong một bảng quan hệ là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Ràng buộc `UNIQUE` chỉ áp dụng cho cột số nguyên, còn `PRIMARY KEY` chỉ áp dụng cho cột chuỗi ký tự.",
      "Mỗi bảng chỉ có một `PRIMARY KEY` và không cho `NULL`, còn bảng có thể có nhiều ràng buộc `UNIQUE`.",
      "Ràng buộc `UNIQUE` cho phép hai bản ghi trùng nhau ở cột đó, còn `PRIMARY KEY` thì cấm hoàn toàn.",
      "Ràng buộc `PRIMARY KEY` chỉ dùng để sắp xếp hiển thị, còn `UNIQUE` dùng để tạo liên kết giữa các bảng."
    ],
    "answer": 1,
    "explanation": "Trong một bảng chỉ có duy nhất một `PRIMARY KEY` và các cột thuộc `PRIMARY KEY` không được nhận `NULL`; trong khi đó một bảng có thể định nghĩa nhiều ràng buộc `UNIQUE` khác nhau (ví dụ Email, SoCCCD) để chống trùng lặp trên các thuộc tính bổ sung. Cả hai ràng buộc đều áp dụng được cho nhiều kiểu dữ liệu và đều cấm trùng lặp các giá trị khác `NULL`. `PRIMARY KEY` có vai trò định danh bản ghi và thường làm đích tham chiếu cho khóa ngoài chứ không chỉ để sắp xếp.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-027",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 2,
    "lang": "",
    "question": "Bảng `MONHOC` có khóa chính là `MaMon` và đang chứa các bản ghi:\n('`TH11`', 'Tin hoc 11', 2)\n('`TO11`', 'Toan 11', 4)\n('`VL11`', 'Vat li 11', 3)\nKhi thực hiện thêm bản ghi nào sau đây thì Hệ `QTCSDL` sẽ từ chối do vi phạm ràng buộc khóa chính?",
    "code": "",
    "svg": "",
    "options": [
      "Thêm bản ghi ('HH11', 'Hoa hoc 11', 3) có số tiết trùng với môn Vat li 11.",
      "Thêm bản ghi ('TH12', 'Tin hoc 11', 2) có tên môn trùng với một môn đã có.",
      "Thêm bản ghi ('`TO11`', 'Toan nang cao', 5) có `MaMon` trùng với bản ghi đã tồn tại.",
      "Thêm bản ghi ('SH11', 'Sinh hoc 11', 2) có mã môn mới và số tiết bằng 2."
    ],
    "answer": 2,
    "explanation": "Do `MaMon` là khóa chính nên giá trị '`TO11`' đã xuất hiện trong bảng; việc thêm một bản ghi mới cũng mang `MaMon = 'TO11'` vi phạm tính duy nhất của khóa chính và bị Hệ `QTCSDL` từ chối. Các bản ghi có mã 'HH11', 'TH12', 'SH11' đều có giá trị khóa chính mới chưa tồn tại nên hoàn toàn hợp lệ (các cột thông thường không khai báo `UNIQUE` như TenMon hay SoTiet vẫn được phép trùng giá trị).",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-028",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 2,
    "lang": "",
    "question": "Bảng `THIETBI(MaTB, TenTB, TinhTrang, GhiChu)` có khóa chính là `MaTB`. Thao tác nào sau đây bị Hệ `QTCSDL` từ chối do vi phạm ràng buộc khóa chính?",
    "code": "",
    "svg": "",
    "options": [
      "Thêm bản ghi ('TB05', 'May chieu', 'Tot', `NULL`) khi mã TB05 chưa có trong bảng.",
      "Cập nhật cột `TinhTrang` của bản ghi có `MaTB = 'TB01'` thành giá trị 'Bao tri'.",
      "Thêm bản ghi ('TB06', 'May chieu', 'Moi', 'Phong 201') có cùng tên với TB05.",
      "Thêm bản ghi (`NULL`, 'Loa tro giang', 'Tot', 'Phong 102') với `MaTB` để rỗng."
    ],
    "answer": 3,
    "explanation": "Khóa chính `MaTB` bắt buộc thỏa mãn ràng buộc `NOT NULL`, nên thao tác thêm bản ghi có `MaTB` nhận giá trị `NULL` sẽ bị Hệ `QTCSDL` từ chối ngay lập tức. Để `NULL` ở cột `GhiChu` không phải khóa chính là hợp lệ. Sửa `TinhTrang` của bản ghi hiện có hoặc thêm mã mới 'TB06' dù trùng tên thiết bị đều không vi phạm khóa chính `MaTB`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-029",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 2,
    "lang": "",
    "question": "Trong CSDL bán hàng, bảng `CHITIET_HOADON(MaHD, MaSP, SoLuong, DonGiaBan)` lưu danh sách sản phẩm trong từng hóa đơn. Biết một hóa đơn có thể mua nhiều sản phẩm khác nhau, một sản phẩm có thể nằm trong nhiều hóa đơn, và trong cùng một hóa đơn mỗi sản phẩm chỉ ghi một dòng. Khóa chính phù hợp nhất là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Khóa chính ghép (`MaHD`, `MaSP`) vì cặp mã hóa đơn và mã sản phẩm xác định duy nhất từng dòng chi tiết.",
      "Khóa chính đơn `MaHD` vì mỗi hóa đơn bán hàng chỉ xuất hiện duy nhất một dòng trong bảng chi tiết.",
      "Khóa chính đơn `MaSP` vì mỗi sản phẩm trong cửa hàng có mã riêng không trùng với sản phẩm khác.",
      "Khóa chính ghép (`SoLuong`, `DonGiaBan`) vì hai giá trị số này giúp tính thành tiền cho từng dòng."
    ],
    "answer": 0,
    "explanation": "Vì một hóa đơn có nhiều sản phẩm nên `MaHD` lặp lại; một sản phẩm bán ở nhiều hóa đơn nên `MaSP` cũng lặp lại; chỉ khi kết hợp cặp (`MaHD`, `MaSP`) mới xác định duy nhất mỗi dòng chi tiết trong hóa đơn. Chọn riêng `MaHD` hoặc riêng `MaSP` đều không đảm bảo duy nhất. Cặp (`SoLuong`, `DonGiaBan`) hoàn toàn có thể trùng nhau giữa nhiều dòng hóa đơn khác nhau.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-030",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 2,
    "lang": "",
    "question": "Trường `THPT` tổ chức các câu lạc bộ ngoại khóa và lưu danh sách tham gia ở bảng `THAMGIA(MaHS, MaCLB, NgayGiaNhap, VaiTro)`. Mỗi học sinh được tham gia nhiều câu lạc bộ nhưng chỉ được đăng ký tối đa một lần vào mỗi câu lạc bộ. Khóa chính phù hợp nhất cho bảng `THAMGIA` là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Khóa chính đơn `MaHS` vì mỗi học sinh trong trường có một mã định danh riêng biệt.",
      "Khóa chính ghép (`MaHS`, `MaCLB`) vì mỗi học sinh chỉ xuất hiện tối đa một lần ở mỗi CLB.",
      "Khóa chính đơn `MaCLB` vì mỗi câu lạc bộ có tên và mã hoạt động khác nhau trong trường.",
      "Khóa chính ghép (`NgayGiaNhap`, `VaiTro`) vì ngày gia nhập và vai trò mô tả rõ quá trình tham gia."
    ],
    "answer": 1,
    "explanation": "Một học sinh có thể tham gia nhiều CLB (`MaHS` lặp lại) và một CLB có nhiều học sinh (`MaCLB` lặp lại), nhưng quy ước mỗi học sinh chỉ đăng ký một lần vào một CLB cụ thể nên cặp (`MaHS`, `MaCLB`) là duy nhất và tối thiểu. Chọn đơn lẻ `MaHS` sẽ cấm học sinh tham gia CLB thứ hai; chọn đơn lẻ `MaCLB` sẽ khiến mỗi CLB chỉ chứa được 1 học sinh; cặp (`NgayGiaNhap`, `VaiTro`) có thể trùng giữa nhiều học sinh cùng gia nhập làm 'Thanh vien' trong một ngày.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-031",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 2,
    "lang": "",
    "question": "Trong CSDL quản lý âm nhạc (`SGK` Tin học 11 `KNTT`), bảng `BANTHUAM(idBanthuam, idBannhac, idCasi)` dùng idBanthuam làm khóa chính. Nếu quy ước mỗi ca sĩ chỉ thu âm mỗi bản nhạc một lần duy nhất, nên khai báo thêm ràng buộc nào?",
    "code": "",
    "svg": "",
    "options": [
      "Khai báo thêm một khóa chính thứ hai `PRIMARY KEY` cho cặp cột (idBannhac, idCasi).",
      "Khai báo ràng buộc `UNIQUE` riêng lẻ cho cột idBannhac và `UNIQUE` riêng lẻ cho cột idCasi.",
      "Khai báo ràng buộc cấm trùng lặp `UNIQUE` cho cặp thuộc tính (idBannhac, idCasi).",
      "Xóa bỏ khóa chính idBanthuam rồi để bảng không có bất kỳ ràng buộc khóa nào nữa."
    ],
    "answer": 2,
    "explanation": "Khi idBanthuam đã là khóa chính (`PRIMARY KEY`), để ngăn việc nhập lặp cùng một cặp (bản nhạc, ca sĩ), ta khai báo ràng buộc `UNIQUE` trên cặp (idBannhac, idCasi). Một bảng không thể có hai `PRIMARY KEY` cùng lúc. Nếu đặt `UNIQUE` riêng lẻ cho từng cột thì mỗi bản nhạc chỉ do 1 ca sĩ thu âm và mỗi ca sĩ chỉ được thu 1 bài (sai yêu cầu). Bỏ hết khóa sẽ mất kiểm soát trùng lặp bản ghi.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-032",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 2,
    "lang": "",
    "question": "Bảng `MUONSACH(MaDG, MaSach, NgayMuon, HanTra)` lưu lịch sử mượn sách tại thư viện. Biết một độc giả có thể mượn lại cùng một cuốn sách vào những ngày khác nhau (nhưng trong cùng một ngày chỉ mượn cuốn đó tối đa một lần). Vì sao cặp (`MaDG`, `MaSach`) chưa đủ làm khóa chính?",
    "code": "",
    "svg": "",
    "options": [
      "Vì hệ quản trị CSDL không hỗ trợ khai báo khóa chính ghép gồm đúng hai thuộc tính kiểu chuỗi.",
      "Vì một cuốn sách chỉ có thể được mượn bởi duy nhất một độc giả trong suốt thời gian hoạt động.",
      "Vì cột `NgayMuon` có kiểu `DATE` nên bắt buộc mọi bảng chứa cột ngày đều phải dùng `NgayMuon` làm khóa đơn.",
      "Vì khi cùng độc giả mượn lại chính cuốn sách đó ở ngày khác sẽ bị trùng cặp (`MaDG`, `MaSach`); cần ghép thêm `NgayMuon`."
    ],
    "answer": 3,
    "explanation": "Nếu chỉ dùng (`MaDG`, `MaSach`) làm khóa chính thì lần thứ hai độc giả quay lại mượn đúng cuốn sách đó vào ngày khác sẽ bị từ chối vì trùng khóa; do đó phải dùng khóa chính ghép 3 cột (`MaDG`, `MaSach`, `NgayMuon`). Hệ `QTCSDL` hoàn toàn hỗ trợ khóa ghép 2 cột chuỗi. Một cuốn sách được nhiều độc giả mượn luân phiên. Cột kiểu `DATE` không bắt buộc phải làm khóa chính đơn lẻ.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-033",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 2,
    "lang": "",
    "question": "Quan sát dữ liệu mẫu của bảng `BANGDIEM` dưới đây:\n`MaHS` | `MaMon` | `HocKy` | `DiemTB`\n`HS01` | `TIN`   | 1     | 8.5\n`HS01` | `TIN`   | 2     | 9.0\n`HS01` | `TOAN`  | 1     | 8.0\n`HS02` | `TIN`   | 1     | 7.5\nDựa vào dữ liệu trên, tập thuộc tính nào là khóa chính hợp lệ và tối thiểu?",
    "code": "",
    "svg": "",
    "options": [
      "(`MaHS`, `MaMon`, `HocKy`) vì ba cột này kết hợp lại phân biệt hoàn toàn mọi dòng điểm theo từng học kỳ.",
      "(`MaHS`, `MaMon`) vì hai dòng đầu tiên có giá trị điểm trung bình khác nhau là 8.5 và 9.0.",
      "(`MaHS`, `HocKy`) vì mỗi học sinh chỉ có một học kỳ 1 và một học kỳ 2 trong mỗi năm học.",
      "(`MaMon`, `DiemTB`) vì mỗi môn học ở các dòng trên đều đang mang giá trị điểm trung bình khác nhau."
    ],
    "answer": 0,
    "explanation": "Xét dữ liệu mẫu: cặp (`MaHS`, `MaMon`) bị trùng ('`HS01`', '`TIN`') ở dòng 1 và dòng 2 nên không thể làm khóa chính; cặp (`MaHS`, `HocKy`) bị trùng ('`HS01`', 1) ở dòng 1 và dòng 3. Kết hợp (`MaHS`, `MaMon`, `HocKy`) phân biệt duy nhất từng bản ghi điểm theo học sinh, môn học và học kỳ. Cặp (`MaMon`, `DiemTB`) về mặt nghiệp vụ không thể làm khóa vì hai học sinh khác nhau hoàn toàn có thể đạt cùng điểm trung bình ở một môn.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-034",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 2,
    "lang": "",
    "question": "Bảng `DANGKY_THI(MaTS, MaMon, PhongThi)` có khóa chính ghép là (`MaTS`, `MaMon`) và đã chứa bản ghi ('`TS01`', '`TIN`', '`P101`'). Nếu thêm tiếp bản ghi ('`TS01`', '`TOAN`', '`P102`') thì Hệ `QTCSDL` xử lý thế nào?",
    "code": "",
    "svg": "",
    "options": [
      "Từ chối thêm mới vì giá trị `MaTS = 'TS01'` đã xuất hiện ở bản ghi trước đó.",
      "Chấp nhận thêm mới vì khóa chính ghép chỉ vi phạm khi trùng đồng thời cả `MaTS` lẫn `MaMon`.",
      "Tự động ghi đè bản ghi ('`TS01`', '`TIN`', '`P101`') bằng bản ghi ('`TS01`', '`TOAN`', '`P102`').",
      "Tự động đổi mã '`TS01`' của bản ghi mới thành 'TS02' để tránh trùng lặp khóa chính."
    ],
    "answer": 1,
    "explanation": "Với khóa chính ghép (`MaTS`, `MaMon`), tính duy nhất được kiểm tra trên toàn bộ cặp giá trị. Bản ghi cũ có cặp ('`TS01`', '`TIN`') còn bản ghi mới có cặp ('`TS01`', '`TOAN`') khác nhau ở cột `MaMon` nên hoàn toàn hợp lệ và được chấp nhận. Hệ `QTCSDL` không cấm trùng một cột thành phần của khóa ghép, cũng không tự ghi đè hay tự đổi mã thí sinh.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-035",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 2,
    "lang": "",
    "question": "Trong CSDL âm nhạc `SGK` Tin học 11 (`KNTT`), vì sao bảng `NHACSI` dùng thêm cột idNhacsi kiểu số nguyên tự tăng làm khóa chính thay vì dùng trực tiếp cột `TenNhacsi`?",
    "code": "",
    "svg": "",
    "options": [
      "Vì cột kiểu số nguyên tự tăng cho phép bỏ trống giá trị khi chưa biết tên nhạc sĩ sáng tác.",
      "Vì trong bảng quan hệ chỉ cho phép cột có tiền tố `id` mới được phép đứng làm khóa chính.",
      "Vì tên nhạc sĩ có thể trùng hoặc dài, còn mã số tự tăng đảm bảo duy nhất, ngắn gọn và ổn định khi liên kết.",
      "Vì hệ quản trị CSDL không thể lưu trữ tiếng Việt có dấu nếu cột đó đồng thời là khóa chính."
    ],
    "answer": 2,
    "explanation": "Dùng khóa nhân tạo tự tăng như idNhacsi giúp đảm bảo tuyệt đối tính duy nhất (tránh trùng tên), giá trị ngắn gọn không thay đổi và tiết kiệm bộ nhớ khi làm khóa ngoài ở bảng `BANNHAC`. Khóa chính không bao giờ được bỏ trống (`NULL`). Tên cột không bắt buộc có tiền tố `id`, và Hệ `QTCSDL` vẫn lưu được tiếng Việt trên cột khóa chính bình thường.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-036",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 2,
    "lang": "",
    "question": "Trong bảng `TAIKHOAN(MaTK, TenDangNhap, HoTen, Email)` của một cổng học trực tuyến, cột `MaTK` đã được chọn làm khóa chính. Để ngăn hai người dùng đăng ký trùng cùng một `TenDangNhap`, người quản trị nên áp dụng ràng buộc nào cho `TenDangNhap`?",
    "code": "",
    "svg": "",
    "options": [
      "Khai báo `TenDangNhap` là khóa ngoài (`FOREIGN KEY`) tham chiếu ngược lại chính cột `MaTK`.",
      "Khai báo `TenDangNhap` là khóa chính thứ hai (`PRIMARY KEY`) song song với cột `MaTK`.",
      "Đổi kiểu dữ liệu của cột `TenDangNhap` sang kiểu số nguyên `INT` để máy tự đánh số thứ tự.",
      "Khai báo ràng buộc cấm trùng lặp `UNIQUE` (kết hợp `NOT NULL`) cho cột `TenDangNhap`."
    ],
    "answer": 3,
    "explanation": "Khi bảng đã có khóa chính `MaTK`, cột `TenDangNhap` cần đảm bảo không trùng giữa các tài khoản nên khai báo ràng buộc `UNIQUE` (cùng `NOT NULL`). Không thể khai báo hai `PRIMARY KEY` trong một bảng. Tham chiếu khóa ngoài sang `MaTK` là vô nghĩa vì hai giá trị khác bản chất. Đổi sang kiểu `INT` không giải quyết yêu cầu lưu tên đăng nhập dạng chữ và cũng không tự chống trùng lặp.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-037",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 1,
    "lang": "sql",
    "question": "Bảng `HOCSINH(MaHS, HoTen, Lop)` cần chọn trường làm khóa chính. Trường nào phù hợp nhất nếu mỗi học sinh có một mã riêng?",
    "code": "",
    "svg": "",
    "options": [
      "`MaHS`",
      "`HoTen`",
      "Lop",
      "`HoTen` và Lop luôn ghép thành khóa"
    ],
    "answer": 0,
    "explanation": "Mã học sinh duy nhất và không rỗng có thể nhận diện mỗi bản ghi.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-038",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 1,
    "lang": "sql",
    "question": "Bảng `HOCSINH(MaHS, HoTen, Lop)` cần chọn trường làm khóa chính. Trường nào phù hợp nhất nếu mỗi học sinh có một mã riêng?",
    "code": "",
    "svg": "",
    "options": [
      "`MaHS`",
      "`HoTen`",
      "Lop",
      "`HoTen` và Lop luôn ghép thành khóa"
    ],
    "answer": 0,
    "explanation": "Mã học sinh duy nhất và không rỗng có thể nhận diện mỗi bản ghi.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-039",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 1,
    "lang": "sql",
    "question": "Bảng `HOCSINH(MaHS, HoTen, Lop)` cần chọn trường làm khóa chính. Trường nào phù hợp nhất nếu mỗi học sinh có một mã riêng?",
    "code": "",
    "svg": "",
    "options": [
      "`MaHS`",
      "`HoTen`",
      "Lop",
      "`HoTen` và Lop luôn ghép thành khóa"
    ],
    "answer": 0,
    "explanation": "Mã học sinh duy nhất và không rỗng có thể nhận diện mỗi bản ghi.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-040",
    "sub": "khoa-chinh-rang-buoc",
    "difficulty": 1,
    "lang": "sql",
    "question": "Bảng `HOCSINH(MaHS, HoTen, Lop)` cần chọn trường làm khóa chính. Trường nào phù hợp nhất nếu mỗi học sinh có một mã riêng?",
    "code": "",
    "svg": "",
    "options": [
      "`MaHS`",
      "`HoTen`",
      "Lop",
      "`HoTen` và Lop luôn ghép thành khóa"
    ],
    "answer": 0,
    "explanation": "Mã học sinh duy nhất và không rỗng có thể nhận diện mỗi bản ghi.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-041",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 1,
    "lang": "",
    "question": "Quan sát sơ đồ liên kết giữa hai bảng trong CSDL quản lý âm nhạc dưới đây. Vai trò của thuộc tính idNhacsi trong từng bảng là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 460 145\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ liên kết NHACSI và BANNHAC\"><rect x=\"0\" y=\"0\" width=\"460\" height=\"145\" fill=\"#ffffff\" rx=\"10\"/><polyline points=\"183,62 229,62 229,126 275,126\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"183\" cy=\"62\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"275\" cy=\"126\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"195\" y=\"55\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#b91c1c\">1</text><text x=\"262\" y=\"119\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#b91c1c\">∞</text><rect x=\"18\" y=\"20\" width=\"165\" height=\"108\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\" rx=\"6\"/><path d=\"M 24,20 L 177,20 Q 183,20 183,26 L 183,50 L 18,50 L 18,26 Q 18,20 24,20 Z\" fill=\"#1e293b\"/><text x=\"100.5\" y=\"40\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#ffffff\">NHACSI</text><rect x=\"26\" y=\"54\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1\"/><text x=\"39\" y=\"65.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\">PK</text><text x=\"58\" y=\"67\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">idNhacsi</text><line x1=\"19\" y1=\"74\" x2=\"182\" y2=\"74\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"28\" y=\"91\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">TenNhacsi</text><line x1=\"19\" y1=\"98\" x2=\"182\" y2=\"98\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"28\" y=\"115\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">NamSinh</text><rect x=\"275\" y=\"12\" width=\"168\" height=\"132\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\" rx=\"6\"/><path d=\"M 281,12 L 437,12 Q 443,12 443,18 L 443,42 L 275,42 L 275,18 Q 275,12 281,12 Z\" fill=\"#1e293b\"/><text x=\"359.0\" y=\"32\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#ffffff\">BANNHAC</text><rect x=\"283\" y=\"46\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1\"/><text x=\"296\" y=\"57.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\">PK</text><text x=\"315\" y=\"59\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">idBannhac</text><line x1=\"276\" y1=\"66\" x2=\"442\" y2=\"66\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"285\" y=\"83\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">TenBannhac</text><line x1=\"276\" y1=\"90\" x2=\"442\" y2=\"90\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"285\" y=\"107\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">NamST</text><line x1=\"276\" y1=\"114\" x2=\"442\" y2=\"114\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><rect x=\"283\" y=\"118\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1\"/><text x=\"296\" y=\"129.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">FK</text><text x=\"315\" y=\"131\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">idNhacsi</text></svg>",
    "options": [
      "Là khóa chính (PK) trong bảng `NHACSI` và là khóa ngoài (FK) trong bảng `BANNHAC`.",
      "Là khóa ngoài (FK) trong bảng `NHACSI` và là khóa chính (PK) trong bảng `BANNHAC`.",
      "Là khóa chính (PK) ở cả hai bảng `NHACSI` và `BANNHAC` để ngăn nhạc sĩ sáng tác nhiều bài.",
      "Là thuộc tính mô tả thông thường không mang vai trò khóa ở cả `NHACSI` lẫn `BANNHAC`."
    ],
    "answer": 0,
    "explanation": "Theo sơ đồ quan hệ 1–nhiều (1 — ∞), mỗi nhạc sĩ có thể sáng tác nhiều bản nhạc. Do đó idNhacsi là khóa chính (PK) định danh duy nhất nhạc sĩ ở bảng cha `NHACSI` và đóng vai trò khóa ngoài (FK) ở bảng con `BANNHAC` để tham chiếu về bảng `NHACSI`. Các phương án đảo ngược vai trò PK/FK, gán PK cho cả hai bảng hay phủ nhận vai trò khóa đều sai so với sơ đồ.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-042",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 1,
    "lang": "",
    "question": "Trong mô hình CSDL quan hệ, khái niệm khóa ngoài (`FOREIGN KEY`) được hiểu đúng như thế nào?",
    "code": "",
    "svg": "",
    "options": [
      "Một cột chứa tên người quản trị được phép đăng nhập từ bên ngoài mạng nội bộ vào máy chủ.",
      "Một cột hoặc nhóm cột trong bảng tham chiếu đến khóa chính của bảng khác để tạo liên kết dữ liệu.",
      "Một cột chứa mật khẩu mã hóa dùng để bảo vệ tệp CSDL không bị sao chép ra ổ đĩa ngoài.",
      "Một cột chỉ được phép nhận giá trị rỗng `NULL` và không bao giờ xuất hiện trong các bảng liên quan."
    ],
    "answer": 1,
    "explanation": "Khóa ngoài (`FOREIGN KEY`) là thuộc tính (hoặc nhóm thuộc tính) trong bảng con tham chiếu đến khóa chính (hoặc khóa duy nhất) của một bảng khác (bảng cha), dùng để thiết lập liên kết và đảm bảo toàn vẹn tham chiếu giữa các bảng. Khóa ngoài không liên quan đến đăng nhập từ xa, không phải mật khẩu mã hóa và không phải cột chỉ chứa giá trị `NULL`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-043",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 1,
    "lang": "",
    "question": "Khi so sánh đặc điểm giá trị của khóa chính (PK) ở bảng cha và khóa ngoài (FK) ở bảng con trong quan hệ 1–nhiều, nhận xét nào sau đây là đúng?",
    "code": "",
    "svg": "",
    "options": [
      "Giá trị ở cột khóa ngoài bắt buộc phải duy nhất giống hệt khóa chính, không bao giờ được lặp lại.",
      "Giá trị ở cột khóa chính được phép lặp lại nhiều lần, còn giá trị ở cột khóa ngoài phải duy nhất.",
      "Giá trị ở cột khóa chính không được lặp lại, còn giá trị ở cột khóa ngoài có thể lặp lại ở nhiều dòng.",
      "Cả giá trị ở cột khóa chính lẫn giá trị ở cột khóa ngoài đều phải khác nhau hoàn toàn giữa hai bảng."
    ],
    "answer": 2,
    "explanation": "Trong quan hệ 1–nhiều (ví dụ 1 lớp có nhiều học sinh), mỗi giá trị khóa chính ở bảng cha chỉ xuất hiện một lần duy nhất, còn giá trị khóa ngoài tương ứng ở bảng con có thể lặp lại nhiều lần trên nhiều bản ghi cùng tham chiếu tới bản ghi cha đó. Nếu cấm khóa ngoài lặp lại thì quan hệ bị thu hẹp thành 1–1. Khóa chính không bao giờ được lặp lại, và giá trị khóa ngoài phải khớp với giá trị khóa chính đã tồn tại chứ không phải khác hoàn toàn.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-044",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 1,
    "lang": "",
    "question": "Quan sát sơ đồ liên kết giữa bảng `LOPHOC` và bảng `HOCVIEN` dưới đây (một lớp có nhiều học viên, mỗi học viên thuộc đúng một lớp). Quy tắc đặt khóa ngoài nào được thể hiện đúng trong sơ đồ?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 460 145\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ liên kết LOPHOC và HOCVIEN\"><rect x=\"0\" y=\"0\" width=\"460\" height=\"145\" fill=\"#ffffff\" rx=\"10\"/><polyline points=\"183,62 229,62 229,126 275,126\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"183\" cy=\"62\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"275\" cy=\"126\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"195\" y=\"55\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#b91c1c\">1</text><text x=\"262\" y=\"119\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#b91c1c\">∞</text><rect x=\"18\" y=\"20\" width=\"165\" height=\"108\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\" rx=\"6\"/><path d=\"M 24,20 L 177,20 Q 183,20 183,26 L 183,50 L 18,50 L 18,26 Q 18,20 24,20 Z\" fill=\"#1e293b\"/><text x=\"100.5\" y=\"40\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#ffffff\">LOPHOC</text><rect x=\"26\" y=\"54\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1\"/><text x=\"39\" y=\"65.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\">PK</text><text x=\"58\" y=\"67\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">MaLop</text><line x1=\"19\" y1=\"74\" x2=\"182\" y2=\"74\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"28\" y=\"91\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">TenLop</text><line x1=\"19\" y1=\"98\" x2=\"182\" y2=\"98\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"28\" y=\"115\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">GVCN</text><rect x=\"275\" y=\"12\" width=\"168\" height=\"132\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\" rx=\"6\"/><path d=\"M 281,12 L 437,12 Q 443,12 443,18 L 443,42 L 275,42 L 275,18 Q 275,12 281,12 Z\" fill=\"#1e293b\"/><text x=\"359.0\" y=\"32\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#ffffff\">HOCVIEN</text><rect x=\"283\" y=\"46\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1\"/><text x=\"296\" y=\"57.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\">PK</text><text x=\"315\" y=\"59\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">MaHV</text><line x1=\"276\" y1=\"66\" x2=\"442\" y2=\"66\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"285\" y=\"83\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">HoTen</text><line x1=\"276\" y1=\"90\" x2=\"442\" y2=\"90\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"285\" y=\"107\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">NgaySinh</text><line x1=\"276\" y1=\"114\" x2=\"442\" y2=\"114\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><rect x=\"283\" y=\"118\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1\"/><text x=\"296\" y=\"129.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">FK</text><text x=\"315\" y=\"131\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">MaLop</text></svg>",
    "options": [
      "Đặt khóa ngoài `MaHV` trong bảng `LOPHOC` để bảng `LOPHOC` tham chiếu ngược sang bảng `HOCVIEN`.",
      "Đặt khóa ngoài `TenLop` trong bảng `HOCVIEN` thay vì dùng `MaLop` để tránh phải lưu mã lớp học.",
      "Không cần khóa ngoài ở bảng nào mà chỉ cần xếp thứ tự hàng ở hai bảng giống hệt nhau là đủ.",
      "Đặt khóa ngoài `MaLop` ở bảng phía nhiều (`HOCVIEN`) tham chiếu tới khóa chính `MaLop` của bảng phía một (`LOPHOC`)."
    ],
    "answer": 3,
    "explanation": "Trong quan hệ 1–nhiều, khóa ngoài luôn được đặt ở bảng phía nhiều (`HOCVIEN`) và tham chiếu đến khóa chính của bảng phía một (`LOPHOC`), cụ thể là `HOCVIEN`.`MaLop` tham chiếu `LOPHOC`.`MaLop`. Nếu đặt `MaHV` trong `LOPHOC` sẽ không thể lưu nhiều học viên cho một lớp mà giữ tính nguyên tử. Dùng `TenLop` gây dư thừa và dễ sai khi đổi tên lớp. Bảng quan hệ không liên kết bằng số thứ tự hàng.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-045",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 2,
    "lang": "",
    "question": "Thay vì lưu lặp lại `HoTenTG`, `QuocTich`, `NamSinhTG` của tác giả trong mỗi bản ghi của bảng `DAUSACH`, người thiết kế tách thành hai bảng `TACGIA` và `DAUSACH` rồi liên kết qua mã `MaTG`. Lợi ích trực tiếp nhất của cách thiết kế này là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Tránh dư thừa dữ liệu tác giả và đảm bảo nhất quán khi chỉ cần sửa thông tin tác giả tại một nơi duy nhất.",
      "Giúp mỗi đầu sách có thể bỏ trống hoàn toàn tên sách mà vẫn tra cứu được thông tin từ bảng tác giả.",
      "Giúp xóa bỏ hoàn toàn nhu cầu khai báo khóa chính cho cả bảng `TACGIA` lẫn bảng `DAUSACH` trong CSDL.",
      "Làm giảm số lượng bảng trong CSDL xuống mức tối thiểu để không bao giờ phải dùng phép nối bảng SQL."
    ],
    "answer": 0,
    "explanation": "Tách bảng và liên kết qua khóa ngoài `MaTG` giúp thông tin mô tả của mỗi tác giả chỉ lưu đúng một lần trong bảng `TACGIA`; nhờ đó tiết kiệm dung lượng, tránh lặp dữ liệu và khi cần cập nhật thông tin tác giả chỉ phải sửa tại một bản ghi duy nhất, bảo đảm nhất quán toàn CSDL. Việc tách bảng không cho phép bỏ trống tên sách, vẫn cần khóa chính ở mỗi bảng và làm tăng số bảng (từ 1 thành 2) chứ không giảm số bảng.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-046",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 2,
    "lang": "",
    "question": "Quan sát sơ đồ liên kết ba bảng `KHACHHANG`, `DONHANG` và `CHITIET_DH` dưới đây. Phát biểu nào mô tả đúng chuỗi liên kết khóa ngoài trong sơ đồ?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 620 150\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ liên kết KHACHHANG, DONHANG và CHITIET_DH\"><rect x=\"0\" y=\"0\" width=\"620\" height=\"150\" fill=\"#ffffff\" rx=\"10\"/><polyline points=\"164,64 197,64 197,112 230,112\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"164\" cy=\"64\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"230\" cy=\"112\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"176\" y=\"57\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#b91c1c\">1</text><text x=\"217\" y=\"105\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#b91c1c\">∞</text><polyline points=\"382,64 415,64 415,56 448,56\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"382\" cy=\"64\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"448\" cy=\"56\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"394\" y=\"57\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#b91c1c\">1</text><text x=\"435\" y=\"49\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#b91c1c\">∞</text><rect x=\"12\" y=\"22\" width=\"152\" height=\"108\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\" rx=\"6\"/><path d=\"M 18,22 L 158,22 Q 164,22 164,28 L 164,52 L 12,52 L 12,28 Q 12,22 18,22 Z\" fill=\"#1e293b\"/><text x=\"88.0\" y=\"42\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#ffffff\">KHACHHANG</text><rect x=\"20\" y=\"56\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1\"/><text x=\"33\" y=\"67.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\">PK</text><text x=\"52\" y=\"69\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">MaKH</text><line x1=\"13\" y1=\"76\" x2=\"163\" y2=\"76\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"22\" y=\"93\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">TenKH</text><line x1=\"13\" y1=\"100\" x2=\"163\" y2=\"100\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"22\" y=\"117\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">SDT</text><rect x=\"230\" y=\"22\" width=\"152\" height=\"108\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\" rx=\"6\"/><path d=\"M 236,22 L 376,22 Q 382,22 382,28 L 382,52 L 230,52 L 230,28 Q 230,22 236,22 Z\" fill=\"#1e293b\"/><text x=\"306.0\" y=\"42\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#ffffff\">DONHANG</text><rect x=\"238\" y=\"56\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1\"/><text x=\"251\" y=\"67.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\">PK</text><text x=\"270\" y=\"69\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">MaDH</text><line x1=\"231\" y1=\"76\" x2=\"381\" y2=\"76\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"240\" y=\"93\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">NgayDat</text><line x1=\"231\" y1=\"100\" x2=\"381\" y2=\"100\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><rect x=\"238\" y=\"104\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1\"/><text x=\"251\" y=\"115.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">FK</text><text x=\"270\" y=\"117\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">MaKH</text><rect x=\"448\" y=\"14\" width=\"160\" height=\"132\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\" rx=\"6\"/><path d=\"M 454,14 L 602,14 Q 608,14 608,20 L 608,44 L 448,44 L 448,20 Q 448,14 454,14 Z\" fill=\"#1e293b\"/><text x=\"528.0\" y=\"34\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#ffffff\">CHITIET_DH</text><rect x=\"456\" y=\"48\" width=\"38\" height=\"16\" rx=\"3\" fill=\"#fce7f3\" stroke=\"#db2777\" stroke-width=\"1\"/><text x=\"475\" y=\"59.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"9.5\" font-weight=\"700\" fill=\"#be185d\">PK/FK</text><text x=\"500\" y=\"61\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">MaDH</text><line x1=\"449\" y1=\"68\" x2=\"607\" y2=\"68\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><rect x=\"456\" y=\"72\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1\"/><text x=\"469\" y=\"83.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\">PK</text><text x=\"488\" y=\"85\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">MaSP</text><line x1=\"449\" y1=\"92\" x2=\"607\" y2=\"92\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"458\" y=\"109\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">SoLuong</text><line x1=\"449\" y1=\"116\" x2=\"607\" y2=\"116\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"458\" y=\"133\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">DonGia</text></svg>",
    "options": [
      "`KHACHHANG`.MaKH là khóa ngoài tham chiếu `DONHANG`.MaDH; `DONHANG`.MaDH tham chiếu `CHITIET_DH`.`MaSP`.",
      "`DONHANG`.MaKH là khóa ngoài tham chiếu `KHACHHANG`.MaKH; `CHITIET_DH`.MaDH là khóa ngoài tham chiếu `DONHANG`.MaDH.",
      "`CHITIET_DH`.`MaSP` là khóa ngoài tham chiếu trực tiếp tới `KHACHHANG`.MaKH trong quan hệ một–nhiều.",
      "`DONHANG` không chứa khóa ngoài nào vì mỗi đơn hàng đã có sẵn khóa chính MaDH và cột NgayDat."
    ],
    "answer": 1,
    "explanation": "Theo sơ đồ: bảng `DONHANG` có khóa ngoài MaKH tham chiếu tới khóa chính `KHACHHANG`.MaKH (1 khách hàng đặt nhiều đơn hàng), và bảng `CHITIET_DH` có cột MaDH (vừa thuộc khóa chính ghép vừa là khóa ngoài) tham chiếu tới khóa chính `DONHANG`.MaDH (1 đơn hàng gồm nhiều dòng chi tiết). Các phát biểu còn lại đều đảo ngược chiều tham chiếu, nối sai cột `MaSP` sang MaKH hoặc phủ nhận sự tồn tại của khóa ngoài MaKH trong `DONHANG`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-047",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 2,
    "lang": "",
    "question": "Bảng `NHACSI` chỉ có ba bản ghi với idNhacsi lần lượt là 1, 2, 3. Bảng `BANNHAC` có khóa ngoài idNhacsi tham chiếu `NHACSI`.idNhacsi. Khi thêm bản ghi (10, 'Mua thu ha noi', 1985, 9) vào `BANNHAC` thì điều gì xảy ra?",
    "code": "",
    "svg": "",
    "options": [
      "Hệ `QTCSDL` tự động tạo thêm một nhạc sĩ mới có `idNhacsi = 9` trong bảng `NHACSI` rồi lưu bản nhạc.",
      "Hệ `QTCSDL` chấp nhận thêm bản nhạc bình thường và tự đổi giá trị idNhacsi từ 9 thành 1.",
      "Hệ `QTCSDL` từ chối thao tác thêm vì giá trị khóa ngoài 9 chưa tồn tại ở khóa chính bảng `NHACSI`.",
      "Hệ `QTCSDL` xóa toàn bộ ba bản ghi hiện có trong bảng `NHACSI` để chèn mới mã 9 vào bảng cha."
    ],
    "answer": 2,
    "explanation": "Theo ràng buộc toàn vẹn tham chiếu (referential integrity), mọi giá trị khác `NULL` của cột khóa ngoài ở bảng con phải khớp với một giá trị khóa chính đang tồn tại ở bảng cha. Vì `idNhacsi = 9` không có trong {1, 2, 3} của bảng `NHACSI`, Hệ `QTCSDL` lập tức từ chối lệnh thêm bản ghi này. Hệ `QTCSDL` không bao giờ tự bịa bản ghi cha mới, tự sửa mã thành 1 hay xóa dữ liệu bảng cha.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-048",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 2,
    "lang": "",
    "question": "Bảng `NHANVIEN` có khóa ngoài `MaPB` tham chiếu tới khóa chính `MaPB` của bảng `PHONGBAN` (ở chế độ ràng buộc tham chiếu mặc định). Nếu quản trị viên thực hiện lệnh xóa phòng ban '`PB02`' trong khi bảng `NHANVIEN` vẫn còn 6 nhân viên mang `MaPB = 'PB02'` thì kết quả là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Lệnh xóa thành công ngay lập tức và 6 nhân viên ở bảng `NHANVIEN` vẫn giữ nguyên mã '`PB02`' không hợp lệ.",
      "Lệnh xóa thành công và Hệ `QTCSDL` tự động chuyển cả 6 nhân viên sang phòng ban có mã 'PB01'.",
      "Lệnh xóa chỉ xóa được tên phòng ban nhưng vẫn giữ lại mã '`PB02`' làm bản ghi rỗng trong bảng `PHONGBAN`.",
      "Hệ `QTCSDL` từ chối lệnh xóa để ngăn 6 bản ghi nhân viên rơi vào trạng thái tham chiếu tới mã không tồn tại."
    ],
    "answer": 3,
    "explanation": "Ở chế độ ràng buộc toàn vẹn tham chiếu mặc định (RESTRICT / NO ACTION), Hệ `QTCSDL` không cho phép xóa một bản ghi ở bảng cha khi vẫn còn bản ghi ở bảng con đang tham chiếu tới nó, nhằm ngăn xuất hiện các bản ghi mồ côi mang mã phòng ban không tồn tại. Hệ `QTCSDL` không tự chuyển nhân viên sang phòng khác hay giữ lại bản ghi nửa vời.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-049",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 2,
    "lang": "",
    "question": "Quan sát sơ đồ liên kết ba bảng `BANNHAC`, `BANTHUAM` và `CASI` trong CSDL âm nhạc dưới đây. Vì sao cần có bảng trung gian `BANTHUAM` chứa đồng thời hai khóa ngoài idBannhac và idCasi?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 620 145\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ liên kết BANNHAC, BANTHUAM và CASI\"><rect x=\"0\" y=\"0\" width=\"620\" height=\"145\" fill=\"#ffffff\" rx=\"10\"/><polyline points=\"167,64 197,64 197,88 228,88\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"167\" cy=\"64\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"228\" cy=\"88\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"179\" y=\"57\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#b91c1c\">1</text><text x=\"215\" y=\"81\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#b91c1c\">∞</text><polyline points=\"454,74 423,74 423,112 392,112\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"454\" cy=\"74\" r=\"3.5\" fill=\"#dc2626\"/><circle cx=\"392\" cy=\"112\" r=\"3.5\" fill=\"#dc2626\"/><text x=\"442\" y=\"67\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#b91c1c\">1</text><text x=\"405\" y=\"105\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#b91c1c\">∞</text><rect x=\"12\" y=\"22\" width=\"155\" height=\"108\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\" rx=\"6\"/><path d=\"M 18,22 L 161,22 Q 167,22 167,28 L 167,52 L 12,52 L 12,28 Q 12,22 18,22 Z\" fill=\"#1e293b\"/><text x=\"89.5\" y=\"42\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#ffffff\">BANNHAC</text><rect x=\"20\" y=\"56\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1\"/><text x=\"33\" y=\"67.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\">PK</text><text x=\"52\" y=\"69\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">idBannhac</text><line x1=\"13\" y1=\"76\" x2=\"166\" y2=\"76\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"22\" y=\"93\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">TenBannhac</text><line x1=\"13\" y1=\"100\" x2=\"166\" y2=\"100\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><rect x=\"20\" y=\"104\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1\"/><text x=\"33\" y=\"115.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">FK</text><text x=\"52\" y=\"117\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">idNhacsi</text><rect x=\"228\" y=\"22\" width=\"164\" height=\"108\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\" rx=\"6\"/><path d=\"M 234,22 L 386,22 Q 392,22 392,28 L 392,52 L 228,52 L 228,28 Q 228,22 234,22 Z\" fill=\"#1e293b\"/><text x=\"310.0\" y=\"42\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#ffffff\">BANTHUAM</text><rect x=\"236\" y=\"56\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1\"/><text x=\"249\" y=\"67.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\">PK</text><text x=\"268\" y=\"69\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">idBanthuam</text><line x1=\"229\" y1=\"76\" x2=\"391\" y2=\"76\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><rect x=\"236\" y=\"80\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1\"/><text x=\"249\" y=\"91.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">FK</text><text x=\"268\" y=\"93\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">idBannhac</text><line x1=\"229\" y1=\"100\" x2=\"391\" y2=\"100\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><rect x=\"236\" y=\"104\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1\"/><text x=\"249\" y=\"115.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">FK</text><text x=\"268\" y=\"117\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">idCasi</text><rect x=\"454\" y=\"32\" width=\"152\" height=\"84\" fill=\"#f8fafc\" stroke=\"#334155\" stroke-width=\"1.8\" rx=\"6\"/><path d=\"M 460,32 L 600,32 Q 606,32 606,38 L 606,62 L 454,62 L 454,38 Q 454,32 460,32 Z\" fill=\"#1e293b\"/><text x=\"530.0\" y=\"52\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#ffffff\">CASI</text><rect x=\"462\" y=\"66\" width=\"26\" height=\"16\" rx=\"3\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1\"/><text x=\"475\" y=\"77.5\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\">PK</text><text x=\"494\" y=\"79\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">idCasi</text><line x1=\"455\" y1=\"86\" x2=\"605\" y2=\"86\" stroke=\"#e2e8f0\" stroke-width=\"1\"/><text x=\"464\" y=\"103\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"12\" font-weight=\"500\" fill=\"#0f172a\">TenCasi</text></svg>",
    "options": [
      "Vì một bản nhạc có thể do nhiều ca sĩ thu âm và một ca sĩ có thể thu âm nhiều bản nhạc (quan hệ nhiều–nhiều).",
      "Vì bảng `BANNHAC` và bảng `CASI` không được phép có khóa chính nên phải mượn khóa chính của `BANTHUAM`.",
      "Vì mỗi ca sĩ chỉ được phép thu âm duy nhất một bản nhạc trong suốt sự nghiệp và mỗi bản nhạc có một ca sĩ.",
      "Vì hệ quản trị CSDL quan hệ không hỗ trợ liên kết trực tiếp giữa hai bảng bất kỳ mà luôn bắt buộc có ba bảng."
    ],
    "answer": 0,
    "explanation": "Mối quan hệ giữa bản nhạc và ca sĩ là nhiều–nhiều (một bài hát có nhiều ca sĩ thể hiện, một ca sĩ hát nhiều bài hát). Trong CSDL quan hệ, quan hệ nhiều–nhiều được tách thành hai quan hệ 1–nhiều thông qua bảng trung gian `BANTHUAM` chứa hai khóa ngoài idBannhac và idCasi. Cả `BANNHAC` và `CASI` đều có khóa chính riêng; quan hệ không phải 1–1; và hai bảng có quan hệ 1–nhiều vẫn liên kết trực tiếp bình thường không cần bảng thứ ba.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-050",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 2,
    "lang": "",
    "question": "Khi khai báo khóa ngoài ở bảng con tham chiếu tới khóa chính ở bảng cha, yêu cầu kỹ thuật bắt buộc nào phải được thỏa mãn giữa hai cột đó?",
    "code": "",
    "svg": "",
    "options": [
      "Hai cột bắt buộc phải đặt tên giống hệt nhau từng ký tự và cùng nằm ở vị trí cột đầu tiên.",
      "Hai cột phải có cùng kiểu dữ liệu và miền giá trị tương thích, còn tên cột không bắt buộc giống hệt nhau.",
      "Cột khóa ngoài phải có kiểu chuỗi dài gấp đôi cột khóa chính để ghép thêm tên bảng cha vào phía trước.",
      "Hai bảng bắt buộc phải có tổng số cột và tổng số bản ghi hoàn toàn bằng nhau tại mọi thời điểm."
    ],
    "answer": 1,
    "explanation": "Để Hệ `QTCSDL` kiểm tra và so khớp giá trị tham chiếu, cột khóa ngoài và cột khóa chính đích bắt buộc phải cùng kiểu dữ liệu và miền giá trị tương thích (ví dụ cùng `INT` hoặc cùng `VARCHAR(10)`). Tên cột thường đặt giống nhau cho dễ đọc nhưng không bắt buộc về mặt cú pháp SQL (ví dụ MaGV_ChuNhiem vẫn tham chiếu được tới MaGV). Hai bảng không cần có số cột hay số bản ghi bằng nhau.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-051",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 2,
    "lang": "",
    "question": "Bảng `DANHMUC` có các mã khóa chính là '`DM01`', '`DM02`', '`DM03`'. Bảng `SANPHAM` có khóa ngoài `MaDM` tham chiếu `DANHMUC`.`MaDM`. Khi nhân viên thực hiện sửa `MaDM` của sản phẩm '`SP05`' từ '`DM01`' thành '`DM09`', Hệ `QTCSDL` phản hồi ra sao?",
    "code": "",
    "svg": "",
    "options": [
      "Chấp nhận cập nhật vì sản phẩm '`SP05`' đã tồn tại sẵn trong bảng `SANPHAM` từ trước đó.",
      "Chấp nhận cập nhật và tự động thêm dòng '`DM09`' vào bảng `DANHMUC` với tên danh mục để trống.",
      "Từ chối cập nhật vì giá trị khóa ngoài mới '`DM09`' không tồn tại trong cột khóa chính của bảng `DANHMUC`.",
      "Xóa sản phẩm '`SP05`' khỏi bảng `SANPHAM` do không tìm thấy danh mục '`DM09`' tương ứng."
    ],
    "answer": 2,
    "explanation": "Ràng buộc toàn vẹn tham chiếu được Hệ `QTCSDL` kiểm tra cả khi thêm mới (`INSERT`) lẫn khi sửa đổi (`UPDATE`) cột khóa ngoài ở bảng con. Do '`DM09`' không có trong {'`DM01`', '`DM02`', '`DM03`'} của bảng `DANHMUC`, lệnh cập nhật bị từ chối. Hệ `QTCSDL` không chấp nhận mã sai, không tự tạo bản ghi cha mới và không tự ý xóa sản phẩm '`SP05`'.",
    "source": "SGK Tin học 11 (KNTT) - Bài 13: Cơ sở dữ liệu quan hệ"
  },
  {
    "id": "t6-052",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 1,
    "lang": "sql",
    "question": "Bảng `CHITIET(MaCT, MaDon, MaSP)` lưu `MaDon` tham chiếu khóa chính `MaDon` của bảng `DONHANG`. `MaDon` trong `CHITIET` có vai trò gì?",
    "code": "",
    "svg": "",
    "options": [
      "Khóa ngoài liên kết chi tiết với đơn hàng tương ứng",
      "Khóa chính của mọi bảng",
      "Một trường chỉ dùng để sắp xếp",
      "Một bản sao lưu dữ liệu"
    ],
    "answer": 0,
    "explanation": "Khóa ngoài tham chiếu khóa chính ở bảng khác để biểu diễn liên kết giữa các bảng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-053",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 1,
    "lang": "sql",
    "question": "Bảng `CHITIET(MaCT, MaDon, MaSP)` lưu `MaDon` tham chiếu khóa chính `MaDon` của bảng `DONHANG`. `MaDon` trong `CHITIET` có vai trò gì?",
    "code": "",
    "svg": "",
    "options": [
      "Khóa ngoài liên kết chi tiết với đơn hàng tương ứng",
      "Khóa chính của mọi bảng",
      "Một trường chỉ dùng để sắp xếp",
      "Một bản sao lưu dữ liệu"
    ],
    "answer": 0,
    "explanation": "Khóa ngoài tham chiếu khóa chính ở bảng khác để biểu diễn liên kết giữa các bảng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-054",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 1,
    "lang": "sql",
    "question": "Bảng `CHITIET(MaCT, MaDon, MaSP)` lưu `MaDon` tham chiếu khóa chính `MaDon` của bảng `DONHANG`. `MaDon` trong `CHITIET` có vai trò gì?",
    "code": "",
    "svg": "",
    "options": [
      "Khóa ngoài liên kết chi tiết với đơn hàng tương ứng",
      "Khóa chính của mọi bảng",
      "Một trường chỉ dùng để sắp xếp",
      "Một bản sao lưu dữ liệu"
    ],
    "answer": 0,
    "explanation": "Khóa ngoài tham chiếu khóa chính ở bảng khác để biểu diễn liên kết giữa các bảng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-055",
    "sub": "lien-ket-khoa-ngoai",
    "difficulty": 1,
    "lang": "sql",
    "question": "Bảng `CHITIET(MaCT, MaDon, MaSP)` lưu `MaDon` tham chiếu khóa chính `MaDon` của bảng `DONHANG`. `MaDon` trong `CHITIET` có vai trò gì?",
    "code": "",
    "svg": "",
    "options": [
      "Khóa ngoài liên kết chi tiết với đơn hàng tương ứng",
      "Khóa chính của mọi bảng",
      "Một trường chỉ dùng để sắp xếp",
      "Một bản sao lưu dữ liệu"
    ],
    "answer": 0,
    "explanation": "Khóa ngoài tham chiếu khóa chính ở bảng khác để biểu diễn liên kết giữa các bảng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-056",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `HOCSINH(MaHS, HoTen, Lop, Diem)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaHS`, `HoTen`, Lop, Diem\nBản ghi 1: `MaHS=HS01`; `HoTen=An`; Lop=10A1; `Diem=8`\nBản ghi 2: `MaHS=HS02`; `HoTen=Binh`; Lop=10A2; `Diem=9`\nBản ghi 3: `MaHS=HS03`; `HoTen=Chi`; Lop=10A1; `Diem=7`\nBản ghi 4: `MaHS=HS04`; `HoTen=Dung`; Lop=10A3; `Diem=8`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT HoTen FROM HOCSINH WHERE Lop = '10A1';",
    "svg": "",
    "options": [
      "An, Chi",
      "Binh, Dung",
      "`HS01`, `HS03`",
      "An, Binh, Chi"
    ],
    "answer": 0,
    "explanation": "`SELECT` `HoTen` lấy cột cần xem từ bảng `HOCSINH`; `WHERE` `Lop = '10A1'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là An, Chi.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-057",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `SACH(MaSach, TenSach, NamXB)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaSach`, `TenSach`, `NamXB`\nBản ghi 1: `MaSach=S01`; `TenSach=Tin` hoc 11; `NamXB=2024`\nBản ghi 2: `MaSach=S02`; `TenSach=Toan` 10; `NamXB=2022`\nBản ghi 3: `MaSach=S03`; `TenSach=Lap` trinh Python; `NamXB=2024`\nBản ghi 4: `MaSach=S04`; `TenSach=Vat` li; `NamXB=2023`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenSach FROM SACH WHERE NamXB = 2024;",
    "svg": "",
    "options": [
      "Tin hoc 11, Lap trinh Python",
      "Toan 10, Vat li",
      "`S01`, `S03`",
      "Tin hoc 11, Toan 10"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenSach` lấy cột cần xem từ bảng `SACH`; `WHERE` `NamXB = 2024` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là Tin hoc 11, Lap trinh Python.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-058",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `THIETBI(MaTB, TenTB, Loai)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaTB`, `TenTB`, Loai\nBản ghi 1: `MaTB=TB01`; `TenTB=May` tinh `A`; `Loai=May` tinh\nBản ghi 2: `MaTB=TB02`; `TenTB=May` chieu; `Loai=Hien` thi\nBản ghi 3: `MaTB=TB03`; `TenTB=May` tinh B; `Loai=May` tinh\nBản ghi 4: `MaTB=TB04`; `TenTB=May` in; `Loai=In` an\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenTB FROM THIETBI WHERE Loai = 'May tinh';",
    "svg": "",
    "options": [
      "May tinh `A`, May tinh B",
      "May chieu, May in",
      "`TB01`, `TB03`",
      "May tinh `A`, May chieu"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenTB` lấy cột cần xem từ bảng `THIETBI`; `WHERE` `Loai = 'May tinh'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là May tinh `A`, May tinh B.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-059",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `LOP(MaLop, TenLop, SiSo)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaLop`, `TenLop`, `SiSo`\nBản ghi 1: `MaLop=L01`; `TenLop`=10A1; `SiSo=35`\nBản ghi 2: `MaLop=L02`; `TenLop`=10A2; `SiSo=28`\nBản ghi 3: `MaLop=L03`; `TenLop`=10A3; `SiSo=32`\nBản ghi 4: `MaLop=L04`; `TenLop`=10A4; `SiSo=30`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenLop FROM LOP WHERE SiSo > 30;",
    "svg": "",
    "options": [
      "10A1, 10A3",
      "10A2, 10A4",
      "`L01`, `L03`",
      "10A1, 10A2"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenLop` lấy cột cần xem từ bảng `LOP`; `WHERE` `SiSo` > 30 chỉ chọn các bản ghi thỏa điều kiện. Kết quả là 10A1, 10A3.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-060",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `NHACSI(MaNS, TenNS, QueQuan)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaNS`, `TenNS`, `QueQuan`\nBản ghi 1: `MaNS=N01`; `TenNS=Van` Cao; `QueQuan=Nam` Dinh\nBản ghi 2: `MaNS=N02`; `TenNS=Le` Minh; `QueQuan=Hue`\nBản ghi 3: `MaNS=N03`; `TenNS=Do` Nhuan; `QueQuan=Thai` Binh\nBản ghi 4: `MaNS=N04`; `TenNS=Pham` Tuyen; `QueQuan=Hue`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenNS FROM NHACSI WHERE QueQuan = 'Hue';",
    "svg": "",
    "options": [
      "Le Minh, Pham Tuyen",
      "Van Cao, Do Nhuan",
      "`N02`, `N04`",
      "Le Minh, Do Nhuan"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenNS` lấy cột cần xem từ bảng `NHACSI`; `WHERE` `QueQuan = 'Hue'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là Le Minh, Pham Tuyen.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-061",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `HOCSINH(MaHS, HoTen, Lop, Diem)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaHS`, `HoTen`, Lop, Diem\nBản ghi 1: `MaHS=HS01`; `HoTen=An`; Lop=10A1; `Diem=8`\nBản ghi 2: `MaHS=HS02`; `HoTen=Binh`; Lop=10A2; `Diem=9`\nBản ghi 3: `MaHS=HS03`; `HoTen=Chi`; Lop=10A1; `Diem=7`\nBản ghi 4: `MaHS=HS04`; `HoTen=Dung`; Lop=10A3; `Diem=8`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT HoTen FROM HOCSINH WHERE Lop = '10A1';",
    "svg": "",
    "options": [
      "An, Chi",
      "Binh, Dung",
      "`HS01`, `HS03`",
      "An, Binh, Chi"
    ],
    "answer": 0,
    "explanation": "`SELECT` `HoTen` lấy cột cần xem từ bảng `HOCSINH`; `WHERE` `Lop = '10A1'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là An, Chi.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-062",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `SACH(MaSach, TenSach, NamXB)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaSach`, `TenSach`, `NamXB`\nBản ghi 1: `MaSach=S01`; `TenSach=Tin` hoc 11; `NamXB=2024`\nBản ghi 2: `MaSach=S02`; `TenSach=Toan` 10; `NamXB=2022`\nBản ghi 3: `MaSach=S03`; `TenSach=Lap` trinh Python; `NamXB=2024`\nBản ghi 4: `MaSach=S04`; `TenSach=Vat` li; `NamXB=2023`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenSach FROM SACH WHERE NamXB = 2024;",
    "svg": "",
    "options": [
      "Tin hoc 11, Lap trinh Python",
      "Toan 10, Vat li",
      "`S01`, `S03`",
      "Tin hoc 11, Toan 10"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenSach` lấy cột cần xem từ bảng `SACH`; `WHERE` `NamXB = 2024` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là Tin hoc 11, Lap trinh Python.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-063",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `THIETBI(MaTB, TenTB, Loai)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaTB`, `TenTB`, Loai\nBản ghi 1: `MaTB=TB01`; `TenTB=May` tinh `A`; `Loai=May` tinh\nBản ghi 2: `MaTB=TB02`; `TenTB=May` chieu; `Loai=Hien` thi\nBản ghi 3: `MaTB=TB03`; `TenTB=May` tinh B; `Loai=May` tinh\nBản ghi 4: `MaTB=TB04`; `TenTB=May` in; `Loai=In` an\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenTB FROM THIETBI WHERE Loai = 'May tinh';",
    "svg": "",
    "options": [
      "May tinh `A`, May tinh B",
      "May chieu, May in",
      "`TB01`, `TB03`",
      "May tinh `A`, May chieu"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenTB` lấy cột cần xem từ bảng `THIETBI`; `WHERE` `Loai = 'May tinh'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là May tinh `A`, May tinh B.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-064",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `LOP(MaLop, TenLop, SiSo)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaLop`, `TenLop`, `SiSo`\nBản ghi 1: `MaLop=L01`; `TenLop`=10A1; `SiSo=35`\nBản ghi 2: `MaLop=L02`; `TenLop`=10A2; `SiSo=28`\nBản ghi 3: `MaLop=L03`; `TenLop`=10A3; `SiSo=32`\nBản ghi 4: `MaLop=L04`; `TenLop`=10A4; `SiSo=30`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenLop FROM LOP WHERE SiSo > 30;",
    "svg": "",
    "options": [
      "10A1, 10A3",
      "10A2, 10A4",
      "`L01`, `L03`",
      "10A1, 10A2"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenLop` lấy cột cần xem từ bảng `LOP`; `WHERE` `SiSo` > 30 chỉ chọn các bản ghi thỏa điều kiện. Kết quả là 10A1, 10A3.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-065",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `NHACSI(MaNS, TenNS, QueQuan)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaNS`, `TenNS`, `QueQuan`\nBản ghi 1: `MaNS=N01`; `TenNS=Van` Cao; `QueQuan=Nam` Dinh\nBản ghi 2: `MaNS=N02`; `TenNS=Le` Minh; `QueQuan=Hue`\nBản ghi 3: `MaNS=N03`; `TenNS=Do` Nhuan; `QueQuan=Thai` Binh\nBản ghi 4: `MaNS=N04`; `TenNS=Pham` Tuyen; `QueQuan=Hue`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenNS FROM NHACSI WHERE QueQuan = 'Hue';",
    "svg": "",
    "options": [
      "Le Minh, Pham Tuyen",
      "Van Cao, Do Nhuan",
      "`N02`, `N04`",
      "Le Minh, Do Nhuan"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenNS` lấy cột cần xem từ bảng `NHACSI`; `WHERE` `QueQuan = 'Hue'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là Le Minh, Pham Tuyen.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-066",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `HOCSINH(MaHS, HoTen, Lop, Diem)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaHS`, `HoTen`, Lop, Diem\nBản ghi 1: `MaHS=HS01`; `HoTen=An`; Lop=10A1; `Diem=8`\nBản ghi 2: `MaHS=HS02`; `HoTen=Binh`; Lop=10A2; `Diem=9`\nBản ghi 3: `MaHS=HS03`; `HoTen=Chi`; Lop=10A1; `Diem=7`\nBản ghi 4: `MaHS=HS04`; `HoTen=Dung`; Lop=10A3; `Diem=8`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT HoTen FROM HOCSINH WHERE Lop = '10A1';",
    "svg": "",
    "options": [
      "An, Chi",
      "Binh, Dung",
      "`HS01`, `HS03`",
      "An, Binh, Chi"
    ],
    "answer": 0,
    "explanation": "`SELECT` `HoTen` lấy cột cần xem từ bảng `HOCSINH`; `WHERE` `Lop = '10A1'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là An, Chi.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-067",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `SACH(MaSach, TenSach, NamXB)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaSach`, `TenSach`, `NamXB`\nBản ghi 1: `MaSach=S01`; `TenSach=Tin` hoc 11; `NamXB=2024`\nBản ghi 2: `MaSach=S02`; `TenSach=Toan` 10; `NamXB=2022`\nBản ghi 3: `MaSach=S03`; `TenSach=Lap` trinh Python; `NamXB=2024`\nBản ghi 4: `MaSach=S04`; `TenSach=Vat` li; `NamXB=2023`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenSach FROM SACH WHERE NamXB = 2024;",
    "svg": "",
    "options": [
      "Tin hoc 11, Lap trinh Python",
      "Toan 10, Vat li",
      "`S01`, `S03`",
      "Tin hoc 11, Toan 10"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenSach` lấy cột cần xem từ bảng `SACH`; `WHERE` `NamXB = 2024` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là Tin hoc 11, Lap trinh Python.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-068",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `THIETBI(MaTB, TenTB, Loai)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaTB`, `TenTB`, Loai\nBản ghi 1: `MaTB=TB01`; `TenTB=May` tinh `A`; `Loai=May` tinh\nBản ghi 2: `MaTB=TB02`; `TenTB=May` chieu; `Loai=Hien` thi\nBản ghi 3: `MaTB=TB03`; `TenTB=May` tinh B; `Loai=May` tinh\nBản ghi 4: `MaTB=TB04`; `TenTB=May` in; `Loai=In` an\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenTB FROM THIETBI WHERE Loai = 'May tinh';",
    "svg": "",
    "options": [
      "May tinh `A`, May tinh B",
      "May chieu, May in",
      "`TB01`, `TB03`",
      "May tinh `A`, May chieu"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenTB` lấy cột cần xem từ bảng `THIETBI`; `WHERE` `Loai = 'May tinh'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là May tinh `A`, May tinh B.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-069",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `LOP(MaLop, TenLop, SiSo)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaLop`, `TenLop`, `SiSo`\nBản ghi 1: `MaLop=L01`; `TenLop`=10A1; `SiSo=35`\nBản ghi 2: `MaLop=L02`; `TenLop`=10A2; `SiSo=28`\nBản ghi 3: `MaLop=L03`; `TenLop`=10A3; `SiSo=32`\nBản ghi 4: `MaLop=L04`; `TenLop`=10A4; `SiSo=30`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenLop FROM LOP WHERE SiSo > 30;",
    "svg": "",
    "options": [
      "10A1, 10A3",
      "10A2, 10A4",
      "`L01`, `L03`",
      "10A1, 10A2"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenLop` lấy cột cần xem từ bảng `LOP`; `WHERE` `SiSo` > 30 chỉ chọn các bản ghi thỏa điều kiện. Kết quả là 10A1, 10A3.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-070",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `NHACSI(MaNS, TenNS, QueQuan)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaNS`, `TenNS`, `QueQuan`\nBản ghi 1: `MaNS=N01`; `TenNS=Van` Cao; `QueQuan=Nam` Dinh\nBản ghi 2: `MaNS=N02`; `TenNS=Le` Minh; `QueQuan=Hue`\nBản ghi 3: `MaNS=N03`; `TenNS=Do` Nhuan; `QueQuan=Thai` Binh\nBản ghi 4: `MaNS=N04`; `TenNS=Pham` Tuyen; `QueQuan=Hue`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenNS FROM NHACSI WHERE QueQuan = 'Hue';",
    "svg": "",
    "options": [
      "Le Minh, Pham Tuyen",
      "Van Cao, Do Nhuan",
      "`N02`, `N04`",
      "Le Minh, Do Nhuan"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenNS` lấy cột cần xem từ bảng `NHACSI`; `WHERE` `QueQuan = 'Hue'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là Le Minh, Pham Tuyen.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-071",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `HOCSINH(MaHS, HoTen, Lop, Diem)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaHS`, `HoTen`, Lop, Diem\nBản ghi 1: `MaHS=HS01`; `HoTen=An`; Lop=10A1; `Diem=8`\nBản ghi 2: `MaHS=HS02`; `HoTen=Binh`; Lop=10A2; `Diem=9`\nBản ghi 3: `MaHS=HS03`; `HoTen=Chi`; Lop=10A1; `Diem=7`\nBản ghi 4: `MaHS=HS04`; `HoTen=Dung`; Lop=10A3; `Diem=8`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT HoTen FROM HOCSINH WHERE Lop = '10A1';",
    "svg": "",
    "options": [
      "An, Chi",
      "Binh, Dung",
      "`HS01`, `HS03`",
      "An, Binh, Chi"
    ],
    "answer": 0,
    "explanation": "`SELECT` `HoTen` lấy cột cần xem từ bảng `HOCSINH`; `WHERE` `Lop = '10A1'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là An, Chi.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-072",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `SACH(MaSach, TenSach, NamXB)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaSach`, `TenSach`, `NamXB`\nBản ghi 1: `MaSach=S01`; `TenSach=Tin` hoc 11; `NamXB=2024`\nBản ghi 2: `MaSach=S02`; `TenSach=Toan` 10; `NamXB=2022`\nBản ghi 3: `MaSach=S03`; `TenSach=Lap` trinh Python; `NamXB=2024`\nBản ghi 4: `MaSach=S04`; `TenSach=Vat` li; `NamXB=2023`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenSach FROM SACH WHERE NamXB = 2024;",
    "svg": "",
    "options": [
      "Tin hoc 11, Lap trinh Python",
      "Toan 10, Vat li",
      "`S01`, `S03`",
      "Tin hoc 11, Toan 10"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenSach` lấy cột cần xem từ bảng `SACH`; `WHERE` `NamXB = 2024` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là Tin hoc 11, Lap trinh Python.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-073",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `THIETBI(MaTB, TenTB, Loai)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaTB`, `TenTB`, Loai\nBản ghi 1: `MaTB=TB01`; `TenTB=May` tinh `A`; `Loai=May` tinh\nBản ghi 2: `MaTB=TB02`; `TenTB=May` chieu; `Loai=Hien` thi\nBản ghi 3: `MaTB=TB03`; `TenTB=May` tinh B; `Loai=May` tinh\nBản ghi 4: `MaTB=TB04`; `TenTB=May` in; `Loai=In` an\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenTB FROM THIETBI WHERE Loai = 'May tinh';",
    "svg": "",
    "options": [
      "May tinh `A`, May tinh B",
      "May chieu, May in",
      "`TB01`, `TB03`",
      "May tinh `A`, May chieu"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenTB` lấy cột cần xem từ bảng `THIETBI`; `WHERE` `Loai = 'May tinh'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là May tinh `A`, May tinh B.",
    "source": "SGK Tin học 11 (KNTT) - Bài 14: SQL - Ngôn ngữ truy vấn có cấu trúc"
  },
  {
    "id": "t6-074",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `LOP(MaLop, TenLop, SiSo)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaLop`, `TenLop`, `SiSo`\nBản ghi 1: `MaLop=L01`; `TenLop`=10A1; `SiSo=35`\nBản ghi 2: `MaLop=L02`; `TenLop`=10A2; `SiSo=28`\nBản ghi 3: `MaLop=L03`; `TenLop`=10A3; `SiSo=32`\nBản ghi 4: `MaLop=L04`; `TenLop`=10A4; `SiSo=30`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenLop FROM LOP WHERE SiSo > 30;",
    "svg": "",
    "options": [
      "10A1, 10A3",
      "10A2, 10A4",
      "`L01`, `L03`",
      "10A1, 10A2"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenLop` lấy cột cần xem từ bảng `LOP`; `WHERE` `SiSo` > 30 chỉ chọn các bản ghi thỏa điều kiện. Kết quả là 10A1, 10A3.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-075",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `NHACSI(MaNS, TenNS, QueQuan)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaNS`, `TenNS`, `QueQuan`\nBản ghi 1: `MaNS=N01`; `TenNS=Van` Cao; `QueQuan=Nam` Dinh\nBản ghi 2: `MaNS=N02`; `TenNS=Le` Minh; `QueQuan=Hue`\nBản ghi 3: `MaNS=N03`; `TenNS=Do` Nhuan; `QueQuan=Thai` Binh\nBản ghi 4: `MaNS=N04`; `TenNS=Pham` Tuyen; `QueQuan=Hue`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenNS FROM NHACSI WHERE QueQuan = 'Hue';",
    "svg": "",
    "options": [
      "Le Minh, Pham Tuyen",
      "Van Cao, Do Nhuan",
      "`N02`, `N04`",
      "Le Minh, Do Nhuan"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenNS` lấy cột cần xem từ bảng `NHACSI`; `WHERE` `QueQuan = 'Hue'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là Le Minh, Pham Tuyen.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-076",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `HOCSINH(MaHS, HoTen, Lop, Diem)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaHS`, `HoTen`, Lop, Diem\nBản ghi 1: `MaHS=HS01`; `HoTen=An`; Lop=10A1; `Diem=8`\nBản ghi 2: `MaHS=HS02`; `HoTen=Binh`; Lop=10A2; `Diem=9`\nBản ghi 3: `MaHS=HS03`; `HoTen=Chi`; Lop=10A1; `Diem=7`\nBản ghi 4: `MaHS=HS04`; `HoTen=Dung`; Lop=10A3; `Diem=8`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT HoTen FROM HOCSINH WHERE Lop = '10A1';",
    "svg": "",
    "options": [
      "An, Chi",
      "Binh, Dung",
      "`HS01`, `HS03`",
      "An, Binh, Chi"
    ],
    "answer": 0,
    "explanation": "`SELECT` `HoTen` lấy cột cần xem từ bảng `HOCSINH`; `WHERE` `Lop = '10A1'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là An, Chi.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-077",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `SACH(MaSach, TenSach, NamXB)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaSach`, `TenSach`, `NamXB`\nBản ghi 1: `MaSach=S01`; `TenSach=Tin` hoc 11; `NamXB=2024`\nBản ghi 2: `MaSach=S02`; `TenSach=Toan` 10; `NamXB=2022`\nBản ghi 3: `MaSach=S03`; `TenSach=Lap` trinh Python; `NamXB=2024`\nBản ghi 4: `MaSach=S04`; `TenSach=Vat` li; `NamXB=2023`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenSach FROM SACH WHERE NamXB = 2024;",
    "svg": "",
    "options": [
      "Tin hoc 11, Lap trinh Python",
      "Toan 10, Vat li",
      "`S01`, `S03`",
      "Tin hoc 11, Toan 10"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenSach` lấy cột cần xem từ bảng `SACH`; `WHERE` `NamXB = 2024` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là Tin hoc 11, Lap trinh Python.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-078",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `THIETBI(MaTB, TenTB, Loai)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaTB`, `TenTB`, Loai\nBản ghi 1: `MaTB=TB01`; `TenTB=May` tinh `A`; `Loai=May` tinh\nBản ghi 2: `MaTB=TB02`; `TenTB=May` chieu; `Loai=Hien` thi\nBản ghi 3: `MaTB=TB03`; `TenTB=May` tinh B; `Loai=May` tinh\nBản ghi 4: `MaTB=TB04`; `TenTB=May` in; `Loai=In` an\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenTB FROM THIETBI WHERE Loai = 'May tinh';",
    "svg": "",
    "options": [
      "May tinh `A`, May tinh B",
      "May chieu, May in",
      "`TB01`, `TB03`",
      "May tinh `A`, May chieu"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenTB` lấy cột cần xem từ bảng `THIETBI`; `WHERE` `Loai = 'May tinh'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là May tinh `A`, May tinh B.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-079",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `LOP(MaLop, TenLop, SiSo)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaLop`, `TenLop`, `SiSo`\nBản ghi 1: `MaLop=L01`; `TenLop`=10A1; `SiSo=35`\nBản ghi 2: `MaLop=L02`; `TenLop`=10A2; `SiSo=28`\nBản ghi 3: `MaLop=L03`; `TenLop`=10A3; `SiSo=32`\nBản ghi 4: `MaLop=L04`; `TenLop`=10A4; `SiSo=30`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenLop FROM LOP WHERE SiSo > 30;",
    "svg": "",
    "options": [
      "10A1, 10A3",
      "10A2, 10A4",
      "`L01`, `L03`",
      "10A1, 10A2"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenLop` lấy cột cần xem từ bảng `LOP`; `WHERE` `SiSo` > 30 chỉ chọn các bản ghi thỏa điều kiện. Kết quả là 10A1, 10A3.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-080",
    "sub": "truy-van-sql",
    "difficulty": 1,
    "lang": "sql",
    "question": "Cho bảng `NHACSI(MaNS, TenNS, QueQuan)` có dữ liệu sau (các giá trị trên mỗi dòng theo đúng thứ tự cột):\n`MaNS`, `TenNS`, `QueQuan`\nBản ghi 1: `MaNS=N01`; `TenNS=Van` Cao; `QueQuan=Nam` Dinh\nBản ghi 2: `MaNS=N02`; `TenNS=Le` Minh; `QueQuan=Hue`\nBản ghi 3: `MaNS=N03`; `TenNS=Do` Nhuan; `QueQuan=Thai` Binh\nBản ghi 4: `MaNS=N04`; `TenNS=Pham` Tuyen; `QueQuan=Hue`\nCâu lệnh SQL dưới đây trả về giá trị nào?",
    "code": "SELECT TenNS FROM NHACSI WHERE QueQuan = 'Hue';",
    "svg": "",
    "options": [
      "Le Minh, Pham Tuyen",
      "Van Cao, Do Nhuan",
      "`N02`, `N04`",
      "Le Minh, Do Nhuan"
    ],
    "answer": 0,
    "explanation": "`SELECT` `TenNS` lấy cột cần xem từ bảng `NHACSI`; `WHERE` `QueQuan = 'Hue'` chỉ chọn các bản ghi thỏa điều kiện. Kết quả là Le Minh, Pham Tuyen.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t6-081",
    "sub": "kien-truc-bao-mat",
    "difficulty": 1,
    "lang": "",
    "question": "Theo `SGK` Tin học 11 (`KNTT`), sự khác nhau cơ bản nhất giữa Hệ CSDL tập trung và Hệ CSDL phân tán nằm ở đặc điểm nào?",
    "code": "",
    "svg": "",
    "options": [
      "Hệ CSDL tập trung lưu toàn bộ dữ liệu tại một máy tính duy nhất, còn hệ phân tán lưu trải trên nhiều máy nối mạng.",
      "Hệ CSDL tập trung chỉ dùng cho dữ liệu số nguyên, còn hệ phân tán chỉ dùng cho hình ảnh và văn bản dài.",
      "Hệ CSDL tập trung không sử dụng ngôn ngữ truy vấn SQL, còn hệ phân tán mới bắt buộc dùng ngôn ngữ SQL.",
      "Hệ CSDL tập trung không cần mật khẩu bảo vệ tài khoản, còn hệ phân tán mới yêu cầu đăng nhập tài khoản."
    ],
    "answer": 0,
    "explanation": "Điểm phân biệt cốt lõi là vị trí lưu trữ dữ liệu: trong Hệ CSDL tập trung, toàn bộ CSDL được đặt tại một máy tính (hoặc cụm máy chủ trung tâm tại một địa điểm), còn trong Hệ CSDL phân tán, dữ liệu được phân mảnh hoặc nhân bản lưu trữ trên nhiều trạm máy tính kết nối mạng nhưng vẫn quản lý thống nhất như một CSDL logic. Cả hai kiến trúc đều lưu đa dạng kiểu dữ liệu, đều hỗ trợ SQL và đều cần cơ chế xác thực bảo mật.",
    "source": "SGK Tin học 11 (KNTT) - Bài 12: Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu"
  },
  {
    "id": "t6-082",
    "sub": "kien-truc-bao-mat",
    "difficulty": 1,
    "lang": "",
    "question": "Trong phân loại kiến trúc Hệ CSDL tập trung, đặc điểm nào mô tả đúng Hệ CSDL cá nhân?",
    "code": "",
    "svg": "",
    "options": [
      "Hàng trăm người dùng từ nhiều tỉnh thành kết nối đồng thời qua Internet để cập nhật dữ liệu chung.",
      "Chỉ có một người dùng duy nhất vừa đóng vai trò thiết kế, quản trị vừa khai thác CSDL ngay trên máy cá nhân.",
      "Dữ liệu được chia nhỏ đặt tại nhiều máy chủ quốc tế để tự động đồng bộ liên tục theo thời gian thực.",
      "Người dùng cuối không bao giờ được phép tự tạo bảng hay sửa cấu trúc mà phải gửi yêu cầu lên máy chủ."
    ],
    "answer": 1,
    "explanation": "Hệ CSDL cá nhân là dạng CSDL tập trung đơn giản nhất, cài đặt trọn gói trên một máy tính cá nhân và phục vụ một người dùng duy nhất kiêm cả vai trò thiết kế, quản trị lẫn khai thác (ví dụ sổ chi tiêu hay danh bạ cá nhân). Ý hàng trăm người dùng kết nối qua Internet thuộc hệ CSDL khách–chủ quy mô lớn. Ý chia nhỏ dữ liệu trên nhiều máy chủ quốc tế thuộc hệ CSDL phân tán. Ý cấm người dùng tự tạo bảng hay sửa cấu trúc sai vì ở hệ cá nhân chính người dùng đó làm quản trị viên.",
    "source": "SGK Tin học 11 (KNTT) - Bài 12: Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu"
  },
  {
    "id": "t6-083",
    "sub": "kien-truc-bao-mat",
    "difficulty": 1,
    "lang": "",
    "question": "Trong kiến trúc Hệ CSDL tập trung dạng khách–chủ (Client–Server), vai trò của máy khách (Client) và máy chủ (Server) được phân chia như thế nào?",
    "code": "",
    "svg": "",
    "options": [
      "Máy khách lưu trữ toàn bộ tệp CSDL gốc trên ổ đĩa, còn máy chủ chỉ hiển thị giao diện nhập liệu cho người dùng.",
      "Cả máy khách lẫn máy chủ đều không cài Hệ `QTCSDL` mà trao đổi trực tiếp qua tệp văn bản thô không cấu trúc.",
      "Máy khách chạy ứng dụng gửi yêu cầu và nhận kết quả, còn máy chủ lưu CSDL và chạy Hệ `QTCSDL` xử lý truy vấn.",
      "Máy chủ chỉ bật lên khi cần sao lưu dữ liệu cuối tháng, còn mọi truy vấn hằng ngày do máy khách tự xử lý hết."
    ],
    "answer": 2,
    "explanation": "Trong kiến trúc Client–Server, máy chủ (Server) đảm nhiệm lưu trữ CSDL tập trung và chạy Hệ `QTCSDL` để tiếp nhận, xử lý truy vấn, kiểm soát quyền và trả kết quả; còn máy khách (Client) chạy phần mềm ứng dụng giúp người dùng gửi yêu cầu và hiển thị kết quả. Ý máy khách lưu tệp CSDL gốc còn máy chủ chỉ hiển thị giao diện đã đảo ngược hoàn toàn hai vai trò. Ý không cài Hệ `QTCSDL` và dùng tệp văn bản thô trái với khái niệm Hệ CSDL. Ý máy chủ chỉ bật cuối tháng để sao lưu là sai vì máy chủ phải hoạt động thường trực để xử lý mọi truy vấn.",
    "source": "SGK Tin học 11 (KNTT) - Bài 12: Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu"
  },
  {
    "id": "t6-084",
    "sub": "kien-truc-bao-mat",
    "difficulty": 1,
    "lang": "",
    "question": "Trong công tác bảo vệ an toàn Hệ CSDL, biện pháp sao lưu định kỳ (Backup) có mục đích chính là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Tăng tốc độ thực hiện các câu lệnh `SELECT` có điều kiện phức tạp trên các bảng chứa hàng triệu bản ghi.",
      "Ngăn chặn hoàn toàn mọi nhân viên nội bộ đăng nhập vào hệ thống ngoài khung giờ làm việc hành chính.",
      "Tự động phát hiện và sửa chữa các lỗi sai chính tả khi người dùng nhập tên khách hàng vào biểu mẫu.",
      "Tạo bản sao dự phòng ở nơi an toàn để có thể phục hồi lại dữ liệu khi xảy ra hỏng hóc, xóa nhầm hoặc sự cố."
    ],
    "answer": 3,
    "explanation": "Sao lưu định kỳ tạo ra các bản sao dự phòng độc lập (trên ổ đĩa khác, máy chủ dự phòng hoặc đám mây) để phục hồi CSDL khi gặp hỏng ổ cứng, thiên tai, tấn công phá hoại hay thao tác xóa nhầm. Sao lưu không làm tăng tốc truy vấn `SELECT`, không thay thế cơ chế kiểm soát giờ đăng nhập và không tự sửa lỗi chính tả dữ liệu nhập.",
    "source": "SGK Tin học 11 (KNTT) - Bài 15: Bảo mật thông tin trong các hệ cơ sở dữ liệu"
  },
  {
    "id": "t6-085",
    "sub": "kien-truc-bao-mat",
    "difficulty": 2,
    "lang": "",
    "question": "Một chuỗi siêu thị có 50 chi nhánh ở nhiều tỉnh thành triển khai Hệ CSDL phân tán thay vì đặt duy nhất một máy chủ tại trụ sở chính. Lợi ích nổi bật nào của CSDL phân tán phù hợp nhất với bài toán này?",
    "code": "",
    "svg": "",
    "options": [
      "Tăng tính sẵn sàng và tốc độ truy cập dữ liệu cục bộ tại từng chi nhánh, đồng thời dễ mở rộng quy mô hệ thống.",
      "Loại bỏ hoàn toàn chi phí mạng truyền thông và không cần đồng bộ dữ liệu doanh thu giữa các chi nhánh.",
      "Đơn giản hóa tối đa cấu trúc quản trị vì hệ phân tán luôn dễ thiết kế và ít rủi ro bảo mật hơn hệ tập trung.",
      "Cho phép mỗi chi nhánh tự đặt kiểu dữ liệu và cấu trúc khóa hoàn toàn trái ngược nhau mà vẫn gộp báo cáo được."
    ],
    "answer": 0,
    "explanation": "CSDL phân tán lưu dữ liệu gần nơi phát sinh giao dịch (mỗi chi nhánh truy cập nhanh dữ liệu tại chỗ), khi một nút mạng gặp sự cố các chi nhánh khác vẫn hoạt động (tăng tính sẵn sàng) và dễ bổ sung nút mới khi mở thêm chi nhánh. Ngược lại, hệ phân tán vẫn tốn chi phí đồng bộ qua mạng, quản trị và bảo mật phức tạp hơn hệ tập trung và cần lược đồ thống nhất để tổng hợp báo cáo.",
    "source": "SGK Tin học 11 (KNTT) - Bài 12: Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu"
  },
  {
    "id": "t6-086",
    "sub": "kien-truc-bao-mat",
    "difficulty": 2,
    "lang": "",
    "question": "Trong hệ thống quản lý điểm `THPT`, cách áp dụng cơ chế phân quyền truy cập theo vai trò nào sau đây tuân thủ đúng nguyên tắc an toàn bảo mật dữ liệu?",
    "code": "",
    "svg": "",
    "options": [
      "Cấp chung một tài khoản quản trị toàn quyền cho tất cả giáo viên và học sinh để tiện đăng nhập nhanh.",
      "Học sinh chỉ được xem điểm của mình; giáo viên bộ môn cập nhật điểm môn mình dạy; quản trị viên quản lý tài khoản.",
      "Chỉ cho phép duy nhất hiệu trưởng xem và nhập điểm mọi môn, còn giáo viên và học sinh đều bị chặn truy cập.",
      "Cho phép học sinh tự sửa điểm kiểm tra của bản thân nhưng không được phép xem điểm của các bạn cùng lớp."
    ],
    "answer": 1,
    "explanation": "Phân quyền theo vai trò (nguyên tắc đặc quyền tối thiểu) chỉ cấp đúng quyền cần thiết cho từng nhóm người dùng: học sinh có quyền đọc điểm cá nhân, giáo viên bộ môn có quyền nhập/sửa điểm môn mình phụ trách, quản trị viên quản lý hệ thống và phân quyền. Dùng chung tài khoản quản trị hay cho học sinh tự sửa điểm đều phá vỡ bảo mật và toàn vẹn; chặn cả giáo viên bộ môn thì không thể vận hành nghiệp vụ.",
    "source": "SGK Tin học 11 (KNTT) - Bài 15: Bảo mật thông tin trong các hệ cơ sở dữ liệu"
  },
  {
    "id": "t6-087",
    "sub": "kien-truc-bao-mat",
    "difficulty": 2,
    "lang": "",
    "question": "Vì sao trong CSDL chứa thông tin nhạy cảm như mật khẩu tài khoản hay hồ sơ bệnh án, quản trị viên cần áp dụng giải pháp mã hóa dữ liệu (Encryption)?",
    "code": "",
    "svg": "",
    "options": [
      "Để nén dung lượng bảng dữ liệu giảm xuống còn một phần mười giúp tiết kiệm tối đa dung lượng ổ đĩa.",
      "Để tự động sửa các ràng buộc khóa ngoài bị lỗi khi nhập liệu sai mã bệnh nhân vào bảng khám bệnh.",
      "Để ngay cả khi dữ liệu bị đánh cắp trên đường truyền hoặc ổ đĩa, kẻ gian không đọc được nội dung gốc nếu thiếu khóa giải mã.",
      "Để loại bỏ hoàn toàn bước xác thực tên đăng nhập và mật khẩu của người dùng khi mở phần mềm ứng dụng."
    ],
    "answer": 2,
    "explanation": "Mã hóa biến đổi dữ liệu rõ thành bản mã chỉ đọc lại được khi có khóa giải mã hợp lệ, giúp bảo vệ bí mật thông tin nhạy cảm cả khi lưu trữ lẫn khi truyền tải qua mạng dù kẻ xấu có lấy được tệp dữ liệu hay nghe lén gói tin. Mã hóa không dùng để nén giảm 10 lần dung lượng, không sửa lỗi khóa ngoài và không thay thế bước xác thực tài khoản.",
    "source": "SGK Tin học 11 (KNTT) - Bài 15: Bảo mật thông tin trong các hệ cơ sở dữ liệu"
  },
  {
    "id": "t6-088",
    "sub": "kien-truc-bao-mat",
    "difficulty": 2,
    "lang": "",
    "question": "Trong bảo mật và quản trị Hệ CSDL, nhật ký hệ thống (System Log / Audit Log) đóng vai trò quan trọng nào sau đây?",
    "code": "",
    "svg": "",
    "options": [
      "Thay thế bảng dữ liệu chính để lưu toàn bộ hồ sơ khách hàng thay cho các bảng trong mô hình quan hệ.",
      "Tự động ngăn chặn mọi sự cố mất điện lưới và bảo vệ phần cứng ổ đĩa cứng của máy chủ không bị hỏng.",
      "Biên dịch các câu lệnh SQL sang ngôn ngữ máy để tăng gấp đôi tốc độ kết nối của trình duyệt web.",
      "Ghi lại lịch sử truy cập và các thao tác thay đổi dữ liệu giúp truy vết vi phạm và hỗ trợ phục hồi sau sự cố."
    ],
    "answer": 3,
    "explanation": "Nhật ký hệ thống ghi nhận chi tiết ai đã đăng nhập, thực hiện thao tác đọc/thêm/sửa/xóa nào và vào thời điểm nào; nhờ đó quản trị viên dễ dàng điều tra truy vết hành vi bất thường, phát hiện gian lận và kết hợp với bản sao lưu để phục hồi dữ liệu chính xác đến trước thời điểm xảy ra sự cố. Nhật ký không thay thế các bảng quan hệ, không chống mất điện phần cứng và không phải trình biên dịch SQL.",
    "source": "SGK Tin học 11 (KNTT) - Bài 15: Bảo mật thông tin trong các hệ cơ sở dữ liệu"
  },
  {
    "id": "t6-089",
    "sub": "kien-truc-bao-mat",
    "difficulty": 2,
    "lang": "",
    "question": "So với Hệ CSDL tập trung, thách thức kỹ thuật đặc thù nào thường phát sinh khi vận hành một Hệ CSDL phân tán?",
    "code": "",
    "svg": "",
    "options": [
      "Không thể sử dụng mô hình dữ liệu quan hệ hay khai báo khóa chính cho các bảng đặt tại các chi nhánh.",
      "Toàn bộ hệ thống sẽ sập ngay lập tức nếu chỉ có một máy khách cá nhân ở chi nhánh bị tắt nguồn đột ngột.",
      "Chỉ cho phép đúng một người dùng truy cập tại mỗi thời điểm trên phạm vi toàn bộ các trạm trong mạng.",
      "Thiết kế phức tạp hơn, khó duy trì tính nhất quán khi đồng bộ nhiều nút mạng và tăng chi phí kiểm soát bảo mật."
    ],
    "answer": 3,
    "explanation": "Điểm khó của Hệ CSDL phân tán là thiết kế phân mảnh/nhân bản phức tạp, chi phí truyền thông và đồng bộ để giữ tính nhất quán giữa nhiều nút đặt ở các vị trí khác nhau, cùng yêu cầu bảo vệ an toàn trên diện rộng nhiều máy chủ và đường truyền. Hệ phân tán vẫn dùng tốt mô hình quan hệ, có tính chịu lỗi cao hơn khi một nút hỏng và phục vụ rất nhiều người dùng đồng thời.",
    "source": "SGK Tin học 11 (KNTT) - Bài 12: Hệ quản trị cơ sở dữ liệu và hệ cơ sở dữ liệu"
  },
  {
    "id": "t6-090",
    "sub": "kien-truc-bao-mat",
    "difficulty": 1,
    "lang": "sql",
    "question": "Trong CSDL quan hệ, mỗi hàng của một bảng thường biểu diễn điều gì?",
    "code": "",
    "svg": "",
    "options": [
      "Một bản ghi về một đối tượng",
      "Tên của toàn bộ CSDL",
      "Một lệnh SQL",
      "Một kiểu phông chữ"
    ],
    "answer": 0,
    "explanation": "Mỗi hàng (bản ghi) chứa các giá trị thuộc tính của một đối tượng.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  }
];
