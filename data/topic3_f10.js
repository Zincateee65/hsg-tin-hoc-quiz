window.TOPIC3 = [
  {
    "id": "t3-001",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Kết quả in ra màn hình khi chạy đoạn chương trình Python sau là gì?",
    "code": "n = 15\nif n % 2 == 0:\n    n = n // 2\nelse:\n    n = n * 2 + 1\nprint(n)",
    "svg": "",
    "options": [
      "31",
      "7",
      "30",
      "16"
    ],
    "answer": 0,
    "explanation": "Ban đầu `n = 15`. Điều kiện `n % 2 == 0` kiểm tra 15 có chia hết cho 2 không: 15 % 2 = $1 \\ne  0$ nên điều kiện sai. Chương trình thực hiện nhánh `else`: `n = 15 * 2 + 1` = 31 và in ra 31. Kết quả 7 sai vì đó là giá trị 15 // 2 khi thực hiện nhầm nhánh `if`. Kết quả 30 sai vì quên cộng thêm 1 ở biểu thức `n` * 2 + 1. Kết quả 16 sai vì nhầm thành cộng 1 vào `n` thay vì nhân đôi rồi cộng 1.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp và câu lệnh rẽ nhánh / Chủ đề F"
  },
  {
    "id": "t3-002",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sau. Khi thực thi, màn hình hiển thị chuỗi nào?",
    "code": "diem = 8.0\nif diem >= 8.0:\n    print(\"Gioi\")\nelif diem >= 6.5:\n    print(\"Kha\")\nelif diem >= 5.0:\n    print(\"Trung binh\")\nelse:\n    print(\"Chua dat\")",
    "svg": "",
    "options": [
      "Kha",
      "Gioi",
      "Trung binh",
      "Chua dat"
    ],
    "answer": 1,
    "explanation": "Với `diem = 8.0`, điều kiện đầu tiên `diem >= 8.0` có giá trị đúng (8.$0 \\ge  8$.0). Trong cấu trúc `if`-`elif`-`else`, ngay khi gặp nhánh đúng đầu tiên, chương trình thực hiện lệnh in \"Gioi\" rồi thoát khỏi toàn bộ khối rẽ nhánh. Các kết quả \"Kha\", \"Trung binh\" sai vì tuy 8.0 cũng lớn hơn 6.5 và 5.0 nhưng các nhánh `elif` phía sau không còn được xét. Kết quả \"Chua dat\" sai vì nhánh `else` chỉ chạy khi tất cả điều kiện phía trên đều sai.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-003",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Kết quả in ra màn hình của đoạn chương trình Python sau là gì?",
    "code": "x = 12\nif x >= 10 and x <= 20:\n    print(x - 5)\nelse:\n    print(x + 5)",
    "svg": "",
    "options": [
      "17",
      "12",
      "7",
      "2"
    ],
    "answer": 2,
    "explanation": "Với `x = 12`, biểu thức $x \\ge  10$ cho kết quả `True` và $x \\le  20$ cũng cho kết quả `True`. Phép logic and của hai giá trị `True` cho kết quả `True`, nên chương trình thực hiện lệnh `print(x - 5)` và in ra 12 - 5 = 7. Kết quả 17 sai vì đó là nhánh `else` (12 + 5), chỉ chạy khi điều kiện sai. Kết quả 12 sai vì không thực hiện phép trừ 5. Kết quả 2 sai vì nhầm thành 12 - 10.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-004",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Để kiểm tra số nguyên `n` có đồng thời chia hết cho cả 3 và 5 hay không (nếu đúng in \"Co\", ngược lại in \"Khong\"), đoạn chương trình Python nào sau đây viết đúng?",
    "code": "",
    "svg": "",
    "options": [
      "if n % 3 == 0 or n % 5 == 0:\n    print(\"Co\")\nelse:\n    print(\"Khong\")",
      "if n % 3 == 0 and n % 5 != 0:\n    print(\"Co\")\nelse:\n    print(\"Khong\")",
      "if n % 8 == 0:\n    print(\"Co\")\nelse:\n    print(\"Khong\")",
      "if n % 3 == 0 and n % 5 == 0:\n    print(\"Co\")\nelse:\n    print(\"Khong\")"
    ],
    "answer": 3,
    "explanation": "Một số nguyên `n` đồng thời chia hết cho cả 3 và 5 khi số dư khi chia cho 3 bằng 0 VÀ số dư khi chia cho 5 bằng 0, tức `n % 3 == 0` and `n % 5 == 0`. Đoạn dùng toán tử or sai vì chỉ cần chia hết cho 3 hoặc 5 (ví dụ `n = 6`) đã in \"Co\". Đoạn dùng `n` % $5 \\ne  0$ sai vì kiểm tra chia hết cho 3 nhưng không chia hết cho 5 (với `n = 15` sẽ in \"Khong\"). Đoạn dùng `n % 8 == 0` sai vì cộng hai số chia 3 + 5 = 8 không tương đương với chia hết cho cả 3 và 5 (ví dụ `n = 8` không chia hết cho 3 hay 5).",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-005",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho hai số nguyên `a` và `b`. Đoạn chương trình Python nào sau đây in ra số lớn hơn trong hai số, và in \"Bang nhau\" nếu hai số bằng nhau?",
    "code": "",
    "svg": "",
    "options": [
      "if a > b:\n    print(a)\nelif b > a:\n    print(b)\nelse:\n    print(\"Bang nhau\")",
      "if a >= b:\n    print(a)\nelif b > a:\n    print(b)\nelse:\n    print(\"Bang nhau\")",
      "if a > b:\n    print(a)\nif b > a:\n    print(b)\nelse:\n    print(\"Bang nhau\")",
      "if a == b:\n    print(\"Bang nhau\")\nelif a < b:\n    print(a)\nelse:\n    print(b)"
    ],
    "answer": 0,
    "explanation": "Cấu trúc `if` $a > b$ ... `elif` $b > a$ ... `else` xét đủ 3 trường hợp loại trừ nhau: nếu `a` lớn hơn thì in `a`, nếu `b` lớn hơn thì in `b`, còn lại chắc chắn `a == b` nên in \"Bang nhau\". Đoạn dùng `if` $a \\ge  b$ sai vì khi `a == b` nhánh đầu tiên đã đúng nên in ra giá trị `a` thay vì \"Bang nhau\". Đoạn dùng hai lệnh `if` độc lập (`if` $a > b$ ... rồi `if` $b > a$ ... `else` ...) sai vì khi $a > b$, lệnh `if` thứ nhất in `a` nhưng lệnh `if` thứ hai có điều kiện $b > a$ sai nên nhánh `else` vẫn chạy và in thêm \"Bang nhau\". Đoạn có `elif` $a < b$: `print(a)` sai vì khi `a` nhỏ hơn `b` lại in ra số nhỏ hơn thay vì số lớn hơn.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-006",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Kết quả in ra màn hình khi thực thi đoạn chương trình Python sau là gì?",
    "code": "x = 12\nif x > 5:\n    x = x + 3\nif x > 10:\n    x = x * 2\nprint(x)",
    "svg": "",
    "options": [
      "15",
      "30",
      "24",
      "27"
    ],
    "answer": 1,
    "explanation": "Đoạn chương trình gồm hai lệnh `if` độc lập nhau chứ không phải `if`-`elif`. Bước 1: `x` = $12 > 5$ đúng nên thực hiện `x = 12 + 3` = 15. Bước 2: kiểm tra lệnh `if` thứ hai với giá trị mới `x` = $15 > 10$ đúng nên thực hiện `x = 15 * 2` = 30. Cuối cùng in ra 30. Kết quả 15 sai vì nhầm hai lệnh `if` độc lập thành cấu trúc `if`-`elif` nên bỏ qua lệnh thứ hai. Kết quả 24 sai vì lấy giá trị `x` ban đầu nhân 2 (12 * 2) mà bỏ qua phép cộng 3. Kết quả 27 sai vì tính nhầm 12 * 2 + 3 theo thứ tự ngược lại.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-007",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sau. Khi chạy, chương trình in ra kết quả nào?",
    "code": "x = 24\nif x % 2 == 0:\n    k = 1\nelif x % 6 == 0:\n    k = 2\nelif x % 12 == 0:\n    k = 3\nelse:\n    k = 0\nprint(k)",
    "svg": "",
    "options": [
      "3",
      "2",
      "1",
      "0"
    ],
    "answer": 2,
    "explanation": "Với `x = 24`, tuy 24 chia hết cho cả 2, 6 và 12 nhưng cấu trúc `if`-`elif`-`else` kiểm tra điều kiện tuần tự từ trên xuống dưới và chỉ thực hiện duy nhất nhánh đúng đầu tiên. Điều kiện đầu tiên `x % 2 == 0` đúng (24 % 2 = 0) nên `k` nhận giá trị 1 và các nhánh `elif` còn lại bị bỏ qua. Kết quả 2 và 3 sai vì hiểu nhầm chương trình chọn điều kiện chia hết cho số lớn hơn hoặc tiếp tục chạy xuống các nhánh `elif` sau. Kết quả 0 sai vì nhánh `else` không bao giờ chạy khi đã có nhánh `if` đúng.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-008",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Kết quả in ra màn hình của đoạn chương trình Python có cấu trúc rẽ nhánh lồng nhau sau là gì?",
    "code": "a = -8\nif a > 0:\n    if a % 4 == 0:\n        print(1)\n    else:\n        print(2)\nelse:\n    if a % 4 == 0:\n        print(3)\n    else:\n        print(4)",
    "svg": "",
    "options": [
      "1",
      "2",
      "4",
      "3"
    ],
    "answer": 3,
    "explanation": "Ban đầu `a = -8`. Điều kiện bên ngoài $a > 0$ sai (-8 không lớn hơn 0), nên chương trình đi vào nhánh `else` bên ngoài. Trong nhánh `else`, kiểm tra điều kiện `a % 4 == 0`: vì -8 chia hết cho 4 (-8 % 4 = 0) nên điều kiện đúng và in ra 3. Kết quả 1 sai vì bỏ sót kiểm tra dấu dương $a > 0$ mà chỉ thấy -8 chia hết cho 4. Kết quả 2 sai vì vừa vào nhầm nhánh $a > 0$ vừa tính sai phép chia dư. Kết quả 4 sai vì nhầm rằng số âm -8 không chia hết cho 4.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-009",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Xét độ ưu tiên của các phép toán logic trong Python, đoạn chương trình sau in ra giá trị nào?",
    "code": "a = 4\nb = 9\nif a == 4 or b < 5 and a > 10:\n    print(a + b)\nelse:\n    print(b - a)",
    "svg": "",
    "options": [
      "13",
      "5",
      "4",
      "9"
    ],
    "answer": 0,
    "explanation": "Trong Python, toán tử and có độ ưu tiên cao hơn or, nên điều kiện tương đương với (`a == 4`) or (($b < 5$) and ($a > 10$)). Tính từng phần với `a = 4`, `b = 9`: $b < 5$ là `False`, $a > 10$ là `False` nên ($b < 5$ and $a > 10$) là `False`; còn `a == 4` là `True`. Biểu thức `True` or `False` cho kết quả `True`, nên chương trình in `a` + `b = 4 + 9` = 13. Kết quả 5 sai vì tính từ trái sang phải như ((`a == 4` or $b < 5$) and $a > 10$) cho ra `False` rồi chạy nhánh `else` (9 - 4 = 5). Kết quả 4 và 9 sai vì chỉ in một biến thay vì tổng hoặc hiệu.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-010",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Kết quả in ra màn hình khi thực thi đoạn chương trình Python sau là gì?",
    "code": "n = 47\nd1 = n // 10\nd2 = n % 10\nif d1 + d2 > 10:\n    print(d2 * 10 + d1)\nelse:\n    print(d1 * d2)",
    "svg": "",
    "options": [
      "28",
      "74",
      "11",
      "47"
    ],
    "answer": 1,
    "explanation": "Với `n = 47`: phép chia lấy phần nguyên `d1 = 47 // 10` = 4 (chữ số hàng chục), phép chia lấy dư `d2 = 47 % 10` = 7 (chữ số hàng đơn vị). Tổng d1 + `d2 = 4 + 7` = $11 > 10$ nên điều kiện `if` đúng. Chương trình tính d2 * 10 + `d1 = 7 * 10 + 4` = 74 và in ra 74. Kết quả 28 sai vì chạy nhầm nhánh `else` (4 * 7 = 28) do nhầm tổng không lớn hơn 10. Kết quả 11 sai vì in ra tổng hai chữ số thay vì biểu thức trong nhánh `if`. Kết quả 47 sai vì ghép ngược thành d1 * 10 + d2.",
    "source": "SGK Tin học 10 (KNTT) - Bài 17 & Bài 19: Biểu thức và câu lệnh if"
  },
  {
    "id": "t3-011",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Một năm dương lịch `y` là năm nhuận nếu `y` chia hết cho 400, hoặc `y` chia hết cho 4 đồng thời không chia hết cho 100. Đoạn chương trình Python nào sau đây kiểm tra đúng năm nhuận (in \"Nhuan\" hoặc \"Thuong\")?",
    "code": "",
    "svg": "",
    "options": [
      "if y % 4 == 0:\n    print(\"Nhuan\")\nelse:\n    print(\"Thuong\")",
      "if y % 400 == 0 and y % 4 == 0 and y % 100 != 0:\n    print(\"Nhuan\")\nelse:\n    print(\"Thuong\")",
      "if y % 400 == 0 or (y % 4 == 0 and y % 100 != 0):\n    print(\"Nhuan\")\nelse:\n    print(\"Thuong\")",
      "if y % 400 == 0 or y % 4 == 0 or y % 100 != 0:\n    print(\"Nhuan\")\nelse:\n    print(\"Thuong\")"
    ],
    "answer": 2,
    "explanation": "Điều kiện năm nhuận gồm hai trường hợp nối bằng phép or: chia hết cho 400 (`y % 400 == 0`) HOẶC chia hết cho 4 và không chia hết cho 100 (`y % 4 == 0` and `y` % $100 \\ne  0$). Đoạn chỉ kiểm tra `y % 4 == 0` sai với các năm tròn thế kỷ không chia hết cho 400 như 1900 (in nhầm \"Nhuan\"). Đoạn nối toàn bộ bằng phép and sai vì một số chia hết cho 400 chắc chắn chia hết cho 100 nên điều kiện luôn sai (ví dụ 2000 và 2024 đều bị in \"Thuong\"). Đoạn nối toàn bộ bằng phép or sai vì mọi năm không chia hết cho 100 như 2023 đều làm điều kiện đúng.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-012",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho ba số nguyên dương `a`, `b`, `c`. Đoạn chương trình Python nào kiểm tra đúng `a`, `b`, `c` có lập thành độ dài ba cạnh của một tam giác hay không (in \"Co\" hoặc \"Khong\")?",
    "code": "",
    "svg": "",
    "options": [
      "if a + b > c or a + c > b or b + c > a:\n    print(\"Co\")\nelse:\n    print(\"Khong\")",
      "if a + b >= c and a + c >= b and b + c >= a:\n    print(\"Co\")\nelse:\n    print(\"Khong\")",
      "if a + b > c:\n    print(\"Co\")\nelse:\n    print(\"Khong\")",
      "if a + b > c and a + c > b and b + c > a:\n    print(\"Co\")\nelse:\n    print(\"Khong\")"
    ],
    "answer": 3,
    "explanation": "Theo bất đẳng thức tam giác, ba số dương `a`, `b`, `c` là ba cạnh tam giác khi và chỉ khi tổng hai cạnh bất kỳ đều lớn hơn hẳn cạnh còn lại: `a` + $b > c$ and `a` + $c > b$ and `b` + $c > a$. Đoạn dùng toán tử or sai vì với `a = 1`, `b = 2`, `c = 10` vẫn có 2 + $10 > 1$ nên in nhầm \"Co\". Đoạn dùng dấu >= sai vì với `a = 2`, `b = 3`, `c = 5` thì ba điểm thẳng hàng không tạo thành tam giác nhưng vẫn in \"Co\". Đoạn chỉ kiểm tra `a` + $b > c$ sai vì thiếu hai bất đẳng thức còn lại (ví dụ `a = 10`, `b = 2`, `c = 3` vẫn có 10 + $2 > 3$ nhưng không phải tam giác).",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-013",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Chương trình sau in ra nội dung nào?",
    "code": "n = 7\nif n % 2 == 0:\n    print(\"chan\")\nelse:\n    print(\"le\")",
    "svg": "",
    "options": [
      "chan",
      "le",
      "chan le",
      "Không in gì"
    ],
    "answer": 1,
    "explanation": "7 không chia hết cho 2 nên chương trình in le.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-014",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Chương trình sau in ra nội dung nào?",
    "code": "n = 8\nif n % 2 == 0:\n    print(\"chan\")\nelse:\n    print(\"le\")",
    "svg": "",
    "options": [
      "chan",
      "le",
      "chan le",
      "Không in gì"
    ],
    "answer": 0,
    "explanation": "8 chia hết cho 2 nên chương trình in chan.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-015",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Chương trình sau in ra nội dung nào?",
    "code": "n = 9\nif n % 2 == 0:\n    print(\"chan\")\nelse:\n    print(\"le\")",
    "svg": "",
    "options": [
      "chan",
      "le",
      "chan le",
      "Không in gì"
    ],
    "answer": 1,
    "explanation": "9 không chia hết cho 2 nên chương trình in le.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-016",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sau. Kết quả in ra màn hình là gì?",
    "code": "n = 19\nif n % 5 == 0:\n    print(n // 5)\nelse:\n    print(n % 5)",
    "svg": "",
    "options": [
      "3",
      "3.8",
      "0",
      "4"
    ],
    "answer": 3,
    "explanation": "Với `n = 19`, phép chia lấy dư 19 % 5 = 4 (vì 19 = 5 * 3 + 4). Do $4 \\ne  0$ nên điều kiện `n % 5 == 0` sai, chương trình thực hiện nhánh `else` và in ra `n % 5 = 4`. Kết quả 3 sai vì đó là thương nguyên 19 // 5 ở nhánh `if`. Kết quả 3.8 sai vì vừa chọn nhầm nhánh `if` vừa nhầm phép // thành phép chia thực /. Kết quả 0 sai vì nhầm 19 chia hết cho 5.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-017",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sau. Giá trị in ra màn hình là bao nhiêu?",
    "code": "x = 0\nif x > 0:\n    x += 5\nelif x < 0:\n    x -= 5\nelse:\n    x = 10\nprint(x)",
    "svg": "",
    "options": [
      "10",
      "5",
      "-5",
      "0"
    ],
    "answer": 0,
    "explanation": "Với `x = 0`: điều kiện $x > 0$ là `False`; điều kiện `elif` $x < 0$ cũng là `False`. Do đó chương trình đi vào nhánh `else`, gán `x = 10` và in ra 10. Kết quả 5 sai vì nhầm $0 > 0$ là đúng. Kết quả -5 sai vì nhầm $0 < 0$ là đúng. Kết quả 0 sai vì nghĩ rằng không có nhánh nào chạy nên `x` giữ nguyên.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-018",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sử dụng toán tử phủ định not sau. Kết quả hiển thị trên màn hình là gì?",
    "code": "a = 5\nb = 10\nif a < b and not (b % 3 == 0):\n    print(a + b)\nelse:\n    print(b - a)",
    "svg": "",
    "options": [
      "5",
      "15",
      "50",
      "10"
    ],
    "answer": 1,
    "explanation": "Với `a = 5`, `b = 10`: biểu thức $a < b$ cho kết quả `True`. Biểu thức `b % 3 == 0` cho kết quả `False` (10 % 3 = 1), nên phủ định not (`b % 3 == 0`) cho kết quả `True`. Phép and của hai giá trị `True` cho kết quả `True`, nên chương trình in ra `a` + `b = 15`. Kết quả 5 sai vì bỏ sót toán tử not nên chạy nhầm nhánh `else` (10 - 5 = 5). Kết quả 50 và 10 sai vì không khớp biểu thức in ra ở cả hai nhánh.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-019",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho số nguyên `n`. Đoạn chương trình Python nào sau đây kiểm tra đúng `n` là số chẵn và lớn hơn hẳn 10 (nếu đúng in \"Dung\", ngược lại in \"Sai\")?",
    "code": "",
    "svg": "",
    "options": [
      "if n % 2 == 0 or n > 10:\n    print(\"Dung\")\nelse:\n    print(\"Sai\")",
      "if n % 2 == 0 and n >= 10:\n    print(\"Dung\")\nelse:\n    print(\"Sai\")",
      "if n % 2 == 0 and n > 10:\n    print(\"Dung\")\nelse:\n    print(\"Sai\")",
      "if n % 2 != 0 and n > 10:\n    print(\"Dung\")\nelse:\n    print(\"Sai\")"
    ],
    "answer": 2,
    "explanation": "Số nguyên `n` là số chẵn (`n % 2 == 0`) đồng thời lớn hơn hẳn 10 ($n > 10$) được viết bằng phép kết hợp and: `if` `n % 2 == 0` and $n > 10$. Đoạn dùng toán tử or sai vì số lẻ lớn hơn 10 như 13 hoặc số chẵn nhỏ hơn 10 như 4 vẫn in \"Dung\". Đoạn dùng $n \\ge  10$ sai vì với `n = 10` không lớn hơn hẳn 10 nhưng vẫn in \"Dung\". Đoạn dùng `n` % $2 \\ne  0$ sai vì kiểm tra số lẻ thay vì số chẵn.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-020",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python gồm hai lệnh `if` liên tiếp sau. Kết quả in ra màn hình là bao nhiêu?",
    "code": "x = 20\nif x % 4 == 0:\n    x -= 5\nif x % 5 == 0:\n    x += 7\nprint(x)",
    "svg": "",
    "options": [
      "15",
      "27",
      "20",
      "22"
    ],
    "answer": 3,
    "explanation": "Hai câu lệnh `if` đứng độc lập nên được thực hiện lần lượt. Ở lệnh `if` đầu tiên, `x = 20` chia hết cho 4 nên `x` giảm đi 5, trở thành `x = 15`. Ở lệnh `if` thứ hai, kiểm tra với giá trị mới `x = 15`: vì 15 % 5 == 0 đúng nên `x` tăng thêm 7, trở thành `x = 22`. Kết quả 15 sai vì nhầm lệnh `if` thứ hai là `elif` nên bỏ qua. Kết quả 27 sai vì chỉ cộng 7 vào 20 mà bỏ qua phép trừ 5. Kết quả 20 sai vì không cập nhật `x` qua hai lệnh `if`.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-021",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Chú ý mức thụt lề của từng câu lệnh trong đoạn chương trình Python sau. Kết quả in ra màn hình là bao nhiêu?",
    "code": "x = 3\ny = 10\nif x > 5:\n    y = 1\ny += 4\nprint(y)",
    "svg": "",
    "options": [
      "14",
      "10",
      "5",
      "1"
    ],
    "answer": 0,
    "explanation": "Trong Python, chỉ các lệnh thụt lề bên dưới `if` mới thuộc khối lệnh của `if`. Với `x = 3`, điều kiện $x > 5$ sai nên lệnh `y = 1` bị bỏ qua (`y` vẫn bằng 10). Lệnh `y += 4` không thụt lề nên nằm ngoài khối `if` và luôn được thực thi: `y = 10 + 4` = 14. Kết quả 10 sai vì hiểu nhầm lệnh `y += 4` cũng nằm trong nhánh `if`. Kết quả 5 sai vì cho rằng `y = 1` đã chạy rồi mới cộng 4. Kết quả 1 sai vì cho rằng chỉ chạy lệnh `y = 1`.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-022",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Phân biệt phép chia nguyên // và phép chia thực / trong Python, kết quả in ra của đoạn chương trình sau là gì?",
    "code": "a = 7\nb = 2\nif a // b == 3 and a / b > 3:\n    print(a - b)\nelse:\n    print(a + b)",
    "svg": "",
    "options": [
      "9",
      "5",
      "3",
      "3.5"
    ],
    "answer": 1,
    "explanation": "Trong Python, phép chia lấy phần nguyên 7 // 2 = 3 (nên 7 // 2 == 3 là `True`), còn phép chia thực 7 / 2 = 3.5 (nên 7 / $2 > 3$ cũng là `True`). Vì cả hai vế của phép and đều `True`, chương trình chạy nhánh `if` và in ra `a` - `b = 7 - 2` = 5. Kết quả 9 sai vì nhầm 7 / 2 cũng bằng 3 nên cho điều kiện `a` / $b > 3$ là `False` rồi chạy nhánh `else` (7 + 2 = 9). Kết quả 3 và 3.5 sai vì chương trình không in ra thương của phép chia.",
    "source": "SGK Tin học 10 (KNTT) - Bài 17 & Bài 19: Biểu thức và câu lệnh if"
  },
  {
    "id": "t3-023",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python có rẽ nhánh lồng nhau sau. Khi chạy, màn hình in ra giá trị nào?",
    "code": "a = 9\nb = 4\nif a % 3 == 0:\n    if b % 3 == 0:\n        print(a + b)\n    else:\n        print(a * 2 - b)\nelse:\n    print(a - b)",
    "svg": "",
    "options": [
      "13",
      "5",
      "14",
      "18"
    ],
    "answer": 2,
    "explanation": "Với `a = 9`, `b = 4`: điều kiện ngoài `a % 3 == 0` đúng (9 chia hết cho 3) nên đi vào khối `if` bên ngoài. Bên trong, điều kiện `b % 3 == 0` sai (4 % 3 = $1 \\ne  0$), nên thực hiện nhánh `else` con: in ra `a` * 2 - `b = 9 * 2 - 4` = 14. Kết quả 13 sai vì vào nhầm nhánh `b % 3 == 0` (9 + 4 = 13). Kết quả 5 sai vì vào nhầm nhánh `else` ngoài (9 - 4 = 5). Kết quả 18 sai vì quên trừ `b` sau khi tính `a` * 2.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-024",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python tách ba chữ số của số nguyên `n` sau. Giá trị in ra màn hình là bao nhiêu?",
    "code": "n = 258\na = n // 100\nb = (n // 10) % 10\nc = n % 10\nif a + b < c:\n    print(c - b + a)\nelse:\n    print(a + b + c)",
    "svg": "",
    "options": [
      "15",
      "7",
      "1",
      "5"
    ],
    "answer": 3,
    "explanation": "Với `n = 258`: `a = 258 // 100` = 2 (hàng trăm), `b` = (258 // 10) % 10 = 25 % 10 = 5 (hàng chục), `c = 258 % 10` = 8 (hàng đơn vị). Kiểm tra điều kiện `a` + $b < c$: 2 + 5 = $7 < 8$ đúng, nên thực hiện nhánh `if`: `c` - `b` + `a = 8 - 5 + 2` = 5. Kết quả 15 sai vì chạy nhầm nhánh `else` (2 + 5 + 8 = 15). Kết quả 7 sai vì in tổng `a` + `b` thay vì `c` - `b` + `a`. Kết quả 1 sai vì tính nhầm 8 - (5 + 2) = 1 thay vì tính từ trái sang phải (8 - 5) + 2.",
    "source": "SGK Tin học 10 (KNTT) - Bài 17 & Bài 19: Biểu thức và câu lệnh if"
  },
  {
    "id": "t3-025",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sau. Kết quả in ra màn hình là gì?",
    "code": "x = 15\nif x % 3 == 0 and (x % 2 == 0 or x > 10):\n    x = x // 3 + 4\nelse:\n    x = x * 2\nprint(x)",
    "svg": "",
    "options": [
      "9",
      "30",
      "19",
      "5"
    ],
    "answer": 0,
    "explanation": "Với `x = 15`: biểu thức `x % 3 == 0` là `True`; trong ngoặc có `x % 2 == 0` (`False`) or $x > 10$ (`True`) nên cả ngoặc bằng `True`. Phép and của hai vế `True` cho kết quả `True`, nên thực hiện nhánh `if`: `x = 15 // 3 + 4` = 5 + 4 = 9. Kết quả 30 sai vì nhầm điều kiện sai (do thấy 15 lẻ) rồi chạy nhánh `else` (15 * 2 = 30). Kết quả 19 sai vì tính nhầm 15 + 4 mà quên chia nguyên cho 3. Kết quả 5 sai vì tính 15 // 3 mà quên cộng thêm 4.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-026",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho ba số nguyên `a`, `b`, `c`. Không dùng hàm `min()`, đoạn chương trình Python nào sau đây luôn tìm và in đúng giá trị nhỏ nhất trong ba số?",
    "code": "",
    "svg": "",
    "options": [
      "m = a\nif b < m:\n    m = b\nelif c < m:\n    m = c\nprint(m)",
      "m = a\nif b < m:\n    m = b\nif c < m:\n    m = c\nprint(m)",
      "m = 0\nif a < m:\n    m = a\nif b < m:\n    m = b\nif c < m:\n    m = c\nprint(m)",
      "m = a\nif b > m:\n    m = b\nif c > m:\n    m = c\nprint(m)"
    ],
    "answer": 1,
    "explanation": "Khởi tạo `m = a` rồi dùng hai lệnh `if` độc lập (`if` $b < m$: `m = b` và `if` $c < m$: `m = c`) giúp cập nhật `m` mỗi khi gặp số nhỏ hơn, đảm bảo đúng với mọi bộ số âm hay dương. Đoạn dùng `elif` $c < m$ sai khi $b < a$ và $c < b$ (ví dụ `a = 9`, `b = 5`, `c = 2`): nhánh $b < m$ đúng khiến nhánh `elif` bị bỏ qua nên in sai là 5. Đoạn khởi tạo `m = 0` sai khi cả ba số đều dương (ví dụ 3, 5, 7 thì in sai là 0). Đoạn dùng dấu > sai vì tìm giá trị lớn nhất thay vì nhỏ nhất.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-027",
    "sub": "re-nhanh",
    "difficulty": 2,
    "lang": "python",
    "question": "Trong Python, để kiểm tra số nguyên `x` có nằm NGOÀI đoạn [10, 50] hay không (tức nhỏ hơn 10 hoặc lớn hơn 50; nếu đúng in \"Ngoai\", ngược lại in \"Trong\"), đoạn chương trình nào viết đúng?",
    "code": "",
    "svg": "",
    "options": [
      "if x <= 10 or x >= 50:\n    print(\"Ngoai\")\nelse:\n    print(\"Trong\")",
      "if x < 10 and x > 50:\n    print(\"Ngoai\")\nelse:\n    print(\"Trong\")",
      "if x < 10 or x > 50:\n    print(\"Ngoai\")\nelse:\n    print(\"Trong\")",
      "if x > 10 and x < 50:\n    print(\"Ngoai\")\nelse:\n    print(\"Trong\")"
    ],
    "answer": 2,
    "explanation": "Một số nằm ngoài đoạn đóng [10, 50] khi nhỏ hơn hẳn 10 HOẶC lớn hơn hẳn 50: `if` $x < 10$ or $x > 50$ (hai mốc 10 và 50 vẫn thuộc đoạn nên in \"Trong\"). Đoạn dùng <= và >= sai tại hai mốc biên `x = 10` và `x = 50` (bị in nhầm \"Ngoai\"). Đoạn dùng toán tử and ($x < 10$ and $x > 50$) sai vì không có số nào vừa nhỏ hơn 10 vừa lớn hơn 50 nên luôn in \"Trong\". Đoạn dùng $x > 10$ and $x < 50$ sai vì kiểm tra khoảng bên trong (10, 50) chứ không phải bên ngoài.",
    "source": "SGK Tin học 10 (KNTT) - Bài 19: Câu lệnh rẽ nhánh if"
  },
  {
    "id": "t3-028",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Chương trình sau in ra nội dung nào?",
    "code": "n = 6\nif n % 2 == 0:\n    print(\"chan\")\nelse:\n    print(\"le\")",
    "svg": "",
    "options": [
      "chan",
      "le",
      "chan le",
      "Không in gì"
    ],
    "answer": 0,
    "explanation": "6 chia hết cho 2 nên chương trình in chan.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-029",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Chương trình sau in ra nội dung nào?",
    "code": "n = 7\nif n % 2 == 0:\n    print(\"chan\")\nelse:\n    print(\"le\")",
    "svg": "",
    "options": [
      "chan",
      "le",
      "chan le",
      "Không in gì"
    ],
    "answer": 1,
    "explanation": "7 không chia hết cho 2 nên chương trình in le.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-030",
    "sub": "re-nhanh",
    "difficulty": 1,
    "lang": "python",
    "question": "Chương trình sau in ra nội dung nào?",
    "code": "n = 8\nif n % 2 == 0:\n    print(\"chan\")\nelse:\n    print(\"le\")",
    "svg": "",
    "options": [
      "chan",
      "le",
      "chan le",
      "Không in gì"
    ],
    "answer": 0,
    "explanation": "8 chia hết cho 2 nên chương trình in chan.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-031",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Kết quả in ra màn hình khi thực thi đoạn chương trình Python sau là gì?",
    "code": "s = 0\nfor i in range(1, 6):\n    s = s + i\nprint(s)",
    "svg": "",
    "options": [
      "21",
      "10",
      "15",
      "6"
    ],
    "answer": 2,
    "explanation": "Hàm `range(1, 6)` sinh dãy số nguyên từ 1 đến 5 (không bao gồm 6): `i` lần lượt nhận 1, 2, 3, 4, 5. Giá trị `s` cộng dồn: 0 + 1 + 2 + 3 + 4 + 5 = 15. Kết quả 21 sai vì nhầm `range(1, 6)` có chứa cả số 6 (15 + 6 = 21). Kết quả 10 sai vì dừng sớm ở `i = 4`. Kết quả 6 sai vì chỉ lấy giá trị mốc cuối chứ không cộng dồn.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-032",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sau. Giá trị in ra màn hình là bao nhiêu?",
    "code": "s = 0\nfor i in range(2, 11, 2):\n    s += i\nprint(s)",
    "svg": "",
    "options": [
      "20",
      "25",
      "40",
      "30"
    ],
    "answer": 3,
    "explanation": "Hàm `range(2, 11, 2)` bắt đầu từ 2, bước nhảy 2, dừng trước 11 nên sinh các giá trị 2, 4, 6, 8, 10. Tổng `s = 2 + 4 + 6 + 8 + 10` = 30. Kết quả 20 sai vì bỏ sót số 10 (nhầm dừng trước 10). Kết quả 25 sai vì nhầm thành tổng các số lẻ 1 + 3 + 5 + 7 + 9. Kết quả 40 sai vì cộng nhầm thêm số 10 hoặc bước nhảy.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-033",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Đoạn chương trình Python sau in ra dãy số nào trên màn hình?",
    "code": "for i in range(10, 1, -3):\n    print(i, end=\" \")",
    "svg": "",
    "options": [
      "10 7 4",
      "10 7 4 1",
      "7 4 1",
      "10 8 6 4 2"
    ],
    "answer": 0,
    "explanation": "Hàm `range(10, 1, -3)` bắt đầu từ 10, giảm mỗi bước 3 đơn vị và dừng khi giá trị nhỏ hơn hoặc bằng 1 (không lấy 1). Các giá trị `i` lần lượt là: 10, 7, 4 (bước kế tiếp là 1 không lớn hơn mốc dừng 1 nên dừng). Do đó màn hình in ra 10 7 4. Dãy 10 7 4 1 sai vì nhầm `range` lấy luôn giá trị mốc dừng 1. Dãy 7 4 1 sai vì bỏ sót giá trị đầu 10 và lấy thêm mốc dừng 1. Dãy 10 8 6 4 2 sai vì dùng nhầm bước nhảy -2 thay vì -3.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-034",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Kết quả in ra màn hình khi thực thi đoạn chương trình Python dùng vòng lặp `while` sau là gì?",
    "code": "p = 1\ni = 1\nwhile i <= 4:\n    p = p * i\n    i = i + 1\nprint(p)",
    "svg": "",
    "options": [
      "10",
      "24",
      "6",
      "120"
    ],
    "answer": 1,
    "explanation": "Vòng lặp chạy với `i` lần lượt là 1, 2, 3, 4: `i = 1` -> `p = 1 * 1` = 1; `i = 2` -> `p = 1 * 2` = 2; `i = 3` -> `p = 2 * 3` = 6; `i = 4` -> `p = 6 * 4` = 24; sau đó `i = 5` làm điều kiện $i \\le  4$ sai và kết thúc. Kết quả in ra là 24. Kết quả 10 sai vì tính nhầm thành phép cộng 1 + 2 + 3 + 4. Kết quả 6 sai vì nhầm điều kiện dừng là $i < 4$ nên chỉ nhân đến 3. Kết quả 120 sai vì nhân thêm cả `i = 5`.",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while"
  },
  {
    "id": "t3-035",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sau. Khi chạy, chương trình in ra kết quả nào?",
    "code": "s = 10\nfor i in range(5, 1):\n    s = s + i\nprint(s)",
    "svg": "",
    "options": [
      "24",
      "15",
      "10",
      "0"
    ],
    "answer": 2,
    "explanation": "Hàm `range(5, 1)` có bước nhảy mặc định là +1 nhưng giá trị đầu (5) đã lớn hơn giá trị cuối (1), nên dãy sinh ra là rỗng (vòng lặp chạy 0 lần). Biến `s` không hề bị thay đổi, vẫn giữ nguyên giá trị ban đầu là 10. Kết quả 24 sai vì nhầm `range(5, 1)` tự đếm lùi 5, 4, 3, 2 rồi cộng vào $10_{10}$+ 14 = 24). Kết quả 15 sai vì nhầm vòng lặp chạy một lần với `i = 5`. Kết quả 0 sai vì nhầm `s` bị đặt về 0 khi vòng lặp không chạy.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-036",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Để in ra tất cả các bội số nguyên dương của 3 từ 3 đến 18 (gồm 3, 6, 9, 12, 15, 18 trên cùng một dòng cách nhau bằng dấu cách), đoạn chương trình Python nào viết đúng?",
    "code": "",
    "svg": "",
    "options": [
      "for i in range(3, 18, 3):\n    print(i, end=\" \")",
      "for i in range(1, 19, 3):\n    print(i, end=\" \")",
      "for i in range(3, 19, 2):\n    print(i, end=\" \")",
      "for i in range(3, 19, 3):\n    print(i, end=\" \")"
    ],
    "answer": 3,
    "explanation": "`range(3, 19, 3)` bắt đầu tại 3, bước nhảy 3, kết thúc trước 19 nên sinh đúng 6 số: 3, 6, 9, 12, 15, 18. Đoạn dùng `range(3, 18, 3)` sai vì dừng trước 18 nên thiếu số 18. Đoạn dùng `range(1, 19, 3)` sai vì bắt đầu từ 1 nên sinh dãy 1, 4, 7, 10, 13, 16 không phải bội của 3. Đoạn dùng `range(3, 19, 2)` sai vì bước nhảy là 2 nên sinh dãy số lẻ 3, 5, 7, ..., 17.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-037",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Kết quả in ra màn hình của đoạn chương trình Python sau là bao nhiêu?",
    "code": "s = 0\nfor i in range(1, 13):\n    if i % 3 == 0 and i % 2 != 0:\n        s += i\nprint(s)",
    "svg": "",
    "options": [
      "12",
      "30",
      "18",
      "24"
    ],
    "answer": 0,
    "explanation": "Vòng lặp duyệt `i` từ 1 đến 12. Điều kiện `i % 3 == 0` and `i` % $2 \\ne  0$ chọn các số lẻ chia hết cho 3. Trong đoạn từ 1 đến 12, các bội của 3 là 3, 6, 9, 12; trong đó chỉ có 3 và 9 là số lẻ. Vậy `s = 3 + 9` = 12. Kết quả 30 sai vì cộng tất cả bội của 3 (3 + 6 + 9 + 12 = 30) mà quên điều kiện lẻ. Kết quả 18 sai vì cộng nhầm hai bội chẵn của 3 là 6 + 12 = 18. Kết quả 24 sai vì cộng nhầm thêm số 12.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-038",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Đoạn chương trình Python sau thực hiện đếm và in ra kết quả nào?",
    "code": "n = 12\nc = 0\nfor i in range(1, n + 1):\n    if n % i == 0:\n        c += 1\nprint(c)",
    "svg": "",
    "options": [
      "5",
      "6",
      "4",
      "28"
    ],
    "answer": 1,
    "explanation": "Vòng lặp duyệt `i` từ 1 đến 12 và tăng biến đếm `c` mỗi khi 12 chia hết cho `i` (tức đếm số ước nguyên dương của 12). Các ước nguyên dương của 12 là: 1, 2, 3, 4, 6, 12 — gồm đúng 6 ước nên `c = 6`. Kết quả 5 sai vì quên ước 12 (nhầm `range(1, n)`) hoặc quên ước 1. Kết quả 4 sai vì bỏ sót cả hai ước 1 và 12. Kết quả 28 sai vì nhầm thành tính tổng các ước (1 + 2 + 3 + 4 + 6 + 12 = 28) thay vì đếm số lượng.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-039",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sử dụng lệnh `break` sau. Kết quả in ra màn hình là bao nhiêu?",
    "code": "s = 0\nfor i in range(1, 10):\n    if i * i > 20:\n        break\n    s += i\nprint(s)",
    "svg": "",
    "options": [
      "15",
      "20",
      "10",
      "45"
    ],
    "answer": 2,
    "explanation": "Theo dõi từng bước lặp: `i = 1` ($1 \\le  20$): `s = 1`; `i = 2` ($4 \\le  20$): `s = 3`; `i = 3` ($9 \\le  20$): `s = 6`; `i = 4` ($16 \\le  20$): `s = 10`. Đến `i = 5`: `i` * `i` = $25 > 20$ nên lệnh `break` thoát vòng lặp ngay trước khi cộng 5 vào `s`. Kết quả in ra là 10. Kết quả 15 sai vì cộng nhầm cả `i = 5` trước khi thoát vòng lặp. Kết quả 20 sai vì nhầm với hằng số 20 trong điều kiện so sánh. Kết quả 45 sai vì chạy hết từ 1 đến 9 mà bỏ qua lệnh `break`.",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while / break"
  },
  {
    "id": "t3-040",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sử dụng lệnh `continue` sau. Giá trị in ra màn hình là bao nhiêu?",
    "code": "s = 0\nfor i in range(1, 8):\n    if i % 3 == 0:\n        continue\n    s += i\nprint(s)",
    "svg": "",
    "options": [
      "28",
      "3",
      "9",
      "19"
    ],
    "answer": 3,
    "explanation": "Vòng lặp duyệt `i` từ 1 đến 7. Khi `i` chia hết cho 3 (tức `i = 3` và `i = 6`), lệnh `continue` bỏ qua phần còn lại của lần lặp đó (không cộng vào `s`) và chuyển sang giá trị `i` tiếp theo. Các giá trị được cộng vào `s` là: 1 + 2 + 4 + 5 + 7 = 19. Kết quả 28 sai vì cộng tất cả các số từ 1 đến 7 mà không bỏ qua 3 và 6. Kết quả 3 sai vì nhầm `continue` thành `break` nên dừng hẳn ngay khi `i = 3` (1 + 2 = 3). Kết quả 9 sai vì tính nhầm tổng các số bị bỏ qua (3 + 6 = 9).",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while / continue"
  },
  {
    "id": "t3-041",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Đoạn chương trình Python tách chữ số sau in ra kết quả nào?",
    "code": "n = 4075\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)",
    "svg": "",
    "options": [
      "16",
      "4",
      "11",
      "12"
    ],
    "answer": 0,
    "explanation": "Mỗi vòng lặp lấy chữ số tận cùng `n` % 10 cộng vào `s` rồi bỏ chữ số đó bằng `n //= 10`: Lần 1: `n = 4075` -> `s = 5`, `n = 407`; Lần 2: `s = 5 + 7` = 12, `n = 40`; Lần 3: `s = 12 + 0` = 12, `n = 4`; Lần 4: `s = 12 + 4` = 16, `n = 0` (dừng). Vậy chương trình tính tổng các chữ số của 4075 và in ra 16. Kết quả 4 sai vì nhầm thành đếm số lượng chữ số. Kết quả 11 sai vì bỏ sót chữ số hàng đơn vị 5 (4 + 0 + 7 = 11). Kết quả 12 sai vì bỏ sót chữ số hàng nghìn 4 (nhầm dừng khi $n < 10$).",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while"
  },
  {
    "id": "t3-042",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Kết quả in ra màn hình của đoạn chương trình Python sau là gì?",
    "code": "n = 28341\nc = 0\nwhile n > 0:\n    d = n % 10\n    if d % 2 == 0:\n        c += 1\n    n //= 10\nprint(c)",
    "svg": "",
    "options": [
      "2",
      "3",
      "5",
      "14"
    ],
    "answer": 1,
    "explanation": "Vòng lặp tách lần lượt từng chữ số của 28341 từ phải sang trái: 1 (lẻ), 4 (chẵn -> `c = 1`), 3 (lẻ), 8 (chẵn -> `c = 2`), 2 (chẵn -> `c = 3`). Sau 5 bước `n = 0`, vòng lặp kết thúc và in ra `c = 3` (số lượng chữ số chẵn). Kết quả 2 sai vì đếm nhầm chữ số lẻ (1 và 3). Kết quả 5 sai vì đếm tất cả 5 chữ số của `n`. Kết quả 14 sai vì tính tổng các chữ số chẵn (2 + 8 + 4 = 14) thay vì đếm số lượng.",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while"
  },
  {
    "id": "t3-043",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Trong 4 đoạn chương trình Python dùng vòng lặp `while` dưới đây, đoạn nào rơi vào trạng thái lặp vô hạn (không bao giờ kết thúc)?",
    "code": "",
    "svg": "",
    "options": [
      "i = 10\nwhile i > 0:\n    i -= 3",
      "i = 1\nwhile i <= 5:\n    i += 2",
      "i = 2\nwhile i > 0:\n    i += 2",
      "i = 5\nwhile i > 10:\n    i += 1"
    ],
    "answer": 2,
    "explanation": "Ở đoạn khởi tạo `i = 2` với điều kiện `while` $i > 0$ và bước cập nhật `i += 2`, biến `i` nhận các giá trị tăng mãi 2, 4, 6, 8, ... nên điều kiện $i > 0$ luôn luôn đúng, gây lặp vô hạn. Đoạn `i = 10`; `while` $i > 0$: `i -= 3` dừng sau 4 lần khi `i = -2`. Đoạn `i = 1`; `while` $i \\le  5$: `i += 2` dừng sau 3 lần khi `i = 7`. Đoạn `i = 5`; `while` $i > 10$: `i += 1` sai điều kiện ngay từ đầu nên lặp 0 lần rồi dừng ngay.",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while"
  },
  {
    "id": "t3-044",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Để tính và in ra tổng các số lẻ `S = 1 + 3 + 5` + ... + 19, đoạn chương trình Python nào sau đây viết đúng?",
    "code": "",
    "svg": "",
    "options": [
      "s = 0\nfor i in range(1, 19, 2):\n    s += i\nprint(s)",
      "s = 1\nfor i in range(1, 20, 2):\n    s += i\nprint(s)",
      "s = 0\nfor i in range(1, 20):\n    s += i\nprint(s)",
      "s = 0\nfor i in range(1, 20, 2):\n    s += i\nprint(s)"
    ],
    "answer": 3,
    "explanation": "Khởi tạo `s = 0` và duyệt `range(1, 20, 2)` sẽ sinh đúng dãy số lẻ 1, 3, 5, ..., 19 và cộng dồn cho tổng 100. Đoạn dùng `range(1, 19, 2)` sai vì mốc dừng 19 không được lấy nên thiếu số hạng cuối 19 (ra 81). Đoạn khởi tạo `s = 1` sai vì dư thêm 1 đơn vị ngay từ đầu (ra 101). Đoạn dùng `range(1, 20)` không có bước nhảy 2 sai vì cộng cả số chẵn lẫn số lẻ (ra 190).",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-045",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho số nguyên dương `n`. Đoạn chương trình Python nào sau đây đếm và in đúng số lượng các số nguyên trong đoạn [1, `n`] chia hết cho 4 nhưng KHÔNG chia hết cho 8?",
    "code": "",
    "svg": "",
    "options": [
      "c = 0\nfor i in range(1, n + 1):\n    if i % 4 == 0 and i % 8 != 0:\n        c += 1\nprint(c)",
      "c = 0\nfor i in range(1, n):\n    if i % 4 == 0 and i % 8 != 0:\n        c += 1\nprint(c)",
      "c = 0\nfor i in range(1, n + 1):\n    if i % 4 == 0 or i % 8 != 0:\n        c += 1\nprint(c)",
      "c = 0\nfor i in range(1, n + 1):\n    if i % 4 == 0 and i % 8 != 0:\n        c += i\nprint(c)"
    ],
    "answer": 0,
    "explanation": "Để duyệt đủ đoạn [1, `n`] phải dùng `range(1, n + 1)`; điều kiện chia hết cho 4 và không chia hết cho 8 là `i % 4 == 0` and `i` % $8 \\ne  0$; và đếm số lượng thì tăng `c += 1`. Đoạn dùng `range(1, n)` sai vì bỏ sót chính giá trị `n` (ví dụ với `n = 12` bị thiếu số 12). Đoạn dùng toán tử or sai vì hầu hết mọi số không chia hết cho 8 (như 1, 2, 3) đều bị đếm. Đoạn viết `c += i` sai vì tính tổng các số thỏa mãn thay vì đếm số lượng.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-046",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho số nguyên dương `n` không có chữ số 0 ở cuối (ví dụ `n = 1234`). Đoạn chương trình Python nào tạo và in đúng số đảo ngược của `n` (ví dụ 4321)?",
    "code": "",
    "svg": "",
    "options": [
      "rev = 0\nwhile n > 0:\n    rev = rev + n % 10\n    n //= 10\nprint(rev)",
      "rev = 0\nwhile n > 0:\n    rev = rev * 10 + n % 10\n    n //= 10\nprint(rev)",
      "rev = 1\nwhile n > 0:\n    rev = rev * 10 + n % 10\n    n //= 10\nprint(rev)",
      "rev = 0\nwhile n > 0:\n    rev = rev * 10 + n // 10\n    n //= 10\nprint(rev)"
    ],
    "answer": 1,
    "explanation": "Với rev khởi tạo bằng 0, mỗi bước dịch các chữ số đã có sang trái một hàng (rev * 10) rồi ghép chữ số cuối (`n` % 10), sau đó bỏ chữ số cuối của `n` (`n //= 10`): với 1234 -> 4 -> 43 -> 432 -> 4321. Đoạn viết `rev = rev + n % 10` sai vì chỉ cộng tổng các chữ số (10) thay vì ghép số đảo ngược. Đoạn khởi tạo `rev = 1` sai vì ghép thừa chữ số 1 ở đầu (cho ra 14321). Đoạn viết `n` // 10 thay cho `n` % 10 sai vì ghép phần thương thay vì chữ số hàng đơn vị.",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while"
  },
  {
    "id": "t3-047",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Kết quả chương trình sau là gì?",
    "code": "s = 0\nfor i in range(1, 6):\n    s += i\nprint(s)",
    "svg": "",
    "options": [
      "15",
      "14",
      "16",
      "5"
    ],
    "answer": 0,
    "explanation": "Vòng lặp cộng các số từ 1 đến 5; tổng là 15.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-048",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Kết quả chương trình sau là gì?",
    "code": "s = 0\nfor i in range(1, 3):\n    s += i\nprint(s)",
    "svg": "",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "answer": 0,
    "explanation": "Vòng lặp cộng các số từ 1 đến 2; tổng là 3.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-049",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Kết quả chương trình sau là gì?",
    "code": "s = 0\nfor i in range(1, 4):\n    s += i\nprint(s)",
    "svg": "",
    "options": [
      "6",
      "5",
      "7",
      "3"
    ],
    "answer": 0,
    "explanation": "Vòng lặp cộng các số từ 1 đến 3; tổng là 6.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-050",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Kết quả chương trình sau là gì?",
    "code": "s = 0\nfor i in range(1, 5):\n    s += i\nprint(s)",
    "svg": "",
    "options": [
      "10",
      "9",
      "11",
      "4"
    ],
    "answer": 0,
    "explanation": "Vòng lặp cộng các số từ 1 đến 4; tổng là 10.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-051",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sau. Kết quả in ra màn hình là bao nhiêu?",
    "code": "s = 0\nfor i in range(1, 7):\n    if i % 2 == 0:\n        s += i\nprint(s)",
    "svg": "",
    "options": [
      "21",
      "9",
      "12",
      "6"
    ],
    "answer": 2,
    "explanation": "Hàm `range(1, 7)` sinh các số 1, 2, 3, 4, 5, 6. Chỉ các số chẵn (`i % 2 == 0`) là 2, 4, 6 được cộng vào `s`, nên `s = 2 + 4 + 6` = 12. Kết quả 21 sai vì cộng tất cả các số từ 1 đến 6. Kết quả 9 sai vì cộng các số lẻ (1 + 3 + 5 = 9). Kết quả 6 sai vì bỏ sót số 6 (nhầm `range(1, 7)` chỉ đến 5).",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-052",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sử dụng hàm `range(5)` một tham số sau. Giá trị in ra màn hình là bao nhiêu?",
    "code": "s = 0\nfor i in range(5):\n    s += i * 2\nprint(s)",
    "svg": "",
    "options": [
      "30",
      "10",
      "15",
      "20"
    ],
    "answer": 3,
    "explanation": "Hàm `range(5)` bắt đầu từ 0 và dừng trước 5 nên sinh 5 giá trị: 0, 1, 2, 3, 4. Khi nhân đôi và cộng dồn: `s = 0*2 + 1*2 + 2*2 + 3*2 + 4*2` = 0 + 2 + 4 + 6 + 8 = 20. Kết quả 30 sai vì nhầm `range(5)` chạy từ 1 đến 5, nên tổng là 1*2 + 2*2 + 3*2 + 4*2 + 5*2 = 30). Kết quả 10 sai vì quên nhân 2 (0 + 1 + 2 + 3 + 4 = 10). Kết quả 15 sai vì tính nhầm 1 + 2 + 3 + 4 + 5.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-053",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Đoạn chương trình Python sau thực hiện thân vòng lặp `for` bao nhiêu lần (tức giá trị `c` in ra bằng bao nhiêu)?",
    "code": "c = 0\nfor i in range(4, 15, 3):\n    c += 1\nprint(c)",
    "svg": "",
    "options": [
      "4",
      "5",
      "3",
      "11"
    ],
    "answer": 0,
    "explanation": "Hàm `range(4, 15, 3)` bắt đầu từ 4, mỗi bước tăng 3 và nhỏ hơn hẳn 15, nên `i` lần lượt nhận các giá trị: 4, 7, 10, 13 (số kế tiếp là $16 \\ge  15$ nên dừng). Tổng cộng có đúng 4 giá trị nên vòng lặp chạy 4 lần và in ra 4. Kết quả 5 sai vì đếm dư thêm một bước vượt quá 15. Kết quả 3 sai vì bỏ sót giá trị cuối 13 hoặc giá trị đầu 4. Kết quả 11 sai vì tính nhầm 15 - 4 = 11 mà quên bước nhảy 3.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-054",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python dùng vòng lặp `while` sau. Kết quả in ra màn hình là gì?",
    "code": "x = 3\nc = 0\nwhile x < 20:\n    x *= 2\n    c += 1\nprint(x, c)",
    "svg": "",
    "options": [
      "12 2",
      "24 3",
      "48 4",
      "24 4"
    ],
    "answer": 1,
    "explanation": "Theo dõi cặp (`x`, `c`) qua từng lượt của vòng `while` $x < 20$: Ban đầu `x = 3`, `c = 0`. Lần 1 ($3 < 20$): `x = 6`, `c = 1`. Lần 2 ($6 < 20$): `x = 12`, `c = 2`. Lần 3 ($12 < 20$): `x = 24`, `c = 3`. Kiểm tra $24 < 20$ sai nên vòng lặp dừng và in ra 24 3. Kết quả 12 2 sai vì dừng quá sớm khi `x` vẫn còn nhỏ hơn 20. Kết quả 48 4 sai vì thực hiện thừa một lượt sau khi `x` đã đạt 24. Kết quả 24 4 sai vì đếm nhầm cả trạng thái ban đầu vào biến `c`.",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while"
  },
  {
    "id": "t3-055",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python dùng vòng lặp `while` sau. Giá trị in ra màn hình là bao nhiêu?",
    "code": "n = 5\ns = 10\nwhile n > 10:\n    s += n\n    n -= 1\nprint(s)",
    "svg": "",
    "options": [
      "15",
      "0",
      "10",
      "5"
    ],
    "answer": 2,
    "explanation": "Trước khi vào vòng lặp `while`, điều kiện $n > 10$ được kiểm tra với `n = 5`. Vì $5 > 10$ là `False` ngay từ đầu, thân vòng lặp không chạy lần nào (0 lần lặp). Do đó biến `s` giữ nguyên giá trị khởi tạo là 10. Kết quả 15 sai vì nhầm vòng lặp `while` luôn chạy ít nhất một lần (10 + 5 = 15). Kết quả 0 sai vì nhầm `s` bị xóa về 0 khi không lặp. Kết quả 5 sai vì in nhầm giá trị của biến `n`.",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while"
  },
  {
    "id": "t3-056",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Để tính và in ra tích `P = 1 * 2 * 3 * 4 * 5` (= 120), đoạn chương trình Python nào sau đây viết đúng?",
    "code": "",
    "svg": "",
    "options": [
      "p = 0\nfor i in range(1, 6):\n    p *= i\nprint(p)",
      "p = 1\nfor i in range(1, 5):\n    p *= i\nprint(p)",
      "p = 1\nfor i in range(1, 6):\n    p += i\nprint(p)",
      "p = 1\nfor i in range(1, 6):\n    p *= i\nprint(p)"
    ],
    "answer": 3,
    "explanation": "Tính tích phải khởi tạo phần tử đơn vị `p = 1`, cho `i` duyệt `range(1, 6)` (tức 1, 2, 3, 4, 5) và nhân dồn `p *= i` để thu được 120. Đoạn khởi tạo `p = 0` sai vì 0 nhân với mọi số đều bằng 0 (kết quả luôn là 0). Đoạn dùng `range(1, 5)` sai vì dừng trước 5 nên thiếu thừa số 5 (ra 24). Đoạn viết `p += i` sai vì thực hiện phép cộng thay vì phép nhân (ra 16).",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-057",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sau. Kết quả in ra màn hình là bao nhiêu?",
    "code": "c = 0\nfor i in range(1, 16):\n    if i % 3 == 0 or i % 5 == 0:\n        c += 1\nprint(c)",
    "svg": "",
    "options": [
      "7",
      "8",
      "1",
      "6"
    ],
    "answer": 0,
    "explanation": "Vòng lặp duyệt các số từ 1 đến 15 và đếm số chia hết cho 3 hoặc chia hết cho 5. Các số thỏa mãn là: 3, 5, 6, 9, 10, 12, 15 — gồm đúng 7 số (chú ý số 15 thỏa cả hai vế nhưng chỉ tăng `c` một lần trong lệnh `if` duy nhất). Kết quả 8 sai vì cộng máy móc 5 bội của 3 với 3 bội của 5 (5 + 3 = 8) mà quên rằng số 15 bị đếm trùng. Kết quả 1 sai vì nhầm toán tử or thành and (chỉ có số 15). Kết quả 6 sai vì bỏ sót số 15 (nhầm `range(1, 16)` chỉ đến 14).",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-058",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python dùng vòng `while` kết hợp lệnh `break` sau. Giá trị in ra màn hình là bao nhiêu?",
    "code": "i = 1\ns = 0\nwhile i <= 10:\n    if i % 4 == 0:\n        break\n    s += i\n    i += 1\nprint(s)",
    "svg": "",
    "options": [
      "10",
      "6",
      "43",
      "55"
    ],
    "answer": 1,
    "explanation": "Duyệt từ `i = 1`: `i = 1` (1 % $4 \\ne  0$): `s = 1`, `i = 2`; `i = 2`% $4 \\ne  0$): `s = 3`, `i = 3`; `i = 3` (3 % $4 \\ne  0$): `s = 6`, `i = 4`. Đến `i = 4`: 4 % 4 == 0 đúng nên gặp lệnh `break` và thoát vòng lặp ngay lập tức. Kết quả in ra là 6. Kết quả 10 sai vì cộng nhầm thêm cả `i = 4` trước khi dừng. Kết quả 43 sai vì nhầm `break` thành bỏ qua các bội của 4 rồi cộng tiếp (55 - 4 - 8 = 43). Kết quả 55 sai vì cộng toàn bộ từ 1 đến 10 mà bỏ qua lệnh `break`.",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while"
  },
  {
    "id": "t3-059",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python dùng lệnh `continue` sau. Kết quả in ra màn hình là bao nhiêu?",
    "code": "s = 0\nfor i in range(1, 8):\n    if i % 2 == 1:\n        continue\n    s += i * 2\nprint(s)",
    "svg": "",
    "options": [
      "12",
      "32",
      "24",
      "0"
    ],
    "answer": 2,
    "explanation": "Với `i` chạy từ 1 đến 7, các số lẻ (1, 3, 5, 7) có `i % 2 == 1` nên gặp lệnh `continue` và bỏ qua lệnh `s += i * 2`. Chỉ các số chẵn (2, 4, 6) được tính: `s = 2*2 + 4*2 + 6*2` = 4 + 8 + 12 = 24. Kết quả 12 sai vì quên nhân 2 (chỉ cộng 2 + 4 + 6 = 12). Kết quả 32 sai vì cộng nhầm các số lẻ nhân đôi (2*(1 + 3 + 5 + 7) = 32). Kết quả 0 sai vì nhầm `continue` thành `break` nên thoát ngay ở `i = 1`.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20 & Bài 21: Vòng lặp trong Python"
  },
  {
    "id": "t3-060",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python tách chữ số sau. Giá trị in ra màn hình là bao nhiêu?",
    "code": "n = 5209\nc = 0\nwhile n > 0:\n    if n % 10 > 3:\n        c += 1\n    n //= 10\nprint(c)",
    "svg": "",
    "options": [
      "4",
      "3",
      "14",
      "2"
    ],
    "answer": 3,
    "explanation": "Vòng lặp lần lượt tách các chữ số của 5209 từ phải sang trái bằng `n` % 10 rồi bỏ đi bằng `n //= 10`: chữ số 9 (> 3 -> `c = 1`), chữ số 0 (không > 3), chữ số 2 (không > 3), chữ số 5 (> 3 -> `c = 2`). Kết thúc vòng lặp, `c = 2` (có 2 chữ số lớn hơn 3 là 5 và 9). Kết quả 4 sai vì đếm tất cả 4 chữ số của 5209. Kết quả 3 sai vì đếm nhầm thêm một chữ số không lớn hơn 3. Kết quả 14 sai vì tính tổng hai chữ số thỏa mãn (5 + 9 = 14) thay vì đếm số lượng.",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while"
  },
  {
    "id": "t3-061",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python tính tổng đan dấu sau. Kết quả in ra màn hình là gì?",
    "code": "s = 0\nfor i in range(1, 7):\n    if i % 2 == 1:\n        s += i\n    else:\n        s -= i\nprint(s)",
    "svg": "",
    "options": [
      "-3",
      "3",
      "21",
      "-6"
    ],
    "answer": 0,
    "explanation": "Với `i` chạy từ 1 đến 6, số lẻ được cộng vào `s` còn số chẵn bị trừ khỏi `s`: `s` = +1 - 2 + 3 - 4 + 5 - 6 = (1 - 2) + (3 - 4) + (5 - 6) = -1 - 1 - 1 = -3. Kết quả 3 sai vì đảo ngược dấu cộng trừ giữa số chẵn và số lẻ (-1 + 2 - 3 + 4 - 5 + 6 = 3). Kết quả 21 sai vì cộng tất cả các số mà không thực hiện phép trừ. Kết quả -6 sai vì cộng sai hoặc tính nhầm.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-062",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python dùng phép trừ lặp lại sau. Kết quả in ra màn hình là cặp giá trị nào?",
    "code": "n = 45\nc = 0\nwhile n >= 7:\n    n -= 7\n    c += 1\nprint(c, n)",
    "svg": "",
    "options": [
      "7 3",
      "6 3",
      "6 4",
      "5 10"
    ],
    "answer": 1,
    "explanation": "Mỗi lần lặp trừ 7 khỏi `n` và tăng `c` thêm 1 chừng nào $n \\ge  7$: 45 -> 38 (`c=1`) -> 31 (`c=2`) -> 24 (`c=3`) -> 17 (`c=4`) -> 10 (`c=5`) -> 3 (`c=6`). Khi `n` = $3 < 7$, vòng lặp kết thúc và in ra `c = 6` (thương nguyên 45 // 7) và `n = 3` (số dư 45 % 7). Kết quả 7 3 sai vì đếm dư một lần lặp. Kết quả 6 4 sai vì trừ nhầm 45 - 42 thành 4. Kết quả 5 10 sai vì dừng sớm khi `n = 10` vẫn lớn hơn hoặc bằng 7.",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while"
  },
  {
    "id": "t3-063",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Trong 4 đoạn chương trình Python dưới đây, đoạn nào bị lỗi lặp vô hạn do đặt lệnh cập nhật biến lặp không đúng vị trí?",
    "code": "",
    "svg": "",
    "options": [
      "i = 0\nwhile i < 5:\n    i += 1\n    if i == 3:\n        continue",
      "i = 1\nwhile i <= 5:\n    if i == 3:\n        break\n    i += 1",
      "i = 1\nwhile i <= 5:\n    if i == 3:\n        continue\n    i += 1",
      "i = 6\nwhile i <= 5:\n    i += 1"
    ],
    "answer": 2,
    "explanation": "Ở đoạn đặt `i += 1` phía sau khối `if` `i == 3`: `continue`, khi `i` đạt tới 3 thì lệnh `continue` lập tức quay lại kiểm tra `while` $i \\le  5$ và bỏ qua lệnh `i += 1`, khiến `i` mãi mãi bằng 3 (lặp vô hạn). Đoạn tăng `i += 1` trước lệnh `if` `i == 3`: `continue` vẫn tăng `i` lên 4, 5 bình thường rồi kết thúc. Đoạn dùng `break` thoát ngay khỏi vòng lặp khi `i == 3` nên dừng sau 3 lượt. Đoạn khởi tạo `i = 6` với điều kiện $i \\le  5$ sai ngay từ đầu nên không lặp lần nào và kết thúc ngay.",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while"
  },
  {
    "id": "t3-064",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho số nguyên dương `n`. Đoạn chương trình Python nào sau đây tính và in đúng tổng tất cả các ước nguyên dương của `n`?",
    "code": "",
    "svg": "",
    "options": [
      "s = 0\nfor i in range(1, n):\n    if n % i == 0:\n        s += i\nprint(s)",
      "s = 0\nfor i in range(1, n + 1):\n    if n % i == 0:\n        s += 1\nprint(s)",
      "s = 0\nfor i in range(1, n + 1):\n    if i % n == 0:\n        s += i\nprint(s)",
      "s = 0\nfor i in range(1, n + 1):\n    if n % i == 0:\n        s += i\nprint(s)"
    ],
    "answer": 3,
    "explanation": "Để tính tổng mọi ước nguyên dương của `n`, dùng `range(1, n + 1)` để duyệt đủ từ 1 đến `n`, nếu `n` % `i == 0` thì cộng giá trị ước `i` vào `s` (`s += i`). Đoạn dùng `range(1, n)` sai vì bỏ sót ước lớn nhất là chính `n` (ví dụ `n = 6` chỉ ra 6 thay vì 12). Đoạn viết `s += 1` sai vì đếm số lượng ước thay vì tính tổng các ước. Đoạn đảo ngược thành `i` % `n == 0` sai vì với $1 \\le  i \\le  n$ chỉ có đúng `i = n` chia hết cho `n`.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-065",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho số nguyên dương `n` ($n \\ge  1$). Không đổi `n` sang xâu ký tự, đoạn chương trình Python nào sau đây đếm và in đúng số chữ số của `n`?",
    "code": "",
    "svg": "",
    "options": [
      "c = 0\nwhile n > 0:\n    c += 1\n    n //= 10\nprint(c)",
      "c = 0\nwhile n > 0:\n    c += n % 10\n    n //= 10\nprint(c)",
      "c = 0\nwhile n > 10:\n    c += 1\n    n //= 10\nprint(c)",
      "c = 1\nwhile n > 0:\n    c += 1\n    n //= 10\nprint(c)"
    ],
    "answer": 0,
    "explanation": "Với `c = 0` và $n \\ge  1$, mỗi lần chia nguyên `n //= 10` sẽ cắt bỏ đúng một chữ số và tăng `c` thêm 1; vòng lặp chạy đúng bằng số chữ số của `n` cho đến khi `n == 0`. Đoạn viết `c += n % 10` sai vì tính tổng các chữ số chứ không phải đếm số chữ số. Đoạn viết điều kiện `while` $n > 10$ sai vì bỏ sót chữ số cuối cùng (ví dụ `n = 5` và `n = 10` đều cho ra 0). Đoạn khởi tạo `c = 1` sai vì luôn đếm dư 1 chữ số (ví dụ `n = 25` cho ra 3).",
    "source": "SGK Tin học 10 (KNTT) - Bài 21: Câu lệnh lặp while"
  },
  {
    "id": "t3-066",
    "sub": "lap",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho số nguyên không âm `n` ($n \\ge  0$). Đoạn chương trình Python nào sau đây tính và in đúng lũy thừa $2^{n}$ bằng vòng lặp (không dùng phép toán **)?",
    "code": "",
    "svg": "",
    "options": [
      "p = 0\nfor i in range(n):\n    p *= 2\nprint(p)",
      "p = 1\nfor i in range(n):\n    p *= 2\nprint(p)",
      "p = 2\nfor i in range(n):\n    p *= 2\nprint(p)",
      "p = 1\nfor i in range(n):\n    p += 2\nprint(p)"
    ],
    "answer": 1,
    "explanation": "Khởi tạo `p = 1` rồi lặp đúng `n` lần với `range(n)` để nhân `p` với 2 cho kết quả $2^{n}$ (kể cả khi `n = 0`, vòng lặp chạy 0 lần và in đúng $2^{0}$ = 1). Đoạn khởi tạo `p = 0` sai vì 0 * 2 luôn bằng 0. Đoạn khởi tạo `p = 2` sai vì sau `n` lần nhân cho ra $2^{n + 1}$ (ví dụ `n = 3` ra 16 thay vì 8). Đoạn viết `p += 2` sai vì tính 1 + 2 * `n` thay vì lũy thừa $2^{n}$.",
    "source": "SGK Tin học 10 (KNTT) - Bài 20: Câu lệnh lặp for"
  },
  {
    "id": "t3-067",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Kết quả chương trình sau là gì?",
    "code": "s = 0\nfor i in range(1, 6):\n    s += i\nprint(s)",
    "svg": "",
    "options": [
      "15",
      "14",
      "16",
      "5"
    ],
    "answer": 0,
    "explanation": "Vòng lặp cộng các số từ 1 đến 5; tổng là 15.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-068",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Kết quả chương trình sau là gì?",
    "code": "s = 0\nfor i in range(1, 3):\n    s += i\nprint(s)",
    "svg": "",
    "options": [
      "3",
      "2",
      "4",
      "1"
    ],
    "answer": 0,
    "explanation": "Vòng lặp cộng các số từ 1 đến 2; tổng là 3.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-069",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Kết quả chương trình sau là gì?",
    "code": "s = 0\nfor i in range(1, 4):\n    s += i\nprint(s)",
    "svg": "",
    "options": [
      "6",
      "5",
      "7",
      "3"
    ],
    "answer": 0,
    "explanation": "Vòng lặp cộng các số từ 1 đến 3; tổng là 6.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-070",
    "sub": "lap",
    "difficulty": 1,
    "lang": "python",
    "question": "Kết quả chương trình sau là gì?",
    "code": "s = 0\nfor i in range(1, 5):\n    s += i\nprint(s)",
    "svg": "",
    "options": [
      "10",
      "9",
      "11",
      "4"
    ],
    "answer": 0,
    "explanation": "Vòng lặp cộng các số từ 1 đến 4; tổng là 10.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-071",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 1,
    "lang": "python",
    "question": "Kết quả in ra màn hình khi thực thi đoạn chương trình Python sau là bao nhiêu?",
    "code": "def tinh(a, b):\n    return a * 2 + b\n\nkq = tinh(3, 5) + tinh(1, 2)\nprint(kq)",
    "svg": "",
    "options": [
      "17",
      "11",
      "15",
      "18"
    ],
    "answer": 2,
    "explanation": "Lần gọi thứ nhất: `tinh(3, 5)` trả về 3 * 2 + 5 = 11. Lần gọi thứ hai: `tinh(1, 2)` trả về 1 * 2 + 2 = 4. Tổng `kq = 11 + 4` = 15. Kết quả 17 sai vì hoán đổi nhầm vị trí tham số thành `a` + `b` * 2 (3 + 10 + 1 + 4 = 18 hoặc tính nhầm 13 + 4 = 17). Kết quả 11 sai vì chỉ tính kết quả của lần gọi đầu tiên `tinh(3, 5)`. Kết quả 18 sai vì tính nhầm (3 + 5)*2 + 2 hoặc hoán đổi `a` và `b` thành (3 + 10) + (1 + 4) = 18.",
    "source": "SGK Tin học 10 (KNTT) - Bài 26: Hàm trong Python"
  },
  {
    "id": "t3-072",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sử dụng các hàm có sẵn (built-in) sau. Kết quả in ra màn hình là bao nhiêu?",
    "code": "a = [-4, 7, -9, 2]\nprint(max(a) + abs(min(a)) - len(a))",
    "svg": "",
    "options": [
      "2",
      "16",
      "10",
      "12"
    ],
    "answer": 3,
    "explanation": "Với danh sách `a` = [-4, 7, -9, 2]: `max(a)` = 7; `min(a)` = -9 nên `abs`(`min(a)`) = `abs(-9)` = 9; `len(a)` = 4 (số phần tử). Thay vào biểu thức: 7 + 9 - 4 = 12. Kết quả 2 sai vì bỏ qua hàm `abs()` nên tính 7 + (-9) - 4 = -6 hoặc tính nhầm 7 - 9 + 4 = 2. Kết quả 16 sai vì quên trừ `len(a)` (7 + 9 = 16). Kết quả 10 sai vì nhầm `len(a)` hoặc tính nhầm `abs`(`min(a)`).",
    "source": "SGK Tin học 10 (KNTT) - Bài 26: Hàm trong Python"
  },
  {
    "id": "t3-073",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sử dụng thư viện math sau. Giá trị in ra màn hình là bao nhiêu?",
    "code": "import math\nx = math.ceil(4.2)\ny = math.floor(4.9)\nz = int(math.sqrt(25))\nprint(x + y + z)",
    "svg": "",
    "options": [
      "14",
      "13",
      "15",
      "9"
    ],
    "answer": 0,
    "explanation": "Trong thư viện math của Python: math.`ceil(4.2)` làm tròn lên thành số nguyên nhỏ nhấ$t \\ge  4$.2 là 5; math.`floor(4.9)` làm tròn xuống thành số nguyên lớn nhấ$t \\le  4$.9 là 4; math.`sqrt(25)` là 5.0, ép sang `int` được 5. Tổng `x` + `y` + `z = 5 + 4 + 5` = 14. Kết quả 13 sai vì nhầm `ceil(4.2)` làm tròn gần nhất thành 4 (4 + 4 + 5 = 13). Kết quả 15 sai vì nhầm `floor(4.9)` làm tròn gần nhất thành 5 (5 + 5 + 5 = 15). Kết quả 9 sai vì quên cộng thêm `z = 5`.",
    "source": "SGK Tin học 10 (KNTT) - Bài 26: Hàm trong Python / Thư viện math"
  },
  {
    "id": "t3-074",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python khai báo hàm có tham số mặc định sau. Kết quả in ra màn hình là gì?",
    "code": "def tinh(a, b=3):\n    return a * b + 1\n\nprint(tinh(4), tinh(4, 2))",
    "svg": "",
    "options": [
      "13 13",
      "13 9",
      "9 13",
      "12 8"
    ],
    "answer": 1,
    "explanation": "Hàm `tinh(a, ``b`=3`)` có tham số mặc định `b = 3`. Khi gọi `tinh(4)`, không truyền đối số thứ hai nên `b` nhận giá trị mặc định 3 -> 4 * 3 + 1 = 13. Khi gọi `tinh(4, 2)`, đối số truyền vào `b = 2` ghi đè giá trị mặc định -> 4 * 2 + 1 = 9. Do đó màn hình in ra 13 9. Kết quả 13 13 sai vì hiểu nhầm giá trị mặc định `b = 3` không thể bị ghi đè. Kết quả 9 13 sai vì đảo ngược thứ tự hai lời gọi. Kết quả 12 8 sai vì quên cộng 1 trong công thức `a` * `b`` + 1.",
    "source": "SGK Tin học 10 (KNTT) - Bài 27: Tham số của hàm"
  },
  {
    "id": "t3-075",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python gọi các hàm trong thư viện math sau. Kết quả in ra màn hình là gì?",
    "code": "import math\na = math.gcd(24, 36)\nb = math.factorial(4)\nc = int(math.fabs(-6.0))\nprint(a + b - c)",
    "svg": "",
    "options": [
      "42",
      "24",
      "30",
      "18"
    ],
    "answer": 2,
    "explanation": "Tính lần lượt từng hàm thư viện math: math.`gcd(24, 36)` = 12 (ước chung lớn nhất của 24 và 36); math.`factorial(4)` = 4! = 1 * 2 * 3 * 4 = 24; math.`fabs(-6.0)` = 6.0 nên `c = int`(6.0) = 6. Vậy `a` + `b` - `c = 12 + 24 - 6` = 30. Kết quả 42 sai vì trừ nhầm thành 12 + 24 - (-6) = 42 do quên tác dụng trị tuyệt đối của fabs. Kết quả 24 sai vì nhầm `gcd(24, 36)` = 6 (6 + 24 - 6 = 24). Kết quả 18 sai vì nhầm `factorial(4)` = 12 hoặc trừ sai.",
    "source": "SGK Tin học 10 (KNTT) - Bài 26: Hàm trong Python / Thư viện math"
  },
  {
    "id": "t3-076",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 2,
    "lang": "python",
    "question": "Xét phạm vi biến cục bộ và biến toàn cục trong đoạn chương trình Python sau. Kết quả in ra màn hình là gì?",
    "code": "x = 5\ndef doi():\n    x = 12\n    print(x, end=\" \")\n\ndoi()\nprint(x)",
    "svg": "",
    "options": [
      "12 12",
      "5 5",
      "5 12",
      "12 5"
    ],
    "answer": 3,
    "explanation": "Phép gán `x = 12` bên trong hàm `doi()` (không có khai báo global `x`) tạo ra một biến cục bộ `x` mới chỉ tồn tại trong thân hàm, không làm thay đổi biến toàn cục `x = 5` bên ngoài. Khi gọi `doi()`, lệnh `print(x, `end=\" \"`)` in biến cục bộ 12; sau khi thoát hàm, lệnh `print(x)` in biến toàn cục 5. Kết quả là 12 5. Kết quả 12 12 sai vì nhầm phép gán bên trong hàm làm thay đổi luôn biến toàn cục. Kết quả 5 5 sai vì cho rằng biến toàn cục che khuất biến cục bộ bên trong hàm. Kết quả 5 12 sai vì đảo ngược thứ tự in ra của hai lệnh `print`.",
    "source": "SGK Tin học 10 (KNTT) - Bài 28: Phạm vi của biến"
  },
  {
    "id": "t3-077",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python có lời gọi hàm lồng nhau sau. Giá trị in ra màn hình là bao nhiêu?",
    "code": "def buoc(x):\n    if x % 2 == 0:\n        return x // 2\n    return x * 3 + 1\n\nprint(buoc(buoc(5)))",
    "svg": "",
    "options": [
      "8",
      "16",
      "4",
      "25"
    ],
    "answer": 0,
    "explanation": "Khi gọi lồng nhau buoc(`buoc(5)`), hàm bên trong được tính trước: `buoc(5)`: vì 5 % $2 \\ne  0$ (lẻ), bỏ qua nhánh `if` và thực hiện `return` 5 * 3 + 1 = 16. Tiếp theo tính hàm bên ngoài `buoc(16)`: vì 16 % 2 == 0 (chẵn), thực hiện ngay `return` 16 // 2 = 8 (lệnh `return` thứ hai không chạy). Kết quả là 8. Kết quả 16 sai vì mới tính một lần gọi `buoc(5)`. Kết quả 4 sai vì thực hiện thừa thêm một lần `buoc(8)` = 4. Kết quả 25 sai vì tưởng lệnh `return` 16 // 2 không kết thúc hàm nên chạy tiếp 8 * 3 + 1 = 25.",
    "source": "SGK Tin học 10 (KNTT) - Bài 26: Hàm trong Python"
  },
  {
    "id": "t3-078",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 2,
    "lang": "python",
    "question": "Cần viết hàm Python `chu_vi(d, r)` nhận chiều dài `d` và chiều rộng `r` của hình chữ nhật, TRẢ VỀ chu vi để gán được vào biến như `kq = chu_vi`(5, 3) + 10. Định nghĩa hàm nào sau đây viết đúng?",
    "code": "",
    "svg": "",
    "options": [
      "def chu_vi(d, r):\n    print(2 * (d + r))",
      "def chu_vi(d, r):\n    return 2 * (d + r)",
      "def chu_vi(d, r):\n    return d * r",
      "def chu_vi(d, r):\n    return 2 * d + r"
    ],
    "answer": 1,
    "explanation": "Để lời gọi `chu_vi(5, 3)` trả về giá trị số có thể dùng trong biểu thức cộng với 10, hàm bắt buộc dùng lệnh `return` với đúng công thức chu vi hình chữ nhật 2 * (`d` + `r`). Đoạn dùng `print`(2 * (`d` + `r`)) sai vì hàm không có `return` nên trả về `None`, khi cộng với 10 sẽ báo lỗi TypeError. Đoạn viết `return` `d` * `r` sai vì đó là công thức diện tích chứ không phải chu vi. Đoạn viết `return` 2 * `d` + `r` sai vì thiếu ngoặc nên chỉ nhân đôi `d` mà không nhân đôi `r`.",
    "source": "SGK Tin học 10 (KNTT) - Bài 26 & 27: Hàm và tham số trong Python"
  },
  {
    "id": "t3-079",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 1,
    "lang": "python",
    "question": "Chương trình dùng hàm có sẵn nào để tính căn bậc hai và in kết quả gì?",
    "code": "import math\nprint(math.sqrt(81))",
    "svg": "",
    "options": [
      "math.sqrt, in ra 9.0",
      "math.`pow`, in ra 9",
      "random.sqrt, in ra 9.0",
      "Không cần nhập thư viện"
    ],
    "answer": 0,
    "explanation": "Thư viện math cung cấp hàm sqrt; căn bậc hai của 81 là 9.0.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-080",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 1,
    "lang": "python",
    "question": "Chương trình dùng hàm có sẵn nào để tính căn bậc hai và in kết quả gì?",
    "code": "import math\nprint(math.sqrt(81))",
    "svg": "",
    "options": [
      "math.sqrt, in ra 9.0",
      "math.`pow`, in ra 9",
      "random.sqrt, in ra 9.0",
      "Không cần nhập thư viện"
    ],
    "answer": 0,
    "explanation": "Thư viện math cung cấp hàm sqrt; căn bậc hai của 81 là 9.0.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-081",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 1,
    "lang": "python",
    "question": "Chú ý thứ tự đối số truyền vào lời gọi hàm trong đoạn chương trình Python sau. Kết quả in ra màn hình là bao nhiêu?",
    "code": "def tinh(a, b):\n    return a + 2 * b\n\nx = 4\ny = 3\nprint(tinh(y, x))",
    "svg": "",
    "options": [
      "11",
      "10",
      "14",
      "7"
    ],
    "answer": 0,
    "explanation": "Khi gọi `tinh(y, x)`, đối số thứ nhất `y = 3` được truyền cho tham số `a`, đối số thứ hai `x = 4` được truyền cho tham số `b`. Hàm trả về `a` + 2 * `b = 3 + 2 * 4` = 3 + 8 = 11. Kết quả 10 sai vì nhầm thứ tự truyền vào là `tinh(x, y)` (4 + 2 * 3 = 10). Kết quả 14 sai vì tính nhầm (3 + 4) * 2 = 14 do sai thứ tự ưu tiên phép nhân. Kết quả 7 sai vì quên nhân 2 với `b`.",
    "source": "SGK Tin học 10 (KNTT) - Bài 27: Tham số của hàm"
  },
  {
    "id": "t3-082",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sử dụng các hàm có sẵn `sum()`, `len()`, `max()`, `min()` trên danh sách sau. Kết quả in ra màn hình là gì?",
    "code": "ds = [4, 9, 2, 5]\nprint(sum(ds) // len(ds), max(ds) - min(ds))",
    "svg": "",
    "options": [
      "5 11",
      "5 7",
      "20 7",
      "4 7"
    ],
    "answer": 1,
    "explanation": "Với danh sách ds = [4, 9, 2, 5]: `sum(ds)` = 4 + 9 + 2 + 5 = 20 và `len(ds)` = 4, nên `sum(ds)` // `len(ds)` = 20 // 4 = 5. Giá trị lớn nhất `max(ds)` = 9 và nhỏ nhất `min(ds)` = 2, nên hiệu `max(ds)` - `min(ds)` = 9 - 2 = 7. Kết quả in ra là 5 7. Kết quả 5 11 sai vì cộng nhầm max + min (9 + 2 = 11) thay vì trừ. Kết quả 20 7 sai vì quên chia `sum(ds)` cho `len(ds)`. Kết quả 4 7 sai vì in `len(ds)` thay vì giá trị trung bình nguyên.",
    "source": "SGK Tin học 10 (KNTT) - Bài 26: Hàm trong Python"
  },
  {
    "id": "t3-083",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 1,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sử dụng các hàm chuẩn `abs()`, `pow()`, `round()` sau. Giá trị in ra màn hình là bao nhiêu?",
    "code": "k = abs(-7) + pow(2, 3) + round(3.6)\nprint(k)",
    "svg": "",
    "options": [
      "18",
      "5",
      "19",
      "17"
    ],
    "answer": 2,
    "explanation": "Tính từng hàm có sẵn trong Python: `abs(-7)` = 7 (giá trị tuyệt đối); `pow(2, 3)` = $2^{3}$ = 8; `round(3.6)` = 4 (làm tròn số thực đến số nguyên gần nhất). Tổng `k = 7 + 8 + 4` = 19. Kết quả 18 sai vì nhầm `round(3.6)` cắt phần thập phân thành 3 (7 + 8 + 3 = 18). Kết quả 5 sai vì quên lấy trị tuyệt đối của -7 (-7 + 8 + 4 = 5). Kết quả 17 sai vì nhầm `pow(2, 3)` thành 2 * 3 = 6 (7 + 6 + 4 = 17).",
    "source": "SGK Tin học 10 (KNTT) - Bài 26: Hàm trong Python"
  },
  {
    "id": "t3-084",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 2,
    "lang": "python",
    "question": "Khi truyền một biến kiểu số nguyên vào hàm trong Python, kết quả in ra màn hình của đoạn chương trình sau là gì?",
    "code": "def nhan_ba(x):\n    x = x * 3\n    print(x, end=\" \")\n\na = 5\nnhan_ba(a)\nprint(a)",
    "svg": "",
    "options": [
      "15 15",
      "5 5",
      "5 15",
      "15 5"
    ],
    "answer": 3,
    "explanation": "Trong Python, kiểu số nguyên (`int`) là bất biến; lệnh `x = x * 3` bên trong hàm `nhan_ba(x)` chỉ gán giá trị mới 15 cho biến cục bộ `x`, hoàn toàn không làm thay đổi biến `a` bên ngoài. Khi gọi `nhan_ba(a)`, lệnh `print(x, `end=\" \"`)` in ra 15; sau đó lệnh `print(a)` bên ngoài vẫn in giá trị cũ là 5. Kết quả là 15 5. Kết quả 15 15 sai vì nhầm phép gán trên tham số `x` bên trong hàm làm thay đổi luôn biến `a` bên ngoài. Kết quả 5 5 sai vì cho rằng lệnh `x = x * 3` không có tác dụng kể cả trong hàm. Kết quả 5 15 sai vì đảo ngược thứ tự in.",
    "source": "SGK Tin học 10 (KNTT) - Bài 27 & 28: Tham số và phạm vi biến"
  },
  {
    "id": "t3-085",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python có hàm trả về đồng thời hai giá trị sau. Kết quả in ra màn hình là bao nhiêu?",
    "code": "def chia(a, b):\n    return a // b, a % b\n\nq, r = chia(17, 5)\nprint(q * 10 + r)",
    "svg": "",
    "options": [
      "32",
      "23",
      "5",
      "35"
    ],
    "answer": 0,
    "explanation": "Hàm `chia(17, 5)` trả về cặp hai giá trị: thương nguyên 17 // 5 = 3 và số dư 17 % 5 = 2. Phép gán `q`, `r = chia`(17, 5) gán `q = 3` và `r = 2`. Biểu thức `q` * 10 + `r = 3 * 10 + 2` = 32. Kết quả 23 sai vì đảo ngược thứ tự hai giá trị trả về (nhầm `q = 2`, `r = 3`). Kết quả 5 sai vì cộng `q` + `r` (3 + 2 = 5) mà quên nhân `q` với 10. Kết quả 35 sai vì nhầm số dư bằng số chia 5.",
    "source": "SGK Tin học 10 (KNTT) - Bài 26: Hàm trong Python"
  },
  {
    "id": "t3-086",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python sử dụng thư viện math trên số âm và lũy thừa sau. Kết quả in ra màn hình là gì?",
    "code": "import math\na = math.ceil(-2.3)\nb = math.floor(-2.3)\nc = int(math.pow(2, 4))\nprint(a, b, c)",
    "svg": "",
    "options": [
      "-3 -2 16",
      "-2 -3 16",
      "-2 -2 16",
      "-2 -3 8"
    ],
    "answer": 1,
    "explanation": "Trên trục số thực, -3 < -2.3 < -2: math.`ceil(-2.3)` làm tròn lên (về phía dương vô cực) cho số nguyên nhỏ nhất >= -2.3 là -2; math.`floor(-2.3)` làm tròn xuống (về phía âm vô cực) cho số nguyên lớn nhất <= -2.3 là -3; math.`pow(2, 4)` = 16.0, ép kiểu `int` được 16. Kết quả in ra là -2 -3 16. Kết quả -3 -2 16 sai vì nhầm chiều lên/xuống trên số âm (-3 nhỏ hơn -2). Kết quả -2 -2 16 sai vì nhầm math.`floor(-2.3)` là cắt phần thập phân về 0 thành -2. Kết quả -2 -3 8 sai vì nhầm math.`pow(2, 4)` thành phép nhân 2 * 4 = 8.",
    "source": "SGK Tin học 10 (KNTT) - Bài 26: Hàm trong Python / Thư viện math"
  },
  {
    "id": "t3-087",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 2,
    "lang": "python",
    "question": "Cho đoạn chương trình Python kết hợp tham số mặc định và truyền đối số theo tên sau. Kết quả in ra màn hình là bao nhiêu?",
    "code": "def tinh(a, b=2, c=3):\n    return a + b * c\n\nprint(tinh(5, c=4))",
    "svg": "",
    "options": [
      "11",
      "28",
      "13",
      "23"
    ],
    "answer": 2,
    "explanation": "Khi gọi `tinh(5, ``c`=4`)`: tham số vị trí đầu tiên `a` nhận 5; tham số `c` được truyền rõ theo tên `c = 4`; còn tham số `b` không truyền nên giữ giá trị mặc định `b = 2`. Thay vào công thức: `a` + `b` * `c = 5 + 2 * 4` = 5 + 8 = 13. Kết quả 11 sai vì bỏ qua `c = 4` và dùng cả hai giá trị mặc định (5 + 2 * 3 = 11). Kết quả 28 sai vì tính nhầm (5 + 2) * 4 = 28 do sai thứ tự ưu tiên phép nhân. Kết quả 23 sai vì nhầm 4 truyền cho `b`` rồi nhân với 3 (5 + 4 * 3 = 17) hoặc tính sai.",
    "source": "SGK Tin học 10 (KNTT) - Bài 27: Tham số của hàm"
  },
  {
    "id": "t3-088",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 2,
    "lang": "python",
    "question": "Cần viết hàm Python `la_chan(n)` nhận một số nguyên `n` và TRẢ VỀ `True` nếu `n` là số chẵn, trả về `False` nếu `n` là số lẻ (để dùng trong câu lệnh điều kiện `if` `la_chan(x)`:). Định nghĩa hàm nào viết đúng?",
    "code": "",
    "svg": "",
    "options": [
      "def la_chan(n):\n    print(n % 2 == 0)",
      "def la_chan(n):\n    return n % 2 == 1",
      "def la_chan(n):\n    return n // 2 == 0",
      "def la_chan(n):\n    return n % 2 == 0"
    ],
    "answer": 3,
    "explanation": "Biểu thức so sánh `n % 2 == 0` trực tiếp cho giá trị logic `True` khi `n` chẵn và `False` khi `n` lẻ, nên dùng lệnh `return` `n % 2 == 0` là chính xác và ngắn gọn nhất. Đoạn dùng `print(``n` % 2 == 0`)` sai vì hàm không có `return` nên luôn trả về `None` (coi như `False` trong lệnh `if`). Đoạn viết `return` `n % 2 == 1` sai vì trả về `True` cho số lẻ và `False` cho số chẵn (ngược yêu cầu). Đoạn viết `return` `n` // 2 == 0 sai vì chỉ đúng với `n = 0` và `n = 1`, còn với số chẵn như `n = 4` thì 4 // 2 = $2 \\ne  0$ nên trả về `False``.",
    "source": "SGK Tin học 10 (KNTT) - Bài 26: Hàm trong Python"
  },
  {
    "id": "t3-089",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 1,
    "lang": "python",
    "question": "Chương trình dùng hàm có sẵn nào để tính căn bậc hai và in kết quả gì?",
    "code": "import math\nprint(math.sqrt(81))",
    "svg": "",
    "options": [
      "math.sqrt, in ra 9.0",
      "math.`pow`, in ra 9",
      "random.sqrt, in ra 9.0",
      "Không cần nhập thư viện"
    ],
    "answer": 0,
    "explanation": "Thư viện math cung cấp hàm sqrt; căn bậc hai của 81 là 9.0.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t3-090",
    "sub": "chuong-trinh-con-thu-vien",
    "difficulty": 1,
    "lang": "python",
    "question": "Chương trình dùng hàm có sẵn nào để tính căn bậc hai và in kết quả gì?",
    "code": "import math\nprint(math.sqrt(81))",
    "svg": "",
    "options": [
      "math.sqrt, in ra 9.0",
      "math.`pow`, in ra 9",
      "random.sqrt, in ra 9.0",
      "Không cần nhập thư viện"
    ],
    "answer": 0,
    "explanation": "Thư viện math cung cấp hàm sqrt; căn bậc hai của 81 là 9.0.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  }
];
