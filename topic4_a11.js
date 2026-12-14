window.TOPIC4 = [
  {
    "id": "t4-001",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Quan sát cổng logic trong hình vẽ dưới đây. Đầu ra F nhận giá trị bằng 1 khi và chỉ khi hai đầu vào `A` và B thỏa mãn điều kiện nào?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 290 110\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"290\" height=\"110\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,42 107,42\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,68 107,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"183,55 240,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 107,29 L 157,29 A 26,26 0 0,1 157,81 L 107,81 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"47\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"73\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"253\" y=\"60\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text></svg>",
    "options": [
      "Chỉ cần ít nhất một trong hai đầu vào `A` hoặc B nhận giá trị 1.",
      "Hai đầu vào `A` và B có giá trị khác nhau (một bit 0 và một bit 1).",
      "Cả hai đầu vào `A` và B đều phải đồng thời nhận giá trị bằng 1.",
      "Cả hai đầu vào `A` và B đều phải đồng thời nhận giá trị bằng 0."
    ],
    "answer": 2,
    "explanation": "Hình vẽ biểu diễn cổng `AND` (phép nhân logic). Theo bảng chân trị của cổng `AND`, đầu ra `F = 1` chỉ khi cả hai đầu vào cùng bằng 1 (`A = 1` và `B = 1`). Điều kiện ít nhất một đầu vào bằng 1 thuộc về cổng `OR`. Điều kiện hai đầu vào khác nhau thuộc về cổng `XOR`. Điều kiện cả hai đầu vào cùng bằng 0 tạo ra `F = 1` thuộc về cổng NOR (`OR` đảo), không phải cổng `AND`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-002",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Với cổng logic trong hình vẽ dưới đây, khi lần lượt đưa 4 cặp đầu vào (`A`, B) là (0, 0), (0, 1), (1, 0), (1, 1) thì dãy giá trị đầu ra F tương ứng là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 290 110\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"290\" height=\"110\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,42 107,42\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,68 107,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"183,55 240,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 107,29 L 157,29 A 26,26 0 0,1 157,81 L 107,81 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"47\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"73\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"253\" y=\"60\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text></svg>",
    "options": [
      "0, 1, 1, 1",
      "0, 0, 0, 1",
      "0, 1, 1, 0",
      "1, 0, 0, 0"
    ],
    "answer": 1,
    "explanation": "Cổng trong hình là cổng `AND`: 0 `AND` 0 = 0, 0 `AND` 1 = 0, 1 `AND` 0 = 0 và 1 `AND` 1 = 1, nên dãy đầu ra tương ứng là 0, 0, 0, 1. Dãy 0, 1, 1, 1 là bảng chân trị của cổng `OR`. Dãy 0, 1, 1, 0 là bảng chân trị của cổng `XOR`. Dãy 1, 0, 0, 0 là kết quả của phép đảo cổng `OR` (NOR).",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-003",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Quan sát sơ đồ cổng logic trong hình vẽ dưới đây. Đầu ra F nhận giá trị bằng 0 trong trường hợp duy nhất nào của cặp đầu vào (`A`, B)?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 290 110\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"290\" height=\"110\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,42 112,42\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,68 112,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"184,55 240,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 106,29 Q 120,55 106,81 L 134,81 Q 164,81 184,55 Q 164,29 134,29 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"47\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"73\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"253\" y=\"60\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text></svg>",
    "options": [
      "Khi cả hai đầu vào `A` và B đều đồng thời nhận giá trị bằng 0.",
      "Khi cả hai đầu vào `A` và B đều đồng thời nhận giá trị bằng 1.",
      "Khi đầu vào `A` bằng 1 còn đầu vào B nhận giá trị bằng 0.",
      "Khi hai đầu vào `A` và B có giá trị giống nhau, cùng 0 hoặc cùng 1."
    ],
    "answer": 0,
    "explanation": "Cổng trong hình là cổng `OR` (phép cộng logic). Đầu ra F của cổng `OR` chỉ bằng 0 khi đồng thời `A = 0` và `B = 0`; chỉ cần một trong hai đầu vào bằng 1 thì F đã bằng 1. Với `A = 1`, `B = 1` thì 1 `OR` 1 = 1. Với `A = 1`, `B = 0` thì 1 `OR` 0 = 1. Việc hai đầu vào giống nhau cho ra 0 là đặc trưng của cổng `XOR`, không phải cổng `OR`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-004",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Với cổng logic được vẽ trong hình dưới đây, khi lần lượt cấp 4 cặp đầu vào (`A`, B) là (0, 0), (0, 1), (1, 0), (1, 1) thì dãy đầu ra F thu được là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 290 110\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"290\" height=\"110\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,42 112,42\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,68 112,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"184,55 240,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 106,29 Q 120,55 106,81 L 134,81 Q 164,81 184,55 Q 164,29 134,29 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"47\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"73\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"253\" y=\"60\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text></svg>",
    "options": [
      "0, 0, 0, 1",
      "0, 1, 1, 0",
      "1, 1, 1, 0",
      "0, 1, 1, 1"
    ],
    "answer": 3,
    "explanation": "Cổng trong hình là cổng `OR`: 0 `OR` 0 = 0, 0 `OR` 1 = 1, 1 `OR` 0 = 1 và 1 `OR` 1 = 1, tạo thành dãy 0, 1, 1, 1. Dãy 0, 0, 0, 1 thuộc về cổng `AND`. Dãy 0, 1, 1, 0 thuộc về cổng `XOR` (vì 1 `XOR` 1 = 0). Dãy 1, 1, 1, 0 là kết quả đảo của cổng `AND` (NAND).",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-005",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Quan sát cổng logic một đầu vào trong hình vẽ dưới đây. Khi lần lượt đưa `A = 0` rồi `A = 1` vào cổng thì giá trị đầu ra F tương ứng là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 280 100\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"280\" height=\"100\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,50 106,50\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"172,50 235,50\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 106,27 L 160,50 L 106,73 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"166\" cy=\"50\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><text x=\"32\" y=\"55\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"248\" y=\"55\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text></svg>",
    "options": [
      "Đầu ra F giữ nguyên giá trị bằng 0 rồi bằng 1 theo đúng đầu vào `A`.",
      "Đầu ra F đảo ngược trạng thái thành bằng 1 rồi bằng 0 so với đầu vào `A`.",
      "Đầu ra F luôn cố định ở giá trị bằng 0 bất kể đầu vào `A` là 0 hay 1.",
      "Đầu ra F luôn cố định ở giá trị bằng 1 bất kể đầu vào `A` là 0 hay 1."
    ],
    "answer": 1,
    "explanation": "Hình vẽ biểu diễn cổng `NOT` (cổng phủ định/đảo bit) có một đầu vào `A` và vòng tròn đảo ở đầu ra. Cổng `NOT` đổi 0 thành 1 và đổi 1 thành 0, nên khi `A` lần lượt bằng 0 rồi 1 thì F lần lượt bằng 1 rồi 0. Các mô tả giữ nguyên giá trị đầu vào hay luôn cố định bằng 0 hoặc luôn bằng 1 đều sai với nguyên lý hoạt động của cổng `NOT`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-006",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Trong sơ đồ cổng logic ở hình dưới đây, nếu cấp tín hiệu đầu vào `A = 1` thì nhận định nào mô tả đúng giá trị và ý nghĩa phép toán ở đầu ra F?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 280 100\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"280\" height=\"100\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,50 106,50\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"172,50 235,50\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 106,27 L 160,50 L 106,73 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"166\" cy=\"50\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><text x=\"32\" y=\"55\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"248\" y=\"55\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text></svg>",
    "options": [
      "Đầu ra `F = 0` vì cổng thực hiện phép phủ định logic làm đảo bit đầu vào.",
      "Đầu ra `F = 1` vì cổng chỉ khuếch đại tín hiệu mà không làm đổi bit đầu vào.",
      "Đầu ra `F = 0` vì cổng chỉ cho phép tín hiệu bằng 0 đi qua ở mọi thời điểm.",
      "Đầu ra `F = 1` vì mọi tín hiệu khác 0 khi đi qua cổng đều được giữ nguyên."
    ],
    "answer": 0,
    "explanation": "Cổng trong hình là cổng `NOT` thực hiện phép phủ định logic: khi `A = 1` thì `F = NOT` 1 = 0. Nhận định cho rằng `F = 1` do khuếch đại hay giữ nguyên tín hiệu khác 0 là sai vì cổng có vòng tròn đảo bit ở đầu ra. Nhận định cho rằng cổng chỉ cho tín hiệu 0 đi qua ở mọi thời điểm cũng sai vì khi `A = 0` thì đầu ra lại bằng 1.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-007",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Quan sát cổng logic trong hình vẽ dưới đây. Đầu ra F nhận giá trị bằng 1 khi và chỉ khi hai đầu vào `A` và B ở trạng thái nào?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 290 110\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"290\" height=\"110\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,42 108,42\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,68 108,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"188,55 240,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 102,29 Q 116,55 102,81\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 110,29 Q 124,55 110,81 L 138,81 Q 168,81 188,55 Q 168,29 138,29 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"47\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"73\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"253\" y=\"60\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text></svg>",
    "options": [
      "Khi cả hai đầu vào `A` và B đều đồng thời nhận giá trị nhị phân bằng 1.",
      "Khi có ít nhất một trong hai đầu vào `A` hoặc B nhận giá trị nhị phân 1.",
      "Khi hai đầu vào `A` và B có giá trị giống nhau, cùng bằng 0 hoặc cùng 1.",
      "Khi hai đầu vào `A` và B có giá trị khác nhau, một đầu 0 và một đầu 1."
    ],
    "answer": 3,
    "explanation": "Hình vẽ biểu diễn cổng `XOR` (hoặc loại trừ) nhận biết bởi hai cung cong ở phía đầu vào. Theo bảng chân trị, `F = A` `XOR` `B = 1` khi và chỉ khi `A` khác B, tức (0, 1) hoặc (1, 0); còn khi `A = B` thì `F = 0`. Điều kiện cả hai cùng bằng 1 là của cổng `AND`. Điều kiện ít nhất một đầu bằng 1 là của cổng `OR`. Điều kiện hai đầu giống nhau cho ra 1 là của cổng XNOR (`XOR` đảo).",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-008",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Với cổng logic trong hình vẽ dưới đây, khi lần lượt đưa 4 cặp đầu vào (`A`, B) là (0, 0), (0, 1), (1, 0), (1, 1) thì dãy giá trị đầu ra F tương ứng là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 290 110\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"290\" height=\"110\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,42 108,42\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,68 108,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"188,55 240,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 102,29 Q 116,55 102,81\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 110,29 Q 124,55 110,81 L 138,81 Q 168,81 188,55 Q 168,29 138,29 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"47\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"73\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"253\" y=\"60\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text></svg>",
    "options": [
      "0, 1, 1, 1",
      "1, 0, 0, 1",
      "0, 1, 1, 0",
      "0, 0, 0, 1"
    ],
    "answer": 2,
    "explanation": "Cổng trong hình là cổng `XOR`: 0 `XOR` 0 = 0, 0 `XOR` 1 = 1, 1 `XOR` 0 = 1 và 1 `XOR` 1 = 0, nên dãy đầu ra là 0, 1, 1, 0. Dãy 0, 1, 1, 1 là bảng chân trị của cổng `OR` (vì 1 `OR` 1 = 1). Dãy 1, 0, 0, 1 là kết quả đảo của cổng `XOR` (XNOR). Dãy 0, 0, 0, 1 thuộc về cổng `AND`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-009",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 1`, `B = 1`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 420 116\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"420\" height=\"116\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,45 107,45\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,71 107,71\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"183,58 261,58\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"327,58 375,58\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 107,32 L 157,32 A 26,26 0 0,1 157,84 L 107,84 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 261,35 L 315,58 L 261,81 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"321\" cy=\"58\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><text x=\"32\" y=\"50\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"76\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"388\" y=\"63\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"222\" y=\"48\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 0`, `F = 0`",
      "`X = 0`, `F = 1`",
      "`X = 1`, `F = 0`",
      "`X = 1`, `F = 1`"
    ],
    "answer": 2,
    "explanation": "Bước 1: Cổng `AND` nhận `A = 1` và `B = 1` nên `X = 1` `AND` 1 = 1. Bước 2: Cổng `NOT` đảo giá trị X nên `F = NOT` 1 = 0. Vậy `X = 1`, `F = 0`. Phương án cho `X = 1`, `F = 1` sai vì quên đảo bit qua cổng `NOT`. Phương án cho `X = 0`, `F = 1` sai vì tính nhầm 1 `AND` 1 thành 0 rồi đảo thành 1. Phương án cho `X = 0`, `F = 0` sai ở cả phép `AND` đầu vào lẫn phép đảo `NOT`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-010",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 0`, `B = 0`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 420 116\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"420\" height=\"116\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,45 112,45\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,71 112,71\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"184,58 261,58\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"327,58 375,58\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 106,32 Q 120,58 106,84 L 134,84 Q 164,84 184,58 Q 164,32 134,32 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 261,35 L 315,58 L 261,81 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"321\" cy=\"58\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><text x=\"32\" y=\"50\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"76\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"388\" y=\"63\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"222\" y=\"48\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 0`, `F = 0`",
      "`X = 0`, `F = 1`",
      "`X = 1`, `F = 0`",
      "`X = 1`, `F = 1`"
    ],
    "answer": 1,
    "explanation": "Bước 1: Cổng `OR` nhận `A = 0` và `B = 0` nên `X = 0` `OR` 0 = 0. Bước 2: Cổng `NOT` đảo X nên `F = NOT` 0 = 1. Vậy `X = 0`, `F = 1`. Kết quả `X = 0`, `F = 0` sai vì không thực hiện phép đảo ở cổng `NOT`. Kết quả `X = 1`, `F = 0` sai vì nhầm 0 `OR` 0 thành 1. Kết quả `X = 1`, `F = 1` sai cả ở bước tính cổng `OR` và bước đảo qua cổng `NOT`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-011",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 1`, `B = 1`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 420 116\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"420\" height=\"116\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,45 108,45\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,71 108,71\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"188,58 261,58\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"327,58 375,58\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 102,32 Q 116,58 102,84\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 110,32 Q 124,58 110,84 L 138,84 Q 168,84 188,58 Q 168,32 138,32 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 261,35 L 315,58 L 261,81 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"321\" cy=\"58\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><text x=\"32\" y=\"50\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"76\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"388\" y=\"63\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"224\" y=\"48\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 0`, `F = 1`",
      "`X = 0`, `F = 0`",
      "`X = 1`, `F = 0`",
      "`X = 1`, `F = 1`"
    ],
    "answer": 0,
    "explanation": "Bước 1: Cổng `XOR` nhận `A = 1` và `B = 1` (hai bit giống nhau) nên `X = 1` `XOR` 1 = 0. Bước 2: Cổng `NOT` đảo X nên `F = NOT` 0 = 1. Vậy `X = 0`, `F = 1`. Kết quả `X = 1`, `F = 0` sai do nhầm cổng `XOR` thành cổng `OR` hoặc `AND` nên tính `X = 1`. Kết quả `X = 0`, `F = 0` sai do quên qua cổng `NOT` ở tầng sau. Kết quả `X = 1`, `F = 1` sai cả ở phép `XOR` (1 `XOR` 1 phải bằng 0) lẫn phép `NOT`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-012",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 0`, `B = 1`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 430 134\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"430\" height=\"134\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,44 106,44\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"172,44 220,44 220,55 262,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,96 220,96 220,81 262,81\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"338,68 382,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 106,21 L 160,44 L 106,67 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"166\" cy=\"44\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><path d=\"M 262,42 L 312,42 A 26,26 0 0,1 312,94 L 262,94 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"49\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"101\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"394\" y=\"73\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"198\" y=\"34\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 0`, `F = 0`",
      "`X = 0`, `F = 1`",
      "`X = 1`, `F = 0`",
      "`X = 1`, `F = 1`"
    ],
    "answer": 3,
    "explanation": "Bước 1: Đầu vào `A = 0` đi qua cổng `NOT` cho `X = NOT` 0 = 1. Bước 2: Cổng `AND` nhận `X = 1` và `B = 1` nên `F = 1` `AND` 1 = 1. Vậy `X = 1`, `F = 1`. Kết quả `X = 0`, `F = 0` sai vì bỏ qua phép đảo bit tại cổng `NOT` đối với `A = 0`. Kết quả `X = 1`, `F = 0` sai vì tính nhầm 1 `AND` 1 bằng 0 (nhầm sang `XOR`). Kết quả `X = 0`, `F = 1` sai vì vừa tính sai `X = NOT` 0 vừa sai phép 0 `AND` 1.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-013",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 0`, `B = 1`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 430 134\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"430\" height=\"134\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,38 220,38 220,53 267,53\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,92 106,92\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"172,92 220,92 220,79 267,79\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"339,66 382,66\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 106,69 L 160,92 L 106,115 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"166\" cy=\"92\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><path d=\"M 261,40 Q 275,66 261,92 L 289,92 Q 319,92 339,66 Q 319,40 289,40 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"43\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"97\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"394\" y=\"71\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"198\" y=\"82\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 0`, `F = 0`",
      "`X = 0`, `F = 1`",
      "`X = 1`, `F = 0`",
      "`X = 1`, `F = 1`"
    ],
    "answer": 0,
    "explanation": "Bước 1: Đầu vào `B = 1` đi qua cổng `NOT` nên `X = NOT` 1 = 0. Bước 2: Cổng `OR` nhận `A = 0` và `X = 0` nên `F = 0` `OR` 0 = 0. Vậy `X = 0`, `F = 0`. Kết quả `X = 1`, `F = 1` sai vì quên đảo bit `B = 1` qua cổng `NOT`. Kết quả `X = 0`, `F = 1` sai vì đã tính đúng `X = 0` nhưng lại tính nhầm 0 `OR` 0 thành 1. Kết quả `X = 1`, `F = 0` sai ở cả bước đảo B thành X lẫn bước cộng logic 0 `OR` 1.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-014",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 1`, `B = 1`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 430 134\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"430\" height=\"134\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,44 106,44\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"172,44 220,44 220,55 263,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,96 220,96 220,81 263,81\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"343,68 382,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 106,21 L 160,44 L 106,67 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"166\" cy=\"44\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><path d=\"M 257,42 Q 271,68 257,94\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 265,42 Q 279,68 265,94 L 293,94 Q 323,94 343,68 Q 323,42 293,42 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"49\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"101\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"394\" y=\"73\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"198\" y=\"34\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 0`, `F = 0`",
      "`X = 1`, `F = 0`",
      "`X = 0`, `F = 1`",
      "`X = 1`, `F = 1`"
    ],
    "answer": 2,
    "explanation": "Bước 1: Đầu vào `A = 1` qua cổng `NOT` cho `X = NOT` 1 = 0. Bước 2: Cổng `XOR` nhận `X = 0` và `B = 1` (hai bit khác nhau) nên `F = 0` `XOR` 1 = 1. Vậy `X = 0`, `F = 1`. Kết quả `X = 0`, `F = 0` sai vì nhầm 0 `XOR` 1 thành 0 (nhầm sang cổng `AND`). Kết quả `X = 1`, `F = 0` sai vì quên đảo `A = 1` qua cổng `NOT` nên lấy 1 `XOR` 1 = 0. Kết quả `X = 1`, `F = 1` sai ở bước đảo `NOT` 1 và sai cả phép 1 `XOR` 1.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-015",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 1`, `B = 0`, `C = 1`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 440 152\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"440\" height=\"152\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,37 107,37\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,63 107,63\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"183,50 225,50 225,71 272,71\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,120 225,120 225,97 272,97\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"344,84 390,84\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 107,24 L 157,24 A 26,26 0 0,1 157,76 L 107,76 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 266,58 Q 280,84 266,110 L 294,110 Q 324,110 344,84 Q 324,58 294,58 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"42\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"68\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"32\" y=\"125\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"403\" y=\"89\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"204\" y=\"40\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 0`, `F = 0`",
      "`X = 0`, `F = 1`",
      "`X = 1`, `F = 0`",
      "`X = 1`, `F = 1`"
    ],
    "answer": 1,
    "explanation": "Bước 1: Cổng `AND` nhận `A = 1` và `B = 0` nên `X = 1` `AND` 0 = 0. Bước 2: Cổng `OR` nhận `X = 0` và `C = 1` nên `F = 0` `OR` 1 = 1. Vậy `X = 0`, `F = 1`. Kết quả `X = 0`, `F = 0` sai vì nhầm cổng `OR` ở tầng 2 thành cổng `AND` (0 `AND` 1 = 0). Kết quả `X = 1`, `F = 1` sai vì tính nhầm 1 `AND` 0 thành 1 (nhầm cổng `AND` thành `OR`). Kết quả `X = 1`, `F = 0` sai cả ở phép `AND` tầng 1 và phép `OR` tầng 2.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-016",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 0`, `B = 1`, `C = 1`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 440 152\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"440\" height=\"152\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,37 112,37\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,63 112,63\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"184,50 225,50 225,71 267,71\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,120 225,120 225,97 267,97\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"343,84 390,84\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 106,24 Q 120,50 106,76 L 134,76 Q 164,76 184,50 Q 164,24 134,24 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 267,58 L 317,58 A 26,26 0 0,1 317,110 L 267,110 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"42\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"68\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"32\" y=\"125\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"403\" y=\"89\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"204\" y=\"40\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 0`, `F = 0`",
      "`X = 0`, `F = 1`",
      "`X = 1`, `F = 0`",
      "`X = 1`, `F = 1`"
    ],
    "answer": 3,
    "explanation": "Bước 1: Cổng `OR` nhận `A = 0` và `B = 1` nên `X = 0` `OR` 1 = 1. Bước 2: Cổng `AND` nhận `X = 1` và `C = 1` nên `F = 1` `AND` 1 = 1. Vậy `X = 1`, `F = 1`. Kết quả `X = 0`, `F = 0` sai vì nhầm cổng `OR` tầng 1 thành cổng `AND` (0 `AND` 1 = 0). Kết quả `X = 1`, `F = 0` sai vì tính nhầm 1 `AND` 1 thành 0 (nhầm cổng `AND` thành `XOR`). Kết quả `X = 0`, `F = 1` sai cả ở bước 0 `OR` 1 lẫn bước 0 `AND` 1.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-017",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 1`, `B = 1`, `C = 1`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 440 152\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"440\" height=\"152\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,37 107,37\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,63 107,63\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"183,50 225,50 225,71 268,71\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,120 225,120 225,97 268,97\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"348,84 390,84\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 107,24 L 157,24 A 26,26 0 0,1 157,76 L 107,76 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 262,58 Q 276,84 262,110\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 270,58 Q 284,84 270,110 L 298,110 Q 328,110 348,84 Q 328,58 298,58 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"42\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"68\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"32\" y=\"125\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"403\" y=\"89\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"204\" y=\"40\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 0`, `F = 0`",
      "`X = 0`, `F = 1`",
      "`X = 1`, `F = 0`",
      "`X = 1`, `F = 1`"
    ],
    "answer": 2,
    "explanation": "Bước 1: Cổng `AND` nhận `A = 1` và `B = 1` nên `X = 1` `AND` 1 = 1. Bước 2: Cổng `XOR` nhận `X = 1` và `C = 1` (hai bit giống nhau) nên `F = 1` `XOR` 1 = 0. Vậy `X = 1`, `F = 0`. Kết quả `X = 1`, `F = 1` sai vì nhầm cổng `XOR` ở tầng 2 thành cổng `OR` hoặc `AND`. Kết quả `X = 0`, `F = 1` sai vì tính nhầm 1 `AND` 1 thành 0 rồi lấy 0 `XOR` 1 = 1. Kết quả `X = 0`, `F = 0` sai cả ở bước 1 `AND` 1 và bước `XOR` với `C = 1`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-018",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 0`, `B = 1`, `C = 1`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 440 152\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"440\" height=\"152\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,37 112,37\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,63 112,63\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"184,50 225,50 225,71 268,71\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,120 225,120 225,97 268,97\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"348,84 390,84\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 106,24 Q 120,50 106,76 L 134,76 Q 164,76 184,50 Q 164,24 134,24 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 262,58 Q 276,84 262,110\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 270,58 Q 284,84 270,110 L 298,110 Q 328,110 348,84 Q 328,58 298,58 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"42\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"68\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"32\" y=\"125\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"403\" y=\"89\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"204\" y=\"40\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 1`, `F = 0`",
      "`X = 0`, `F = 0`",
      "`X = 0`, `F = 1`",
      "`X = 1`, `F = 1`"
    ],
    "answer": 0,
    "explanation": "Bước 1: Cổng `OR` nhận `A = 0` và `B = 1` nên `X = 0` `OR` 1 = 1. Bước 2: Cổng `XOR` nhận `X = 1` và `C = 1` nên `F = 1` `XOR` 1 = 0. Vậy `X = 1`, `F = 0`. Kết quả `X = 1`, `F = 1` sai vì nhầm 1 `XOR` 1 thành 1 (giống cổng `OR`). Kết quả `X = 0`, `F = 1` sai vì tính nhầm 0 `OR` 1 thành 0 rồi lấy 0 `XOR` 1 = 1. Kết quả `X = 0`, `F = 0` sai ở cả bước tính cổng `OR` tầng 1 lẫn cổng `XOR` tầng 2.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-019",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 1`, `B = 1`, `C = 0`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 440 152\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"440\" height=\"152\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,37 108,37\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,63 108,63\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"188,50 225,50 225,71 272,71\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,120 225,120 225,97 272,97\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"344,84 390,84\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 102,24 Q 116,50 102,76\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 110,24 Q 124,50 110,76 L 138,76 Q 168,76 188,50 Q 168,24 138,24 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 266,58 Q 280,84 266,110 L 294,110 Q 324,110 344,84 Q 324,58 294,58 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"42\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"68\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"32\" y=\"125\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"403\" y=\"89\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"204\" y=\"40\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 0`, `F = 1`",
      "`X = 0`, `F = 0`",
      "`X = 1`, `F = 0`",
      "`X = 1`, `F = 1`"
    ],
    "answer": 1,
    "explanation": "Bước 1: Cổng `XOR` nhận `A = 1` và `B = 1` nên `X = 1` `XOR` 1 = 0. Bước 2: Cổng `OR` nhận `X = 0` và `C = 0` nên `F = 0` `OR` 0 = 0. Vậy `X = 0`, `F = 0`. Kết quả `X = 1`, `F = 1` sai vì nhầm cổng `XOR` ở tầng 1 thành cổng `OR` hoặc `AND` nên tính `X = 1`. Kết quả `X = 0`, `F = 1` sai vì tính nhầm 0 `OR` 0 thành 1. Kết quả `X = 1`, `F = 0` sai ở bước 1 `XOR` 1 và cả bước 1 `OR` 0.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-020",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 0`, `B = 1`, `C = 1`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 440 152\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"440\" height=\"152\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,34 225,34 225,55 272,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,89 107,89\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,115 107,115\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"183,102 225,102 225,81 272,81\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"344,68 390,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 107,76 L 157,76 A 26,26 0 0,1 157,128 L 107,128 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 266,42 Q 280,68 266,94 L 294,94 Q 324,94 344,68 Q 324,42 294,42 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"39\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"94\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"32\" y=\"120\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"403\" y=\"73\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"204\" y=\"92\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 0`, `F = 0`",
      "`X = 0`, `F = 1`",
      "`X = 1`, `F = 0`",
      "`X = 1`, `F = 1`"
    ],
    "answer": 3,
    "explanation": "Bước 1: Cổng `AND` ở tầng 1 nhận `B = 1` và `C = 1` nên `X = 1` `AND` 1 = 1. Bước 2: Cổng `OR` ở tầng 2 nhận `A = 0` và `X = 1` nên `F = 0` `OR` 1 = 1. Vậy `X = 1`, `F = 1`. Kết quả `X = 1`, `F = 0` sai vì nhầm cổng `OR` tầng 2 thành cổng `AND` (0 `AND` 1 = 0). Kết quả `X = 0`, `F = 0` sai vì tính nhầm 1 `AND` 1 thành 0 rồi 0 `OR` 0 = 0. Kết quả `X = 0`, `F = 1` sai vì đã tính sai `X = 1` `AND` 1 và sai cả phép 0 `OR` 0.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-021",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 1`, `B = 0`, `C = 1`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 440 152\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"440\" height=\"152\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,34 225,34 225,55 267,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,89 108,89\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,115 108,115\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"188,102 225,102 225,81 267,81\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"343,68 390,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 102,76 Q 116,102 102,128\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 110,76 Q 124,102 110,128 L 138,128 Q 168,128 188,102 Q 168,76 138,76 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 267,42 L 317,42 A 26,26 0 0,1 317,94 L 267,94 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"39\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"94\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"32\" y=\"120\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"403\" y=\"73\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"204\" y=\"92\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 1`, `F = 1`",
      "`X = 0`, `F = 0`",
      "`X = 0`, `F = 1`",
      "`X = 1`, `F = 0`"
    ],
    "answer": 0,
    "explanation": "Bước 1: Cổng `XOR` nhận `B = 0` và `C = 1` (khác nhau) nên `X = 0` `XOR` 1 = 1. Bước 2: Cổng `AND` nhận `A = 1` và `X = 1` nên `F = 1` `AND` 1 = 1. Vậy `X = 1`, `F = 1`. Kết quả `X = 0`, `F = 0` sai vì nhầm cổng `XOR` tầng 1 thành cổng `AND` (0 `AND` 1 = 0). Kết quả `X = 1`, `F = 0` sai vì nhầm cổng `AND` tầng 2 thành cổng `XOR` (1 `XOR` 1 = 0). Kết quả `X = 0`, `F = 1` sai cả ở bước 0 `XOR` 1 và bước 1 `AND` 0.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-022",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch logic như hình vẽ dưới đây. Khi các đầu vào có giá trị `A = 1`, `B = 0`, `C = 0`, giá trị của đầu ra trung gian X và đầu ra cuối F lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 440 152\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"440\" height=\"152\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,34 225,34 225,55 268,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,89 112,89\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,115 112,115\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"184,102 225,102 225,81 268,81\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"348,68 390,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 106,76 Q 120,102 106,128 L 134,128 Q 164,128 184,102 Q 164,76 134,76 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 262,42 Q 276,68 262,94\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 270,42 Q 284,68 270,94 L 298,94 Q 328,94 348,68 Q 328,42 298,42 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"39\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"94\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"32\" y=\"120\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"403\" y=\"73\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"204\" y=\"92\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text></svg>",
    "options": [
      "`X = 0`, `F = 0`",
      "`X = 1`, `F = 0`",
      "`X = 0`, `F = 1`",
      "`X = 1`, `F = 1`"
    ],
    "answer": 2,
    "explanation": "Bước 1: Cổng `OR` nhận `B = 0` và `C = 0` nên `X = 0` `OR` 0 = 0. Bước 2: Cổng `XOR` nhận `A = 1` và `X = 0` (hai bit khác nhau) nên `F = 1` `XOR` 0 = 1. Vậy `X = 0`, `F = 1`. Kết quả `X = 0`, `F = 0` sai vì nhầm cổng `XOR` ở tầng 2 thành cổng `AND` (1 `AND` 0 = 0). Kết quả `X = 1`, `F = 0` sai vì tính nhầm 0 `OR` 0 thành 1 rồi lấy 1 `XOR` 1 = 0. Kết quả `X = 1`, `F = 1` sai cả ở phép 0 `OR` 0 lẫn phép 1 `XOR` 1.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-023",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch tổ hợp 3 cổng như hình vẽ dưới đây. Khi cấp các đầu vào `A = 0`, `B = 1`, `C = 1` thì bộ giá trị (X, Y, F) tương ứng là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 450 168\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"450\" height=\"168\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,35 107,35\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,61 107,61\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,124 111,124\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"183,48 232,48 232,73 282,73\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"177,124 232,124 232,99 282,99\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"354,86 400,86\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 107,22 L 157,22 A 26,26 0 0,1 157,74 L 107,74 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 111,101 L 165,124 L 111,147 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"171\" cy=\"124\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><path d=\"M 276,60 Q 290,86 276,112 L 304,112 Q 334,112 354,86 Q 334,60 304,60 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"40\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"66\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"32\" y=\"129\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"412\" y=\"91\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"208\" y=\"38\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text><text x=\"208\" y=\"114\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">Y</text></svg>",
    "options": [
      "`X = 0`, `Y = 1`, `F = 1`",
      "`X = 0`, `Y = 0`, `F = 0`",
      "`X = 1`, `Y = 0`, `F = 1`",
      "`X = 1`, `Y = 1`, `F = 1`"
    ],
    "answer": 1,
    "explanation": "Bước 1: Cổng `AND` nhận `A = 0`, `B = 1` cho `X = 0` `AND` 1 = 0. Bước 2: Cổng `NOT` đảo `C = 1` cho `Y = NOT` 1 = 0. Bước 3: Cổng `OR` nhận `X = 0`, `Y = 0` cho `F = 0` `OR` 0 = 0. Vậy `X = 0`, `Y = 0`, `F = 0`. Kết quả `X = 0`, `Y = 1`, `F = 1` sai vì quên đảo `C = 1` qua cổng `NOT`. Kết quả `X = 1`, `Y = 0`, `F = 1` sai vì nhầm cổng `AND` thành cổng `OR`. Kết quả `X = 1`, `Y = 1`, `F = 1` sai ở cả hai cổng tầng 1.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-024",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Cổng `AND` nhận hai đầu vào `A=0`, `B=0`. Đầu ra là gì?",
    "code": "",
    "svg": "",
    "options": [
      "0",
      "1",
      "`A`",
      "B"
    ],
    "answer": 0,
    "explanation": "Theo bảng chân trị cổng `AND`, đầu ra là 0.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t4-025",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho sơ đồ mạch logic như hình vẽ dưới đây. Khi cấp các đầu vào `A = 1`, `B = 1`, `C = 0` thì giá trị của các tín hiệu (X, Y, F) lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 450 168\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"450\" height=\"168\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,35 107,35\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,61 107,61\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,124 111,124\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"183,48 232,48 232,73 278,73\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"177,124 232,124 232,99 278,99\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"358,86 400,86\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 107,22 L 157,22 A 26,26 0 0,1 157,74 L 107,74 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 111,101 L 165,124 L 111,147 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"171\" cy=\"124\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><path d=\"M 272,60 Q 286,86 272,112\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 280,60 Q 294,86 280,112 L 308,112 Q 338,112 358,86 Q 338,60 308,60 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"40\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"66\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"32\" y=\"129\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"412\" y=\"91\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"208\" y=\"38\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text><text x=\"208\" y=\"114\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">Y</text></svg>",
    "options": [
      "`X = 1`, `Y = 1`, `F = 0`",
      "`X = 1`, `Y = 1`, `F = 1`",
      "`X = 1`, `Y = 0`, `F = 1`",
      "`X = 0`, `Y = 1`, `F = 1`"
    ],
    "answer": 0,
    "explanation": "Bước 1: `X = A` `AND` `B = 1` `AND` 1 = 1. Bước 2: `Y = NOT` `C = NOT` 0 = 1. Bước 3: `F = X` `XOR` `Y = 1` `XOR` 1 = 0 (vì hai đầu vào của cổng `XOR` giống nhau). Vậy `X = 1`, `Y = 1`, `F = 0`. Kết quả `X = 1`, `Y = 1`, `F = 1` sai vì nhầm 1 `XOR` 1 thành 1. Kết quả `X = 1`, `Y = 0`, `F = 1` sai vì quên đảo `C = 0` qua cổng `NOT`. Kết quả `X = 0`, `Y = 1`, `F = 1` sai vì tính nhầm 1 `AND` 1 thành 0.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-026",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Cổng `XOR` nhận hai đầu vào `A=0`, `B=1`. Đầu ra là gì?",
    "code": "",
    "svg": "",
    "options": [
      "0",
      "1",
      "`A`",
      "B"
    ],
    "answer": 1,
    "explanation": "Theo bảng chân trị cổng `XOR`, đầu ra là 1.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t4-027",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Cổng `NOT` nhận đầu vào 1. Đầu ra là gì?",
    "code": "",
    "svg": "",
    "options": [
      "0",
      "1",
      "`A`",
      "B"
    ],
    "answer": 0,
    "explanation": "Cổng `NOT` đảo bit đầu vào.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t4-028",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch logic tổ hợp 3 cổng như hình vẽ dưới đây. Với `A = 1`, `B = 0`, `C = 1`, bộ giá trị (X, Y, F) lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 450 168\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"450\" height=\"168\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,44 111,44\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,107 108,107\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,133 108,133\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"177,44 232,44 232,69 278,69\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"188,120 232,120 232,95 278,95\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"358,82 400,82\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 111,21 L 165,44 L 111,67 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"171\" cy=\"44\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><path d=\"M 102,94 Q 116,120 102,146\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 110,94 Q 124,120 110,146 L 138,146 Q 168,146 188,120 Q 168,94 138,94 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 272,56 Q 286,82 272,108\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 280,56 Q 294,82 280,108 L 308,108 Q 338,108 358,82 Q 338,56 308,56 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"49\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"112\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"32\" y=\"138\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"412\" y=\"87\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"208\" y=\"34\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text><text x=\"208\" y=\"110\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">Y</text></svg>",
    "options": [
      "`X = 1`, `Y = 1`, `F = 0`",
      "`X = 0`, `Y = 0`, `F = 0`",
      "`X = 0`, `Y = 1`, `F = 0`",
      "`X = 0`, `Y = 1`, `F = 1`"
    ],
    "answer": 3,
    "explanation": "Bước 1: `X = NOT` `A = NOT` 1 = 0. Bước 2: `Y = B` `XOR` `C = 0` `XOR` 1 = 1. Bước 3: `F = X` `XOR` `Y = 0` `XOR` 1 = 1. Vậy `X = 0`, `Y = 1`, `F = 1`. Kết quả `X = 1`, `Y = 1`, `F = 0` sai vì quên đảo `A = 1` qua cổng `NOT`. Kết quả `X = 0`, `Y = 0`, `F = 0` sai vì nhầm 0 `XOR` 1 thành 0 ở cổng tầng 1. Kết quả `X = 0`, `Y = 1`, `F = 0` sai vì tính nhầm 0 `XOR` 1 thành 0 ở cổng đầu ra.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-029",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch tổ hợp 3 tầng như hình vẽ dưới đây. Khi cấp các đầu vào `A = 1`, `B = 0`, `C = 1` thì giá trị của (X, Y, F) lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 540 152\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"540\" height=\"152\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"42,37 102,37\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"42,63 102,63\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"174,50 215,50 215,71 252,71\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"42,120 215,120 215,97 252,97\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"328,84 396,84\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"462,84 498,84\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 96,24 Q 110,50 96,76 L 124,76 Q 154,76 174,50 Q 154,24 124,24 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 252,58 L 302,58 A 26,26 0 0,1 302,110 L 252,110 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 396,61 L 450,84 L 396,107 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"456\" cy=\"84\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><text x=\"30\" y=\"42\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"30\" y=\"68\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"30\" y=\"125\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"510\" y=\"89\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text><text x=\"196\" y=\"40\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">X</text><text x=\"362\" y=\"74\" text-anchor=\"middle\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"13\" font-weight=\"700\" fill=\"#1d4ed8\">Y</text></svg>",
    "options": [
      "`X = 1`, `Y = 1`, `F = 1`",
      "`X = 0`, `Y = 0`, `F = 1`",
      "`X = 1`, `Y = 1`, `F = 0`",
      "`X = 1`, `Y = 0`, `F = 1`"
    ],
    "answer": 2,
    "explanation": "Bước 1: Cổng `OR` nhận `A = 1`, `B = 0` cho `X = 1` `OR` 0 = 1. Bước 2: Cổng `AND` nhận `X = 1`, `C = 1` cho `Y = 1` `AND` 1 = 1. Bước 3: Cổng `NOT` đảo `Y = 1` cho `F = NOT` 1 = 0. Vậy `X = 1`, `Y = 1`, `F = 0`. Kết quả `X = 1`, `Y = 1`, `F = 1` sai vì quên bước đảo bit tại cổng `NOT` cuối cùng. Kết quả `X = 0`, `Y = 0`, `F = 1` sai vì nhầm cổng `OR` tầng 1 thành `AND`. Kết quả `X = 1`, `Y = 0`, `F = 1` sai vì tính nhầm 1 `AND` 1 thành 0 ở tầng 2.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-030",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Cổng `XOR` nhận hai đầu vào `A=0`, `B=1`. Đầu ra là gì?",
    "code": "",
    "svg": "",
    "options": [
      "0",
      "1",
      "`A`",
      "B"
    ],
    "answer": 1,
    "explanation": "Theo bảng chân trị cổng `XOR`, đầu ra là 1.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t4-031",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Cổng `NOT` nhận đầu vào 1. Đầu ra là gì?",
    "code": "",
    "svg": "",
    "options": [
      "0",
      "1",
      "`A`",
      "B"
    ],
    "answer": 0,
    "explanation": "Cổng `NOT` đảo bit đầu vào.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t4-032",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Cổng `AND` nhận hai đầu vào `A=0`, `B=0`. Đầu ra là gì?",
    "code": "",
    "svg": "",
    "options": [
      "0",
      "1",
      "`A`",
      "B"
    ],
    "answer": 0,
    "explanation": "Theo bảng chân trị cổng `AND`, đầu ra là 0.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t4-033",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Biểu thức logic nào sau đây biểu diễn chính xác hoạt động của sơ đồ mạch logic trong hình vẽ dưới đây?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 430 134\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"430\" height=\"134\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"45,44 106,44\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"172,44 220,44 220,55 267,55\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"45,96 220,96 220,81 267,81\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"339,68 382,68\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 106,21 L 160,44 L 106,67 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"166\" cy=\"44\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><path d=\"M 261,42 Q 275,68 261,94 L 289,94 Q 319,94 339,68 Q 319,42 289,42 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"32\" y=\"49\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"32\" y=\"101\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"394\" y=\"73\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text></svg>",
    "options": [
      "F = (`NOT` `A`) `OR` B",
      "`F = NOT` (`A` `OR` B)",
      "`F = A` `OR` (`NOT` B)",
      "F = (`NOT` `A`) `AND` B"
    ],
    "answer": 0,
    "explanation": "Trên sơ đồ, đầu vào `A` đi qua cổng `NOT` trước nên tạo ra biểu thức (`NOT` `A`), sau đó kết hợp với đầu vào B qua cổng `OR` để tạo đầu ra F = (`NOT` `A`) `OR` B. Biểu thức `NOT` (`A` `OR` B) không đúng vì cổng `NOT` nằm ở nhánh `A` chứ không đặt sau cổng `OR`. Biểu thức `A` `OR` (`NOT` B) không đúng vì cổng `NOT` nối với `A` chứ không nối với B. Biểu thức (`NOT` `A`) `AND` B không đúng vì cổng tầng sau là cổng `OR` chứ không phải `AND`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-034",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Quan sát sơ đồ mạch logic 3 cổng trong hình vẽ dưới đây. Biểu thức logic nào mô tả đúng đầu ra F theo ba đầu vào `A`, B, C?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 540 152\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"540\" height=\"152\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"42,37 97,37\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"42,63 97,63\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"169,50 231,50\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"297,50 340,50 340,71 377,71\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"42,120 340,120 340,97 377,97\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"453,84 498,84\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 91,24 Q 105,50 91,76 L 119,76 Q 149,76 169,50 Q 149,24 119,24 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 231,27 L 285,50 L 231,73 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"291\" cy=\"50\" r=\"6\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><path d=\"M 377,58 L 427,58 A 26,26 0 0,1 427,110 L 377,110 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"30\" y=\"42\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"30\" y=\"68\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"30\" y=\"125\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text><text x=\"510\" y=\"89\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">F</text></svg>",
    "options": [
      "`F = NOT` ((`A` `OR` B) `AND` C)",
      "F = (`NOT` (`A` `OR` B)) `AND` C",
      "F = ((`NOT` `A`) `OR` B) `AND` C",
      "F = (`NOT` (`A` `AND` B)) `OR` C"
    ],
    "answer": 1,
    "explanation": "Tầng 1 thực hiện (`A` `OR` B), tầng 2 đưa kết quả đó qua cổng `NOT` tạo thành `NOT` (`A` `OR` B), rồi tầng 3 kết hợp với C bằng cổng `AND` nên F = (`NOT` (`A` `OR` B)) `AND` C. Biểu thức `NOT` ((`A` `OR` B) `AND` C) không đúng vì cổng `NOT` đặt trước cổng `AND` chứ không đặt sau cổng `AND`. Biểu thức ((`NOT` `A`) `OR` B) `AND` C không đúng vì cổng `NOT` đảo toàn bộ đầu ra của cổng `OR` chứ không chỉ đảo `A`. Biểu thức (`NOT` (`A` `AND` B)) `OR` C không đúng do tráo ngược vị trí cổng `OR` và `AND`.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-035",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Cổng `NOT` nhận đầu vào 1. Đầu ra là gì?",
    "code": "",
    "svg": "",
    "options": [
      "0",
      "1",
      "`A`",
      "B"
    ],
    "answer": 0,
    "explanation": "Cổng `NOT` đảo bit đầu vào.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t4-036",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Cổng `AND` nhận hai đầu vào `A=0`, `B=0`. Đầu ra là gì?",
    "code": "",
    "svg": "",
    "options": [
      "0",
      "1",
      "`A`",
      "B"
    ],
    "answer": 0,
    "explanation": "Theo bảng chân trị cổng `AND`, đầu ra là 0.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t4-037",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Hình vẽ dưới đây là sơ đồ mạch cộng bán phần (Half Adder) cộng hai bit nhị phân `A` và B tạo ra bit tổng S và bit nhớ C. Khi `A = 1` và `B = 1`, cặp giá trị đầu ra (S, C) là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 360 168\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"360\" height=\"168\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"42,35 168,35\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"85,35 85,111 167,111\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"85\" cy=\"35\" r=\"3.6\" fill=\"#0f172a\"/><polyline points=\"42,61 168,61\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"112,61 112,137 167,137\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"112\" cy=\"61\" r=\"3.6\" fill=\"#0f172a\"/><polyline points=\"248,48 310,48\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"243,124 310,124\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 162,22 Q 176,48 162,74\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 170,22 Q 184,48 170,74 L 198,74 Q 228,74 248,48 Q 228,22 198,22 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 167,98 L 217,98 A 26,26 0 0,1 217,150 L 167,150 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"30\" y=\"40\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"30\" y=\"66\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"322\" y=\"53\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><text x=\"322\" y=\"129\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg>",
    "options": [
      "`S = 1`, `C = 0`",
      "`S = 0`, `C = 1`",
      "`S = 1`, `C = 1`",
      "`S = 0`, `C = 0`"
    ],
    "answer": 1,
    "explanation": "Trong mạch cộng bán phần, `S = A` `XOR` B và `C = A` `AND` B. Khi `A = 1`, `B = 1`: `S = 1` `XOR` 1 = 0 và `C = 1` `AND` 1 = 1 (tương ứng phép cộng nhị phân 1 + 1 = 10, viết 0 nhớ 1). Kết quả `S = 1`, `C = 0` sai vì đảo vị trí bit tổng và bit nhớ. Kết quả `S = 1`, `C = 1` sai vì nhầm cổng `XOR` tính S thành cổng `OR`. Kết quả `S = 0`, `C = 0` sai vì tính nhầm 1 `AND` 1 thành 0.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-038",
    "sub": "mach-logic",
    "difficulty": 2,
    "lang": "",
    "question": "Cho mạch cộng bán phần (Half Adder) như hình vẽ dưới đây. Khi thực hiện cộng cặp bit đầu vào `A = 1` và `B = 0` thì bit tổng S và bit nhớ C có giá trị lần lượt là gì?",
    "code": "",
    "svg": "<svg viewBox=\"0 0 360 168\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sơ đồ mạch logic\"><rect x=\"0\" y=\"0\" width=\"360\" height=\"168\" fill=\"#ffffff\" rx=\"8\"/><polyline points=\"42,35 168,35\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"85,35 85,111 167,111\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"85\" cy=\"35\" r=\"3.6\" fill=\"#0f172a\"/><polyline points=\"42,61 168,61\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"112,61 112,137 167,137\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"112\" cy=\"61\" r=\"3.6\" fill=\"#0f172a\"/><polyline points=\"248,48 310,48\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polyline points=\"243,124 310,124\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 162,22 Q 176,48 162,74\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M 170,22 Q 184,48 170,74 L 198,74 Q 228,74 248,48 Q 228,22 198,22 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M 167,98 L 217,98 A 26,26 0 0,1 217,150 L 167,150 Z\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><text x=\"30\" y=\"40\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">A</text><text x=\"30\" y=\"66\" text-anchor=\"end\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">B</text><text x=\"322\" y=\"53\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">S</text><text x=\"322\" y=\"129\" text-anchor=\"start\" font-family=\"ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif\" font-size=\"15\" font-weight=\"700\" fill=\"#0f172a\">C</text></svg>",
    "options": [
      "`S = 1`, `C = 0`",
      "`S = 0`, `C = 1`",
      "`S = 1`, `C = 1`",
      "`S = 0`, `C = 0`"
    ],
    "answer": 0,
    "explanation": "Với `A = 1` và `B = 0`: cổng `XOR` tính bit tổng `S = 1` `XOR` 0 = 1; cổng `AND` tính bit nhớ `C = 1` `AND` 0 = 0 (tương ứng phép cộng nhị phân 1 + 0 = 1, không có nhớ). Kết quả `S = 0`, `C = 1` sai vì nhầm lẫn vai trò của S và C. Kết quả `S = 1`, `C = 1` sai vì nhầm cổng `AND` tính bit nhớ thành cổng `OR`. Kết quả `S = 0`, `C = 0` sai vì tính nhầm 1 `XOR` 0 thành 0.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-039",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Cổng `NOT` nhận đầu vào 1. Đầu ra là gì?",
    "code": "",
    "svg": "",
    "options": [
      "0",
      "1",
      "`A`",
      "B"
    ],
    "answer": 0,
    "explanation": "Cổng `NOT` đảo bit đầu vào.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t4-040",
    "sub": "mach-logic",
    "difficulty": 1,
    "lang": "",
    "question": "Cổng `AND` nhận hai đầu vào `A=0`, `B=0`. Đầu ra là gì?",
    "code": "",
    "svg": "",
    "options": [
      "0",
      "1",
      "`A`",
      "B"
    ],
    "answer": 0,
    "explanation": "Theo bảng chân trị cổng `AND`, đầu ra là 0.",
    "source": "Ma trận Phần I — câu hỏi ôn tập mức Hiểu"
  },
  {
    "id": "t4-041",
    "sub": "thiet-bi-so",
    "difficulty": 1,
    "lang": "",
    "question": "Thông số tần số xung nhịp của bộ xử lí trung tâm (CPU) thường đo bằng đơn vị GHz phản ánh trực tiếp đặc điểm nào?",
    "code": "",
    "svg": "",
    "options": [
      "Khả năng truyền tín hiệu âm thanh và hình ảnh đồng thời ra thiết bị trình chiếu.",
      "Tốc độ thực hiện chu kì xung đồng hồ trong mỗi giây để CPU xử lí các lệnh cơ bản.",
      "Tổng dung lượng lưu trữ lâu dài của máy tính khi không còn kết nối nguồn điện.",
      "Số lượng điểm ảnh tối đa mà màn hình máy tính có thể hiển thị trên một khung hình."
    ],
    "answer": 1,
    "explanation": "Tần số xung nhịp (đo bằng Hz, MHz, GHz) cho biết số chu kì dao động xung nhịp trong một giây, phản ánh tốc độ xử lí lệnh cơ bản của CPU (1 GHz tương ứng một tỉ chu kì mỗi giây). Tổng dung lượng lưu trữ lâu dài khi tắt nguồn là thông số của ổ cứng (HDD/SSD). Số điểm ảnh tối đa của khung hình là độ phân giải màn hình. Khả năng truyền đồng thời hình ảnh và âm thanh là đặc trưng của cổng kết nối như HDMI.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-042",
    "sub": "thiet-bi-so",
    "difficulty": 1,
    "lang": "",
    "question": "Vì sao bộ xử lí trung tâm (CPU) có nhiều nhân (lõi) thường mang lại hiệu quả rõ rệt khi người dùng chạy đồng thời nhiều phần mềm?",
    "code": "",
    "svg": "",
    "options": [
      "Vì số nhân càng nhiều thì toàn bộ dữ liệu trên ổ cứng sẽ tự động nhân đôi để dự phòng.",
      "Vì mỗi nhân thay thế hoàn toàn vai trò của bộ nhớ RAM nên máy tính không cần gắn RAM.",
      "Vì số nhân của CPU quyết định trực tiếp kích thước đường chéo tính bằng inch của màn hình.",
      "Vì mỗi nhân đều có thể đảm nhận xử lí luồng công việc song song, giảm thời gian chờ đợi."
    ],
    "answer": 3,
    "explanation": "Mỗi nhân (core) trong CPU có khả năng thực thi độc lập các luồng lệnh, nên CPU nhiều nhân xử lí song song nhiều tác vụ hoặc chương trình đa luồng hiệu quả hơn, giảm tắc nghẽn. Việc nhân đôi dữ liệu dự phòng không phải chức năng của số nhân CPU. CPU nhiều nhân vẫn bắt buộc cần RAM để lưu chương trình và dữ liệu đang chạy. Kích thước đường chéo màn hình là thông số độc lập hoàn toàn với CPU.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-043",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Khi so sánh hai bộ xử lí trung tâm (CPU) có cùng kiến trúc thiết kế, nhận định nào hiểu đúng về mối quan hệ giữa xung nhịp và số nhân?",
    "code": "",
    "svg": "",
    "options": [
      "Xung nhịp cao hỗ trợ tốt tác vụ đơn luồng, còn nhiều nhân giúp tăng sức mạnh xử lí đa nhiệm song song.",
      "Chỉ cần tần số xung nhịp thật cao thì CPU một nhân luôn chạy mọi tác vụ đa nhiệm nhanh hơn CPU nhiều nhân.",
      "Xung nhịp và số nhân hoàn toàn giống nhau về bản chất, chỉ khác tên gọi giữa máy tính bàn và máy xách tay.",
      "Chỉ cần tăng số nhân lên thật cao thì tần số xung nhịp của bộ xử lí không còn ảnh hưởng tới tốc độ."
    ],
    "answer": 0,
    "explanation": "Trong cùng kiến trúc, xung nhịp cao giúp từng nhân hoàn thành nhanh các lệnh nối tiếp (tác vụ đơn luồng), còn nhiều nhân cho phép phân chia và chạy song song nhiều luồng công việc cùng lúc (đa nhiệm, biên tập đa phương tiện). Hai thông số này bổ trợ nhau chứ không triệt tiêu nhau hay đồng nhất với nhau; một nhân xung nhịp cao vẫn khó vượt nhiều nhân ở tác vụ đa luồng nặng, và nhiều nhân vẫn cần xung nhịp hợp lí cho từng luồng.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-044",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Nếu một máy tính có CPU đạt tần số xung nhịp 3,2 GHz, con số này cho biết điều gì về hoạt động bên trong bộ xử lí?",
    "code": "",
    "svg": "",
    "options": [
      "Tốc độ truyền tệp qua cổng mạng dây của máy tính luôn cố định đúng bằng 3,2 GB mỗi giây.",
      "Bộ nhớ trong của máy tính có thể chứa tối đa 3,2 GB dữ liệu văn bản và hình ảnh cùng một lúc.",
      "Bộ tạo xung đồng hồ của CPU thực hiện khoảng 3,2 tỉ chu kì xung nhịp trong mỗi giây hoạt động.",
      "CPU chỉ có thể xử lí liên tục trong 3,2 giờ trước khi tự động ngắt nguồn để tránh quá nhiệt."
    ],
    "answer": 2,
    "explanation": "Tiền tố Giga (G) trong tần số tương ứng $10^{9}$ (một tỉ), nên 3,2 GHz nghĩa là khoảng 3,2 tỉ chu kì xung nhịp mỗi giây. Đơn vị GB dùng cho dung lượng bộ nhớ chứ không phải tần số GHz. Thời lượng hoạt động liên tục tính bằng giờ phụ thuộc pin và tản nhiệt, không liên quan GHz. Tốc độ mạng dây đo bằng Mbps hoặc Gbps, không phải GHz của CPU.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-045",
    "sub": "thiet-bi-so",
    "difficulty": 3,
    "lang": "",
    "question": "Vì sao khi đánh giá hiệu năng tổng thể của một máy tính, KHÔNG nên chỉ dựa duy nhất vào con số tần số xung nhịp (GHz) của CPU?",
    "code": "",
    "svg": "",
    "options": [
      "Vì tần số xung nhịp đo bằng GHz chỉ biểu thị dung lượng lưu trữ của bộ nhớ ngoài chứ không đo tốc độ.",
      "Vì các hệ điều hành hiện đại luôn tự động khóa mọi CPU về cùng một mức xung nhịp thấp cố định.",
      "Vì xung nhịp càng cao thì bộ xử lí càng mất khả năng thực hiện các phép toán số học nhị phân cơ bản.",
      "Vì hiệu năng thực tế còn phụ thuộc số nhân, kiến trúc CPU, dung lượng RAM và tốc độ đọc ghi ổ cứng."
    ],
    "answer": 3,
    "explanation": "Hiệu năng thực tế của hệ thống phụ thuộc tổng hòa nhiều yếu tố: kiến trúc xử lí lệnh trên mỗi chu kì, số nhân, bộ nhớ đệm, dung lượng RAM và tốc độ truy xuất ổ cứng (HDD/SSD). Ý cho rằng GHz đo dung lượng bộ nhớ ngoài sai về khái niệm đơn vị. Ý cho rằng hệ điều hành khóa mọi CPU về cùng một mức xung nhịp là sai thực tế. Ý cho rằng xung nhịp cao làm mất khả năng tính toán nhị phân cũng hoàn toàn vô căn cứ.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-046",
    "sub": "thiet-bi-so",
    "difficulty": 1,
    "lang": "",
    "question": "Đặc điểm nổi bật nào phân biệt bộ nhớ truy cập ngẫu nhiên (RAM) với ổ đĩa cứng lưu trữ dữ liệu trong máy tính?",
    "code": "",
    "svg": "",
    "options": [
      "RAM chỉ dùng để chứa phần mềm khởi động cố định của nhà sản xuất và không thể ghi dữ liệu mới.",
      "RAM có tốc độ truy xuất rất nhanh nhưng dữ liệu bên trong sẽ bị mất hết khi tắt nguồn điện.",
      "RAM có tốc độ đọc ghi chậm hơn ổ đĩa cơ học nhưng dung lượng luôn lớn hơn hàng chục lần.",
      "RAM giữ nguyên toàn bộ tệp ảnh và video lâu dài ngay cả khi máy tính đã rút dây nguồn điện."
    ],
    "answer": 1,
    "explanation": "RAM (Random Access Memory) là bộ nhớ khả biến: có tốc độ đọc/ghi rất nhanh để CPU truy cập tức thì, nhưng toàn bộ dữ liệu trong RAM sẽ bị xóa sạch khi mất điện. Khả năng giữ dữ liệu lâu dài khi tắt nguồn là đặc trưng của bộ nhớ ngoài (HDD/SSD). Bộ nhớ chỉ đọc lưu lệnh khởi động cố định là ROM, không phải RAM. RAM nhanh hơn ổ cứng rất nhiều và thường có dung lượng nhỏ hơn ổ cứng.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-047",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Khi người dùng đang soạn thảo tài liệu chưa kịp bấm lưu mà máy tính bàn đột ngột mất điện, vì sao phần nội dung vừa gõ bị mất?",
    "code": "",
    "svg": "",
    "options": [
      "Vì màn hình bị tắt đột ngột làm cho toàn bộ dữ liệu trên ổ đĩa cứng không thể đọc lại được.",
      "Vì hệ điều hành tự động xóa sạch mọi tệp đang có trong ổ cứng ngay khi nguồn điện bị ngắt.",
      "Vì nội dung chưa lưu mới chỉ nằm tạm trong bộ nhớ RAM vốn bị xóa trắng khi ngắt nguồn điện.",
      "Vì bộ xử lí trung tâm CPU tự động hủy toàn bộ chương trình soạn thảo mỗi khi mất điện lưới."
    ],
    "answer": 2,
    "explanation": "Trong quá trình soạn thảo, dữ liệu thay đổi được giữ tạm trên RAM để CPU xử lí nhanh; chỉ khi người dùng nhấn lưu thì dữ liệu mới được ghi xuống bộ nhớ ngoài (HDD/SSD). Khi mất điện, RAM mất sạch dữ liệu nên phần chưa lưu bị mất. Hệ điều hành không xóa ổ cứng khi mất điện, CPU không hủy phần mềm đã cài trên đĩa, và việc tắt màn hình không làm hỏng dữ liệu đã ghi trên ổ cứng.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-048",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Dung lượng RAM (tính bằng GB) lớn hơn mang lại lợi ích trực tiếp và rõ ràng nhất trong tình huống sử dụng nào sau đây?",
    "code": "",
    "svg": "",
    "options": [
      "Mở đồng thời nhiều thẻ trình duyệt, phần mềm văn bản và ứng dụng đồ họa mà máy vẫn phản hồi mượt.",
      "Lưu trữ lâu dài hàng nghìn bộ phim độ phân giải cao trong nhiều năm mà không cần ổ đĩa cứng.",
      "Tăng độ sắc nét và số lượng điểm ảnh vật lí hiển thị trên bề mặt tấm nền của màn hình máy tính.",
      "Tăng tầm phủ sóng không dây của bộ phát mạng khi máy tính đặt ở khoảng cách xa điểm truy cập."
    ],
    "answer": 0,
    "explanation": "RAM lưu trữ các chương trình và dữ liệu đang hoạt động; dung lượng RAM lớn cho phép nạp đồng thời nhiều ứng dụng và tệp làm việc mà không phải tráo đổi dữ liệu liên tục xuống ổ cứng chậm hơn, giúp máy mượt mà. RAM không dùng để lưu phim lâu dài vì mất dữ liệu khi tắt máy. RAM không thay đổi số điểm ảnh vật lí của màn hình hay tầm phủ sóng của mạng không dây.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-049",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Khi một máy tính có dung lượng RAM quá nhỏ so với nhu cầu mở nhiều ứng dụng nặng cùng lúc, hiện tượng nào thường xảy ra?",
    "code": "",
    "svg": "",
    "options": [
      "Ổ đĩa cứng tự động biến đổi cấu trúc phần cứng để có tốc độ truy xuất nhanh ngang bằng bộ nhớ RAM.",
      "Các cổng kết nối vật lí như USB và cổng mạng dây sẽ lập tức ngừng nhận diện mọi thiết bị ngoại vi.",
      "Máy tính phản hồi chậm rõ rệt do phải thường xuyên đẩy bớt dữ liệu tạm sang bộ nhớ ngoài chậm hơn.",
      "Tần số quét của màn hình tự động tăng gấp đôi để bù đắp cho phần dung lượng bộ nhớ bị thiếu."
    ],
    "answer": 2,
    "explanation": "Khi RAM đầy, hệ điều hành buộc phải sử dụng một phần không gian ổ cứng làm bộ nhớ ảo để tráo đổi dữ liệu tạm; vì ổ cứng chậm hơn RAM rất nhiều nên máy trở nên chậm chạp, giật lag. Thiếu RAM không làm tăng tần số quét màn hình, không thể biến phần cứng ổ cứng nhanh ngang RAM, và cũng không khiến các cổng USB hay mạng dây ngừng nhận diện thiết bị.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-050",
    "sub": "thiet-bi-so",
    "difficulty": 1,
    "lang": "",
    "question": "Điểm khác biệt cốt lõi về cấu tạo phần cứng giữa ổ đĩa thể rắn (SSD) và ổ đĩa cứng truyền thống (HDD) là gì?",
    "code": "",
    "svg": "",
    "options": [
      "HDD chỉ lắp được trên điện thoại thông minh, còn SSD chỉ lắp được trên máy tính để bàn cỡ lớn.",
      "HDD dùng các vi mạch bán dẫn tĩnh hoàn toàn, còn SSD dùng đầu đọc cơ học quét trên mặt đĩa từ quay.",
      "SSD chỉ giữ được dữ liệu khi còn cắm nguồn điện, còn HDD giữ được dữ liệu lâu dài ngay cả khi tắt máy.",
      "SSD lưu dữ liệu trên chip nhớ bán dẫn không có bộ phận chuyển động, còn HDD dùng đĩa từ quay cơ học."
    ],
    "answer": 3,
    "explanation": "Ổ SSD (Solid State Drive) sử dụng bộ nhớ flash bán dẫn không có linh kiện chuyển động cơ học, trong khi HDD (Hard Disk Drive) dùng phiến đĩa từ quay tốc độ cao kết hợp cần đầu đọc/ghi cơ học. Ý đảo ngược cấu tạo giữa HDD và SSD là sai. Cả SSD lẫn HDD đều là bộ nhớ ngoài lưu dữ liệu lâu dài không mất khi tắt nguồn. SSD có kích thước nhỏ gọn nên rất phổ biến trên máy tính xách tay lẫn máy bàn, không bị giới hạn như ý cuối.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-051",
    "sub": "thiet-bi-so",
    "difficulty": 1,
    "lang": "",
    "question": "Khi nâng cấp một máy tính đang dùng ổ cứng cơ học (HDD) sang ổ đĩa thể rắn (SSD) để cài hệ điều hành và phần mềm, sự cải thiện dễ thấy nhất là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Độ phân giải vật lí của màn hình máy tính tự động tăng lên giúp hình ảnh hiển thị sắc nét hơn.",
      "Thời gian khởi động hệ điều hành, mở phần mềm và sao chép tệp dữ liệu được rút ngắn rõ rệt.",
      "Dung lượng pin của máy tính tự động tăng gấp đôi so với thiết kế vật lí ban đầu của viên pin.",
      "Số lượng nhân xử lí vật lí bên trong bộ xử lí trung tâm CPU được mở rộng thêm nhiều nhân mới."
    ],
    "answer": 1,
    "explanation": "Nhờ truy xuất điện tử trực tiếp trên chip nhớ bán dẫn không phải chờ đĩa quay và đầu đọc di chuyển, SSD có tốc độ đọc/ghi cao hơn HDD nhiều lần, giúp khởi động hệ điều hành và mở ứng dụng nhanh hơn rõ rệt. Thay ổ cứng không thể thay đổi độ phân giải vật lí của màn hình, không tăng dung lượng vật lí của viên pin và không làm tăng số nhân vật lí của CPU.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-052",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Vì sao ổ đĩa thể rắn (SSD) thường được ưu tiên hơn ổ đĩa cứng cơ học (HDD) trên các máy tính xách tay thường xuyên phải di chuyển?",
    "code": "",
    "svg": "",
    "options": [
      "Vì SSD không có đĩa quay và đầu đọc cơ học nên chống rung sốc tốt hơn, hoạt động êm và gọn nhẹ hơn.",
      "Vì SSD có thể thay thế hoàn toàn cả bộ xử lí trung tâm CPU lẫn bộ nhớ RAM trong máy tính xách tay.",
      "Vì HDD không thể lưu trữ được các tệp văn bản, bảng tính hay bài trình chiếu trên máy tính xách tay.",
      "Vì SSD luôn tự động kết nối mạng không dây để chuyển toàn bộ dữ liệu sang máy chủ từ xa khi tắt máy."
    ],
    "answer": 0,
    "explanation": "Do không có bộ phận cơ học chuyển động, SSD ít bị hư hại khi máy tính xách tay chịu rung lắc hoặc va chạm nhẹ trong quá trình di chuyển, đồng thời êm ái và tiết kiệm không gian hơn HDD. SSD không tự kết nối mạng không dây, không thể thay thế CPU hay RAM, và HDD vẫn lưu được mọi loại tệp số thông thường chứ không bị hạn chế định dạng tệp.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-053",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Một người dùng cần máy tính vừa khởi động phần mềm nhanh chóng, vừa có không gian lớn để lưu trữ lâu dài kho tư liệu video dung lượng hàng terabyte (TB). Giải pháp phần cứng hợp lí là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Sử dụng nhiều cổng âm thanh 3,5 mm cùng lúc để nén toàn bộ video vào trong bộ nhớ chỉ đọc ROM.",
      "Dùng ổ SSD cho hệ điều hành cùng phần mềm thường dùng và bổ sung ổ HDD dung lượng lớn để lưu tư liệu.",
      "Chỉ dùng bộ nhớ RAM dung lượng lớn để lưu toàn bộ kho tư liệu video và bỏ hẳn mọi loại ổ đĩa cứng.",
      "Tăng tần số quét màn hình lên mức cao nhất để máy tính tự động mở rộng dung lượng lưu trữ video."
    ],
    "answer": 1,
    "explanation": "Kết hợp ổ SSD (tốc độ cao cho hệ điều hành và ứng dụng) với ổ HDD dung lượng lớn (lưu trữ lâu dài khối lượng lớn video) tận dụng ưu thế của cả hai loại ổ lưu trữ. Không thể lưu video lâu dài trên RAM vì RAM mất dữ liệu khi tắt nguồn. Tần số quét màn hình không tạo ra dung lượng lưu trữ. Cổng âm thanh 3,5 mm và ROM không dùng để lưu trữ kho video người dùng.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-054",
    "sub": "thiet-bi-so",
    "difficulty": 3,
    "lang": "",
    "question": "Nhận định nào so sánh đúng giữa hai thông số dung lượng bộ nhớ RAM (ví dụ 16 GB) và dung lượng ổ lưu trữ SSD (ví dụ 512 GB) trên cùng một máy tính?",
    "code": "",
    "svg": "",
    "options": [
      "Máy tính có tổng dung lượng lưu trữ tệp vĩnh viễn là 528 GB vì người dùng có thể chép phim trực tiếp vào RAM.",
      "Dung lượng SSD 512 GB luôn quyết định tốc độ tính toán của mỗi chu kì xung nhịp bên trong nhân CPU.",
      "Khi ổ SSD 512 GB còn nhiều dung lượng trống thì hệ điều hành không cần sử dụng đến 16 GB RAM nữa.",
      "RAM 16 GB quyết định không gian chứa chương trình đang chạy, còn SSD 512 GB quyết định lượng tệp lưu lâu dài."
    ],
    "answer": 3,
    "explanation": "RAM và ổ lưu trữ đảm nhiệm hai vai trò khác nhau: RAM 16 GB giữ hệ điều hành, phần mềm và dữ liệu đang mở để CPU xử lí nhanh; SSD 512 GB lưu trữ lâu dài hệ điều hành, ứng dụng và tệp người dùng ngay cả khi tắt máy. Không cộng dồn RAM với SSD làm dung lượng lưu tệp lâu dài vì RAM mất dữ liệu khi ngắt điện. SSD không quyết định tần số xung nhịp CPU, và hệ điều hành luôn cần RAM để chạy chương trình dù ổ SSD còn trống nhiều.",
    "source": "SGK Tin học 11 (KNTT) - Bài 4: Bên trong máy tính"
  },
  {
    "id": "t4-055",
    "sub": "thiet-bi-so",
    "difficulty": 1,
    "lang": "",
    "question": "Thông số kích thước màn hình máy tính hoặc điện thoại (ví dụ 15,6 inch hay 24 inch) được xác định theo cách đo nào?",
    "code": "",
    "svg": "",
    "options": [
      "Đo theo độ dài đường chéo của phần vùng hiển thị trên màn hình, tính bằng đơn vị inch.",
      "Đo theo chiều rộng nằm ngang từ mép trái sang mép phải của màn hình tính bằng inch.",
      "Đo theo tổng diện tích bề mặt màn hình nhân giữa chiều ngang và chiều dọc tính bằng inch.",
      "Đo theo chu vi tổng cộng của bốn cạnh khung viền bao quanh bên ngoài vỏ thiết bị."
    ],
    "answer": 0,
    "explanation": "Theo quy ước kỹ thuật chung, kích thước màn hình (tính bằng inch, 1 inch khoảng 2,54 cm) là độ dài đường chéo của phần hiển thị hình ảnh. Cách đo theo chu vi khung viền, chỉ đo chiều ngang hay lấy tích diện tích bề mặt đều không đúng quy ước xác định kích thước màn hình.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-056",
    "sub": "thiet-bi-so",
    "difficulty": 1,
    "lang": "",
    "question": "Thông số độ phân giải màn hình 1920 × 1080 điểm ảnh (pixel) cho biết chính xác điều gì?",
    "code": "",
    "svg": "",
    "options": [
      "Màn hình chỉ có thể hiển thị tối đa tổng cộng 3000 màu sắc khác nhau trong cùng một khung hình.",
      "Màn hình có kích thước vật lí rộng đúng 1920 mm và cao đúng 1080 mm khi đặt trên bàn làm việc.",
      "Màn hình gồm 1920 điểm ảnh theo chiều ngang và 1080 điểm ảnh theo chiều dọc tạo nên hình ảnh.",
      "Màn hình làm mới hình ảnh 1920 lần mỗi giây ở chế độ sáng và 1080 lần mỗi giây ở chế độ tối."
    ],
    "answer": 2,
    "explanation": "Độ phân giải 1920 × 1080 pixel biểu thị lưới điểm ảnh gồm 1920 cột điểm ảnh theo chiều ngang và 1080 hàng điểm ảnh theo chiều dọc (tổng hơn 2 triệu điểm ảnh). Con số này không phải kích thước vật lí tính bằng milimét, không phải số lần làm mới mỗi giây (tần số quét đo bằng Hz), và không phải số màu hiển thị tối đa.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-057",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Thông số tần số quét của màn hình (ví dụ 60 Hz so với 120 Hz hoặc 144 Hz) ảnh hưởng trực tiếp nhất tới trải nghiệm hiển thị nào?",
    "code": "",
    "svg": "",
    "options": [
      "Dung lượng tệp văn bản và hình ảnh tối đa có thể lưu trữ lâu dài bên trong ổ đĩa cứng máy tính.",
      "Độ dài đường chéo vật lí của tấm nền màn hình giúp mở rộng không gian hiển thị thêm nhiều inch.",
      "Khả năng tự động sửa lỗi chính tả và tăng tốc độ biên dịch chương trình của bộ xử lí trung tâm.",
      "Độ mượt mà của các hình ảnh chuyển động nhanh nhờ số khung hình được cập nhật nhiều hơn mỗi giây."
    ],
    "answer": 3,
    "explanation": "Tần số quét (tính bằng Hz) cho biết số lần màn hình làm mới hình ảnh trong một giây; tần số quét cao hơn (như 120 Hz, 144 Hz so với 60 Hz) giúp thao tác cuộn trang, xem video tốc độ cao hay mô phỏng chuyển động mượt mà hơn, giảm giật hình. Tần số quét không làm tăng dung lượng ổ cứng, không thay đổi kích thước inch vật lí và không ảnh hưởng tốc độ biên dịch của CPU.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-058",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Xét hai màn hình có cùng độ phân giải 1920 × 1080 điểm ảnh nhưng kích thước đường chéo lần lượt là 14 inch và 27 inch. Khi quan sát ở cùng khoảng cách gần, nhận định nào đúng?",
    "code": "",
    "svg": "",
    "options": [
      "Cả hai màn hình đều có kích thước từng điểm ảnh vật lí hoàn toàn bằng nhau do cùng số pixel.",
      "Màn hình 14 inch có mật độ điểm ảnh cao hơn nên các nét chữ và chi tiết hiển thị mịn hơn.",
      "Màn hình 14 inch chỉ hiển thị được một nửa nội dung cửa sổ phần mềm so với màn hình 27 inch.",
      "Màn hình 27 inch có tổng số điểm ảnh nhiều gấp đôi màn hình 14 inch nên nét chữ mịn hơn hẳn."
    ],
    "answer": 1,
    "explanation": "Cùng 1920 × 1080 điểm ảnh nhưng nén trên diện tích nhỏ hơn (14 inch) khiến kích thước mỗi điểm ảnh nhỏ hơn và mật độ điểm ảnh (pixel trên mỗi inch) cao hơn, nên hình ảnh và chữ hiển thị sắc nét, mịn hơn khi nhìn gần. Cả hai màn hình có cùng tổng số điểm ảnh chứ màn hình 27 inch không nhiều gấp đôi; điểm ảnh trên màn 27 inch to hơn chứ không bằng nhau; cùng độ phân giải thì không gian lưới điểm ảnh như nhau chứ màn 14 inch không mất nửa nội dung.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-059",
    "sub": "thiet-bi-so",
    "difficulty": 3,
    "lang": "",
    "question": "Một màn hình máy tính có thông số thời gian phản hồi 1 ms (mili giây) so với màn hình có thời gian phản hồi 12 ms khác nhau chủ yếu ở điểm nào?",
    "code": "",
    "svg": "",
    "options": [
      "Màn hình 1 ms tiêu thụ lượng điện năng thấp hơn 12 lần và không cần nối cáp tín hiệu với máy tính.",
      "Màn hình 1 ms khởi động hệ điều hành nhanh gấp 12 lần màn hình 12 ms ngay khi người dùng nhấn nút nguồn.",
      "Điểm ảnh chuyển đổi màu sắc nhanh hơn nhiều, nhờ đó hạn chế hiện tượng bóng mờ khi hình ảnh chuyển động nhanh.",
      "Màn hình 1 ms có độ phân giải theo chiều ngang và chiều dọc cao gấp 12 lần so với màn hình 12 ms."
    ],
    "answer": 2,
    "explanation": "Thời gian phản hồi (response time, đơn vị ms) là khoảng thời gian một điểm ảnh chuyển đổi trạng thái màu sắc (ví dụ từ xám sang xám); giá trị càng nhỏ (như 1 ms so với 12 ms) thì chuyển cảnh nhanh hơn, ít để lại vệt bóng mờ (ghosting) trong cảnh chuyển động nhanh. Thông số này không liên quan tốc độ khởi động hệ điều hành, không quyết định độ phân giải hay mức tiêu thụ điện gấp 12 lần.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-060",
    "sub": "thiet-bi-so",
    "difficulty": 1,
    "lang": "",
    "question": "Thông số độ phân giải 12 MP (Megapixel) trên máy ảnh số hoặc camera của thiết bị di động mang ý nghĩa gì?",
    "code": "",
    "svg": "",
    "options": [
      "Ảnh chụp ở mức tối đa gồm khoảng 12 triệu điểm ảnh tạo thành chi tiết bức ảnh số.",
      "Máy ảnh có thể chụp liên tiếp đúng 12 bức ảnh rồi phải xóa bộ nhớ mới chụp tiếp được.",
      "Ống kính máy ảnh có khả năng phóng đại quang học vật thể ở xa lên đúng 12 lần.",
      "Dung lượng trung bình của mỗi bức ảnh chụp ra luôn cố định chính xác bằng 12 megabyte."
    ],
    "answer": 0,
    "explanation": "1 Megapixel (MP) tương ứng 1 triệu điểm ảnh (pixel), nên camera 12 MP tạo ra ảnh có độ phân giải khoảng 12 triệu điểm ảnh. Thông số MP không phải số ảnh chụp tối đa trước khi xóa, không phải hệ số phóng đại quang học (zoom), và cũng không đồng nhất với dung lượng tệp tính bằng MB (vì dung lượng tệp còn phụ thuộc định dạng nén và mức độ chi tiết màu sắc).",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-061",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Vì sao một camera có số Megapixel (MP) cao hơn KHÔNG mặc nhiên đảm bảo ảnh chụp ra luôn đẹp và sắc nét hơn trong mọi điều kiện?",
    "code": "",
    "svg": "",
    "options": [
      "Vì camera có số Megapixel cao chỉ dùng được để ghi âm thanh chứ không chụp được ảnh tĩnh màu.",
      "Vì số Megapixel chỉ đo dung lượng pin gắn trong máy ảnh chứ không liên quan tới độ chi tiết ảnh.",
      "Vì chất lượng ảnh còn phụ thuộc kích thước cảm biến, chất lượng ống kính, điều kiện ánh sáng và thuật toán xử lí.",
      "Vì số Megapixel càng lớn thì camera càng giảm bớt số màu sắc có thể ghi nhận được trong bức ảnh."
    ],
    "answer": 2,
    "explanation": "Số Megapixel chỉ phản ánh số lượng điểm ảnh của ảnh chụp (hữu ích khi phóng to hoặc in khổ lớn); chất lượng ảnh thực tế còn phụ thuộc mạnh vào kích thước cảm biến thu sáng, chất lượng ống kính, khẩu độ, ánh sáng môi trường và bộ xử lí ảnh. MP cao không làm giảm số màu, camera vẫn chụp ảnh màu bình thường, và MP là thông số điểm ảnh chứ không phải dung lượng pin.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-062",
    "sub": "thiet-bi-so",
    "difficulty": 1,
    "lang": "",
    "question": "Thông số dung lượng pin của thiết bị di động (thường ghi theo đơn vị mAh hoặc Wh) cho người dùng biết điều gì?",
    "code": "",
    "svg": "",
    "options": [
      "Tổng số gigabyte dung lượng bộ nhớ trong dùng để cài đặt ứng dụng và lưu trữ ảnh cá nhân.",
      "Tốc độ truyền dữ liệu mạng không dây tối đa mà thiết bị di động có thể đạt được khi truy cập Internet.",
      "Tốc độ xử lí lệnh trong một giây của bộ xử lí trung tâm khi thiết bị chạy các ứng dụng đồ họa.",
      "Lượng điện tích hoặc năng lượng điện mà viên pin có thể tích trữ để cung cấp cho thiết bị hoạt động."
    ],
    "answer": 3,
    "explanation": "Dung lượng pin (mAh: miliampe-giờ, hoặc năng lượng Wh: oát-giờ) cho biết khả năng tích trữ điện năng của viên pin để nuôi thiết bị hoạt động khi không cắm sạc. Thông số này không đo tốc độ truyền mạng không dây, không đo tốc độ CPU và không biểu thị dung lượng bộ nhớ lưu trữ tệp.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-063",
    "sub": "thiet-bi-so",
    "difficulty": 3,
    "lang": "",
    "question": "Hai thiết bị di động có viên pin cùng dung lượng 5000 mAh nhưng thời gian sử dụng thực tế trong ngày lại chênh lệch rõ rệt. Nguyên nhân kỹ thuật hợp lí nhất là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Đơn vị mAh chỉ dùng để đo tốc độ sạc nhanh chứ hoàn toàn không phản ánh lượng điện năng tích trữ trong pin.",
      "Mức tiêu thụ điện phụ thuộc độ sáng màn hình, độ phân giải, hiệu quả tối ưu năng lượng của phần cứng và tác vụ chạy.",
      "Thiết bị nào lưu nhiều tệp văn bản hơn trên bộ nhớ trong thì viên pin tự động giảm dung lượng vật lí xuống một nửa.",
      "Thời lượng sử dụng pin của mọi thiết bị di động chỉ phụ thuộc duy nhất vào số Megapixel của camera sau."
    ],
    "answer": 1,
    "explanation": "Thời lượng pin thực tế bằng năng lượng pin chia cho công suất tiêu thụ trung bình; công suất tiêu thụ chịu ảnh hưởng lớn bởi độ sáng và tần số quét màn hình, hiệu suất tiêu thụ điện của bộ xử lí, cường độ kết nối mạng và loại tác vụ (chơi đồ họa nặng tốn điện hơn đọc văn bản). Đơn vị mAh thực sự đo dung lượng điện tích pin (không phải tốc độ sạc), lưu tệp văn bản không cắt giảm dung lượng vật lí của pin, và thời lượng pin không chỉ phụ thuộc camera sau.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-064",
    "sub": "thiet-bi-so",
    "difficulty": 1,
    "lang": "",
    "question": "Trong các cổng kết nối vật lí phổ biến trên máy tính cá nhân, cổng USB thường được dùng cho mục đích chính nào?",
    "code": "",
    "svg": "",
    "options": [
      "Kết nối đa dụng với nhiều thiết bị ngoại vi như chuột, bàn phím, ổ nhớ ngoài để truyền dữ liệu và cấp nguồn.",
      "Chỉ dùng để nối trực tiếp dây cáp mạng cục bộ theo chuẩn giắc cắm 8 chân vào bộ định tuyến trung tâm.",
      "Chỉ dùng để truyền tín hiệu âm thanh tương tự đến tai nghe có dây thông qua đầu cắm tròn đường kính 3,5 mm.",
      "Chỉ dùng riêng cho việc xuất tín hiệu hình ảnh tương tự sang các máy chiếu đời cũ không có âm thanh."
    ],
    "answer": 0,
    "explanation": "Cổng USB (Universal Serial Bus) là chuẩn giao tiếp đa năng, vừa truyền dữ liệu vừa cấp nguồn điện cho nhiều thiết bị ngoại vi như chuột, bàn phím, máy in, ổ đĩa di động. Cổng chuyên xuất hình ảnh tương tự cho máy chiếu đời cũ là VGA. Cổng dây mạng cục bộ 8 chân là RJ45 (Ethernet). Cổng tai nghe tròn 3,5 mm là giắc âm thanh tương tự.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-065",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Khi kết nối máy tính xách tay với ti vi hoặc máy chiếu hiện đại bằng một sợi cáp duy nhất để phát cả hình ảnh sắc nét lẫn âm thanh, nên chọn cổng nào?",
    "code": "",
    "svg": "",
    "options": [
      "Cổng mạng dây RJ45 vì chuẩn cáp mạng luôn tự động thay thế cáp màn hình khi cắm trực tiếp vào ti vi.",
      "Cổng HDMI vì chuẩn này truyền đồng thời cả tín hiệu hình ảnh số độ phân giải cao và tín hiệu âm thanh.",
      "Cổng VGA vì chuẩn này chuyên truyền đồng thời tín hiệu âm thanh nổi đa kênh và hình ảnh độ phân giải cao.",
      "Cổng âm thanh 3,5 mm vì đầu cắm tròn này có thể truyền song song cả tín hiệu video số lẫn âm thanh."
    ],
    "answer": 1,
    "explanation": "Cổng HDMI (High-Definition Multimedia Interface) truyền đồng thời tín hiệu hình ảnh số chất lượng cao và tín hiệu âm thanh số chỉ qua một sợi cáp. Cổng VGA chỉ truyền tín hiệu hình ảnh tương tự (analog), không truyền âm thanh. Giắc 3,5 mm chỉ truyền tín hiệu âm thanh tương tự. Cổng RJ45 dùng cho truyền dữ liệu mạng Ethernet chứ không phải cổng xuất hình trực tiếp thay cáp màn hình.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-066",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Một giáo viên nối máy tính xách tay với máy chiếu trong phòng học bằng cáp VGA để chiếu video bài giảng có thuyết minh, nhưng hình ảnh hiển thị bình thường còn âm thanh không phát ra từ loa máy chiếu. Nguyên nhân kỹ thuật là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Cáp VGA chỉ hỗ trợ chiếu các trang văn bản tĩnh chứ không thể phát hình ảnh chuyển động có kèm âm thanh.",
      "Máy tính xách tay tự động xóa toàn bộ tệp âm thanh mỗi khi phát hiện người dùng cắm cáp kết nối VGA.",
      "Chuẩn VGA chỉ truyền tín hiệu âm thanh và bắt buộc phải cắm thêm cổng mạng RJ45 mới có tiếng thuyết minh.",
      "Chuẩn VGA chỉ truyền tín hiệu hình ảnh tương tự và không truyền âm thanh, nên cần nối thêm dây âm thanh riêng."
    ],
    "answer": 3,
    "explanation": "Cổng VGA (Video Graphics Array) là chuẩn truyền hình ảnh tương tự (analog), không tích hợp kênh truyền âm thanh; vì vậy để phát tiếng ra loa ngoài hoặc loa máy chiếu cần nối thêm cáp âm thanh (ví dụ qua giắc 3,5 mm) hoặc chuyển sang dùng cáp HDMI. Cáp VGA vẫn chiếu được hình ảnh video chuyển động bình thường, máy tính không xóa tệp âm thanh khi cắm VGA, và VGA không truyền âm thanh hay cần RJ45 để phát tiếng.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-067",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Trong phòng thực hành tin học cần kết nối mạng ổn định, ít nhiễu và độ trễ thấp cho hàng chục máy tính để bàn, loại cổng kết nối nào phù hợp nhất?",
    "code": "",
    "svg": "",
    "options": [
      "Cổng mạng dây RJ45 (Ethernet) nối trực tiếp bằng cáp mạng tới thiết bị chuyển mạch của mạng cục bộ.",
      "Cổng VGA 15 chân nối trực tiếp từ màn hình của mỗi máy tính để bàn tới hộp chia mạng trung tâm.",
      "Kết nối không dây Bluetooth tầm ngắn để đồng thời chia sẻ đường truyền Internet cho cả phòng máy.",
      "Cổng âm thanh 3,5 mm nối tiếp từng máy tính để bàn với nhau nhằm truyền gói tin dữ liệu Internet."
    ],
    "answer": 0,
    "explanation": "Cổng mạng dây RJ45 (Ethernet) cung cấp đường truyền ổn định, tốc độ cao, ít suy hao và không bị nhiễu sóng vô tuyến như kết nối không dây khi có nhiều máy hoạt động gần nhau. Cổng 3,5 mm dành cho âm thanh, cổng VGA dành cho xuất hình ảnh, còn Bluetooth có băng thông thấp và tầm ngắn chủ yếu dùng ghép nối thiết bị ngoại vi cá nhân chứ không dùng cấp mạng cho phòng máy.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-068",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Nhận định nào so sánh đúng đặc điểm sử dụng của kết nối không dây Bluetooth và kết nối không dây Wi-Fi?",
    "code": "",
    "svg": "",
    "options": [
      "Cả Bluetooth và Wi-Fi đều yêu cầu phải cắm dây cáp đồng vật lí giữa hai thiết bị thì mới truyền được tín hiệu.",
      "Bluetooth có tốc độ truyền dữ liệu và bán kính phủ sóng luôn lớn hơn nhiều lần so với mọi mạng Wi-Fi hiện đại.",
      "Bluetooth dùng tầm ngắn, tiêu thụ điện thấp để ghép nối ngoại vi; Wi-Fi phủ sóng rộng hơn, băng thông cao để nối mạng.",
      "Wi-Fi chỉ dùng được để ghép nối tai nghe và chuột không dây, còn Bluetooth dùng chuyên để truy cập Internet tốc độ cao."
    ],
    "answer": 2,
    "explanation": "Bluetooth được tối ưu cho kết nối cá nhân cự li ngắn (vài mét đến vài chục mét), tiết kiệm năng lượng để nối tai nghe, loa, chuột, bàn phím; trong khi Wi-Fi có băng thông lớn hơn và tầm phủ sóng rộng hơn để kết nối thiết bị vào mạng cục bộ và Internet. Ý cho rằng Bluetooth nhanh và xa hơn Wi-Fi hay đảo ngược vai trò của hai chuẩn đều sai; cả hai đều là kết nối không dây dùng sóng vô tuyến, không cần cáp đồng.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-069",
    "sub": "thiet-bi-so",
    "difficulty": 2,
    "lang": "",
    "question": "Khi kết nối một chiếc tai nghe không dây hoặc chuột không dây với máy tính xách tay ở khoảng cách gần mà không dùng đầu thu gắn cổng USB, công nghệ kết nối nào được sử dụng?",
    "code": "",
    "svg": "",
    "options": [
      "Kết nối cổng VGA thông qua truyền dẫn tín hiệu hình ảnh tương tự từ thân máy tới chuột.",
      "Kết nối cổng mạng dây RJ45 nhằm cấp địa chỉ mạng cục bộ cho tai nghe không dây hoạt động.",
      "Kết nối cổng HDMI nhằm truyền tải đồng thời tín hiệu điều khiển con trỏ chuột và âm thanh.",
      "Kết nối Bluetooth thông qua quy trình ghép đôi thiết bị trên máy tính và thiết bị ngoại vi."
    ],
    "answer": 3,
    "explanation": "Bluetooth cho phép ghép đôi (pairing) trực tiếp máy tính với các thiết bị ngoại vi không dây ở cự li gần như tai nghe, chuột, bàn phím, loa mà không cần đầu thu USB riêng nếu máy đã tích hợp mô-đun Bluetooth. VGA, RJ45 và HDMI đều là các cổng kết nối có dây vật lí với chức năng khác hoàn toàn.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-070",
    "sub": "thiet-bi-so",
    "difficulty": 3,
    "lang": "",
    "question": "Một máy tính xách tay mỏng nhẹ bị lược bỏ cổng VGA và cổng mạng dây RJ45, chỉ giữ lại các cổng USB thế hệ mới hỗ trợ truyền dữ liệu tốc độ cao cùng xuất hình ảnh. Để kết nối máy với máy chiếu dùng cổng HDMI và dây mạng phòng học, giải pháp phù hợp là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Nâng cấp thêm dung lượng ổ đĩa cứng SSD bên trong máy để máy tính tự xuất hình không cần cổng vật lí.",
      "Sử dụng bộ chuyển đổi đa năng (hub/adapter) cắm vào cổng USB đó để mở rộng ra cổng HDMI và cổng RJ45.",
      "Tăng dung lượng bộ nhớ RAM của máy tính lên gấp đôi để máy tự tạo ra cổng cắm HDMI vật lí mới.",
      "Cắm trực tiếp đầu dây mạng RJ45 vào giắc âm thanh 3,5 mm vì hai cổng này có cùng chức năng truyền tin."
    ],
    "answer": 1,
    "explanation": "Các cổng USB thế hệ mới hỗ trợ đa giao thức (như truyền dữ liệu, xuất hình ảnh và cấp nguồn) cho phép dùng bộ chuyển đổi/hub mở rộng để cung cấp cổng HDMI, RJ45, USB truyền thống cho máy tính mỏng nhẹ. Không thể cắm dây RJ45 vào giắc âm thanh 3,5 mm vì khác hẳn cấu tạo và giao thức. Nâng cấp SSD hay tăng RAM chỉ cải thiện lưu trữ/bộ nhớ, không thể tự tạo ra cổng giao tiếp vật lí.",
    "source": "SGK Tin học 11 (KNTT) - Bài 5: Kết nối máy tính với các thiết bị số"
  },
  {
    "id": "t4-071",
    "sub": "luu-tru-dam-may",
    "difficulty": 1,
    "lang": "",
    "question": "Bản chất của việc lưu trữ dữ liệu trên các nền tảng đám mây trực tuyến là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Dữ liệu được ghi trực tiếp lên đĩa quang vật lí gắn cố định trong bộ phát mạng của gia đình người dùng.",
      "Dữ liệu được lưu hoàn toàn bên trong bộ nhớ RAM của điện thoại nên không cần kết nối mạng Internet.",
      "Dữ liệu được lưu trên hệ thống máy chủ từ xa của nhà cung cấp dịch vụ và truy cập qua kết nối Internet.",
      "Dữ liệu chỉ được lưu tạm trong bộ nhớ đệm trình duyệt và sẽ tự động biến mất ngay khi đóng máy tính."
    ],
    "answer": 2,
    "explanation": "Lưu trữ đám mây (cloud storage) là dịch vụ cho phép người dùng lưu tệp và thư mục trên hạ tầng máy chủ lưu trữ từ xa của nhà cung cấp, truy cập và quản lí qua Internet. Dữ liệu đám mây không nằm trong RAM điện thoại, không mất đi khi đóng máy tính (khác bộ nhớ tạm), và không ghi lên đĩa quang gắn trong bộ phát mạng gia đình.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-072",
    "sub": "luu-tru-dam-may",
    "difficulty": 1,
    "lang": "",
    "question": "Ưu điểm nổi bật của việc lưu bài thuyết trình trên dịch vụ lưu trữ đám mây so với việc chỉ lưu duy nhất trên một chiếc USB vật lí là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Có thể truy cập tệp từ nhiều thiết bị có Internet và tránh nguy cơ mất sạch dữ liệu nếu làm rơi hỏng USB.",
      "Có thể mở và tải tệp mới về mọi thiết bị ở bất kì đâu ngay cả khi thiết bị hoàn toàn không có kết nối mạng.",
      "Hoàn toàn không bao giờ bị giới hạn dung lượng lưu trữ miễn phí dù tải lên bao nhiêu dữ liệu lớn.",
      "Không cần đăng nhập tài khoản hay xác thực người dùng nên bất kì ai cũng tự sửa được mọi tệp cá nhân."
    ],
    "answer": 0,
    "explanation": "Lưu trên đám mây giúp truy cập tệp mọi lúc mọi nơi từ máy tính, điện thoại hay máy tính bảng có Internet và giảm rủi ro mất dữ liệu do thất lạc, hỏng hóc thiết bị lưu trữ cầm tay như USB. Tuy nhiên, dịch vụ đám mây vẫn cần Internet để tải/cập nhật tệp từ máy chủ, các gói miễn phí đều có giới hạn dung lượng nhất định, và hệ thống yêu cầu đăng nhập tài khoản để bảo vệ dữ liệu riêng tư.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-073",
    "sub": "luu-tru-dam-may",
    "difficulty": 2,
    "lang": "",
    "question": "Khi người dùng tải một bộ ảnh dung lượng lớn từ điện thoại lên nền tảng lưu trữ đám mây và sau đó xóa bản sao trên máy, lợi ích trực tiếp đạt được là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Giúp điện thoại tự động mở rộng dung lượng viên pin vật lí nhờ giảm bớt dữ liệu nằm trên màn hình.",
      "Biến toàn bộ ảnh đã tải lên thành tệp chỉ đọc vĩnh viễn mà chính chủ sở hữu cũng không thể xóa được.",
      "Giải phóng dung lượng bộ nhớ cục bộ của điện thoại trong khi vẫn xem hoặc tải lại ảnh khi có Internet.",
      "Tăng tốc độ xung nhịp của bộ xử lí trung tâm bên trong điện thoại lên mức cao hơn thiết kế ban đầu."
    ],
    "answer": 2,
    "explanation": "Lưu ảnh lên đám mây rồi giải phóng bản lưu cục bộ giúp tiết kiệm đáng kể bộ nhớ trong của thiết bị di động, đồng thời người dùng vẫn truy cập hoặc tải lại ảnh từ máy chủ khi có mạng. Thao tác này không làm tăng xung nhịp CPU, không tăng dung lượng vật lí của pin, và chủ sở hữu tài khoản vẫn toàn quyền quản lí hay xóa ảnh trên đám mây.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-074",
    "sub": "luu-tru-dam-may",
    "difficulty": 2,
    "lang": "",
    "question": "Một học sinh soạn bài báo cáo ở máy tính tại nhà, lưu trên thư mục đám mây cá nhân; hôm sau đến phòng thực hành trường học, cách làm nào đúng để tiếp tục chỉnh sửa bản mới nhất?",
    "code": "",
    "svg": "",
    "options": [
      "Tạo một tài khoản đám mây hoàn toàn mới ở trường vì tệp lưu trên đám mây tự động xuất hiện ở mọi tài khoản.",
      "Mang theo màn hình máy tính ở nhà đến trường vì dữ liệu đám mây luôn gắn liền với phần cứng màn hình.",
      "Yêu cầu quản trị viên mạng trường học sao chép toàn bộ ổ cứng máy ở nhà thông qua cổng âm thanh 3,5 mm.",
      "Đăng nhập đúng tài khoản đám mây trên máy ở trường để mở bản mới nhất, chỉnh sửa và đăng xuất sau khi xong."
    ],
    "answer": 3,
    "explanation": "Dữ liệu lưu trên đám mây gắn với tài khoản người dùng chứ không cố định vào một thiết bị cụ thể; vì vậy chỉ cần đăng nhập đúng tài khoản trên máy có Internet là mở được bản mới nhất (và cần đăng xuất trên máy dùng chung để bảo mật). Dữ liệu không gắn với màn hình, không sao chép qua giắc 3,5 mm, và tệp riêng tư không tự xuất hiện ở tài khoản mới tạo khác.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-075",
    "sub": "luu-tru-dam-may",
    "difficulty": 1,
    "lang": "",
    "question": "Tính năng đồng bộ hóa tự động (synchronization) của ứng dụng lưu trữ đám mây cài trên máy tính và điện thoại thực hiện việc gì?",
    "code": "",
    "svg": "",
    "options": [
      "Tự động xóa toàn bộ tệp gốc trên máy chủ đám mây mỗi khi người dùng tắt nguồn máy tính cá nhân.",
      "Tự động cập nhật mọi thay đổi tệp giữa thiết bị cục bộ và máy chủ đám mây để các thiết bị luôn có bản giống nhau.",
      "Tự động chia sẻ công khai mọi thư mục riêng tư của người dùng lên mạng xã hội mà không cần xác nhận.",
      "Tự động nâng cấp phần cứng RAM và ổ cứng của điện thoại cho khớp với cấu hình của máy tính để bàn."
    ],
    "answer": 1,
    "explanation": "Đồng bộ hóa tự động giúp khi người dùng thêm, sửa hoặc xóa tệp trên một thiết bị (khi có mạng), thay đổi đó sẽ tự động được cập nhật lên đám mây và đồng bộ xuống các thiết bị khác đăng nhập cùng tài khoản. Đồng bộ hóa không xóa dữ liệu khi tắt máy, không tự ý công khai thư mục riêng tư và không thể thay đổi phần cứng thiết bị.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-076",
    "sub": "luu-tru-dam-may",
    "difficulty": 2,
    "lang": "",
    "question": "Hạn chế kỹ thuật đáng lưu ý nhất khi phụ thuộc hoàn toàn vào việc lưu trữ và mở tệp trực tiếp trên đám mây là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Khi mất kết nối Internet hoặc đường truyền chập chờn, việc truy cập và đồng bộ tệp mới bị gián đoạn.",
      "Mọi tệp tải lên nền tảng đám mây đều tự động bị chuyển đổi thành ảnh chụp không thể chỉnh sửa chữ.",
      "Người dùng không thể tổ chức tệp theo cây thư mục con như cách quản lí tệp trên ổ đĩa máy tính.",
      "Các tệp lưu trên đám mây không thể mở được trên máy tính để bàn mà chỉ xem được trên điện thoại."
    ],
    "answer": 0,
    "explanation": "Do dữ liệu lưu trên máy chủ từ xa nên nếu không có Internet (và chưa bật chế độ lưu ngoại tuyến trước đó), người dùng không thể truy cập, tải lên hay đồng bộ phiên bản mới nhất. Tệp đám mây mở được trên cả máy tính lẫn điện thoại, vẫn giữ nguyên định dạng chỉnh sửa được và hoàn toàn hỗ trợ tổ chức thư mục phân cấp.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-077",
    "sub": "luu-tru-dam-may",
    "difficulty": 2,
    "lang": "",
    "question": "Người dùng chỉnh sửa một tài liệu đã được bật chế độ ngoại tuyến (offline) trên máy tính xách tay khi đang đi tàu không có Internet. Điều gì sẽ xảy ra khi máy tính kết nối lại Internet?",
    "code": "",
    "svg": "",
    "options": [
      "Máy chủ đám mây buộc người dùng phải gõ lại toàn bộ tài liệu từ đầu trong một tệp tin hoàn toàn mới.",
      "Ứng dụng đám mây tự động đồng bộ các thay đổi đã lưu tạm trên máy lên máy chủ để cập nhật phiên bản mới.",
      "Toàn bộ nội dung vừa chỉnh sửa lúc mất mạng sẽ lập tức bị hệ thống xóa vĩnh viễn không thể khôi phục.",
      "Tài khoản đám mây bị khóa hoàn toàn do hệ thống coi việc sửa tệp lúc không có mạng là hành vi xâm nhập."
    ],
    "answer": 1,
    "explanation": "Chế độ làm việc ngoại tuyến lưu tạm thay đổi vào bộ nhớ cục bộ của thiết bị; ngay khi có kết nối Internet trở lại, dịch vụ sẽ tự động đồng bộ các chỉnh sửa lên máy chủ đám mây. Thay đổi hợp lệ không bị xóa vĩnh viễn, không gây khóa tài khoản và không bắt người dùng gõ lại từ đầu.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-078",
    "sub": "luu-tru-dam-may",
    "difficulty": 1,
    "lang": "",
    "question": "Khi chia sẻ một tệp tài liệu ôn tập trên đám mây với quyền Người xem (Viewer), người được chia sẻ có thể thực hiện thao tác nào?",
    "code": "",
    "svg": "",
    "options": [
      "Sửa đổi trực tiếp nội dung văn bản gốc và xóa vĩnh viễn tệp ra khỏi không gian lưu trữ của chủ sở hữu.",
      "Thêm các nhận xét góp ý trực tiếp lên tài liệu và tự ý cấp quyền chỉnh sửa cho những người dùng khác.",
      "Thay đổi mật khẩu đăng nhập tài khoản đám mây của chủ sở hữu tệp để toàn quyền quản lí thư mục.",
      "Xem nội dung tệp (và tải bản sao về máy nếu không bị chặn) nhưng không thể sửa trực tiếp tệp gốc."
    ],
    "answer": 3,
    "explanation": "Quyền Người xem (Viewer) là mức quyền cơ bản nhất: cho phép đọc/xem nội dung tệp (và tải về/in nếu chủ sở hữu không tắt tùy chọn này), nhưng không cho phép chỉnh sửa trực tiếp, không ghi nhận xét và không thể xóa tệp gốc hay quản lí quyền của người khác. Quyền chia sẻ tệp hoàn toàn không liên quan đến mật khẩu tài khoản chủ sở hữu.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-079",
    "sub": "luu-tru-dam-may",
    "difficulty": 1,
    "lang": "",
    "question": "Mức quyền Người nhận xét (Commenter) khi chia sẻ tài liệu trực tuyến trên đám mây phù hợp nhất cho nhu cầu nào?",
    "code": "",
    "svg": "",
    "options": [
      "Cho phép người đọc xem nội dung và ghi chú góp ý hoặc đề xuất chỉnh sửa mà không làm thay đổi ngay bản gốc.",
      "Khóa toàn bộ nội dung tệp khiến người nhận không thể đọc văn bản mà chỉ nhìn thấy tên tệp trong danh sách.",
      "Tự động sao chép toàn bộ các tệp riêng tư khác trong tài khoản chủ sở hữu gửi qua thư điện tử cho người nhận.",
      "Cho phép người nhận toàn quyền xóa bớt đoạn văn, đổi tên tệp và di chuyển tệp sang thư mục khác ngay lập tức."
    ],
    "answer": 0,
    "explanation": "Quyền Người nhận xét (Commenter) nằm giữa Người xem và Người chỉnh sửa: người nhận đọc được tài liệu và để lại bình luận góp ý (hoặc đề xuất chỉnh sửa chờ chủ sở hữu duyệt) nhưng không trực tiếp thay đổi nội dung gốc hay xóa tệp. Việc sửa trực tiếp và quản lí tệp thuộc quyền Người chỉnh sửa; người nhận xét vẫn xem được nội dung bình thường và không tiếp cận các tệp riêng tư khác.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-080",
    "sub": "luu-tru-dam-may",
    "difficulty": 1,
    "lang": "",
    "question": "Trong ba mức quyền chia sẻ phổ biến trên nền tảng lưu trữ đám mây, mức quyền nào cho phép thành viên cùng nhóm trực tiếp biên soạn, bổ sung và sửa đổi nội dung tệp gốc?",
    "code": "",
    "svg": "",
    "options": [
      "Chế độ Hạn chế (Restricted) tự động cấp quyền chỉnh sửa cho bất kì ai có địa chỉ đường liên kết của tệp.",
      "Quyền Người xem (Viewer) cho phép mọi người mở tệp và tự do thay đổi nội dung gốc của tài liệu.",
      "Quyền Người chỉnh sửa (Editor) cho phép tác động trực tiếp vào nội dung tệp và lưu chung trên bản gốc.",
      "Quyền Người nhận xét (Commenter) cho phép xóa trực tiếp các trang tài liệu mà không cần chủ sở hữu duyệt."
    ],
    "answer": 2,
    "explanation": "Quyền Người chỉnh sửa (Editor) cho phép người được chia sẻ trực tiếp thêm, xóa, định dạng và cập nhật nội dung tệp gốc. Người xem chỉ được đọc chứ không sửa được; Người nhận xét chỉ được bình luận/đề xuất chứ không tự ý xóa trực tiếp nội dung gốc; còn Hạn chế là thiết lập phạm vi truy cập (chỉ người được thêm tài khoản mới mở được), không tự cấp quyền sửa cho mọi người có đường liên kết.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-081",
    "sub": "luu-tru-dam-may",
    "difficulty": 2,
    "lang": "",
    "question": "Giáo viên muốn gửi tệp đề cương ôn tập cho toàn bộ học sinh khối 11 xem và tải về, nhưng tuyệt đối KHÔNG cho học sinh sửa đổi nội dung tệp gốc. Thiết lập chia sẻ nào hợp lí nhất?",
    "code": "",
    "svg": "",
    "options": [
      "Chọn phạm vi Bất kì ai có đường liên kết kèm mức quyền Người chỉnh sửa (Editor) để học sinh dễ mở tệp hơn.",
      "Chọn phạm vi Hạn chế nhưng không thêm địa chỉ tài khoản nào rồi gửi đường liên kết công khai cho học sinh.",
      "Chia sẻ tên đăng nhập và mật khẩu tài khoản đám mây của giáo viên cho cả khối đăng nhập lấy tệp.",
      "Chọn phạm vi Bất kì ai có đường liên kết kèm mức quyền Người xem (Viewer) rồi gửi đường liên kết cho học sinh."
    ],
    "answer": 3,
    "explanation": "Thiết lập Bất kì ai có đường liên kết với quyền Người xem giúp số lượng lớn học sinh mở xem và tải đề cương thuận tiện mà không thể làm thay đổi nội dung tệp gốc. Nếu chọn Người chỉnh sửa, bất kì ai có liên kết đều sửa hoặc xóa nhầm được tệp gốc. Nếu để Hạn chế mà không thêm tài khoản học sinh thì học sinh sẽ không mở được tệp. Chia sẻ mật khẩu tài khoản cá nhân vi phạm nghiêm trọng nguyên tắc an toàn bảo mật.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-082",
    "sub": "luu-tru-dam-may",
    "difficulty": 2,
    "lang": "",
    "question": "Một nhóm 4 học sinh cùng viết chung bản báo cáo dự án có chứa số liệu nội bộ chưa công bố rộng rãi. Cách thiết lập chia sẻ nào vừa giúp cả nhóm cùng soạn thảo vừa bảo vệ bí mật dữ liệu tốt nhất?",
    "code": "",
    "svg": "",
    "options": [
      "Chọn phạm vi Hạn chế, thêm tài khoản 3 bạn trong nhóm nhưng chỉ cấp quyền Người xem để cùng sửa tệp.",
      "Chọn phạm vi Hạn chế, chỉ thêm đúng tài khoản của 3 bạn còn lại trong nhóm và cấp quyền Người chỉnh sửa.",
      "Chọn phạm vi Bất kì ai có đường liên kết với quyền Người nhận xét để cả 4 bạn cùng trực tiếp sửa văn bản.",
      "Chọn phạm vi Bất kì ai có đường liên kết với quyền Người chỉnh sửa rồi đăng liên kết lên nhóm chung toàn trường."
    ],
    "answer": 1,
    "explanation": "Phạm vi Hạn chế (Restricted) chỉ cho phép đúng các tài khoản được chỉ định truy cập, ngăn người ngoài xem được số liệu nội bộ dù có đường liên kết; kết hợp quyền Người chỉnh sửa giúp cả 4 thành viên cùng biên soạn trực tiếp. Bất kì ai có đường liên kết với quyền Người chỉnh sửa làm lộ dữ liệu và dễ bị người ngoài phá hỏng. Quyền Người xem hay Người nhận xét không cho phép các thành viên trực tiếp soạn thảo chung nội dung gốc.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-083",
    "sub": "luu-tru-dam-may",
    "difficulty": 3,
    "lang": "",
    "question": "Khi người dùng chia sẻ một thư mục lớn trên đám mây cho đồng nghiệp với quyền Người chỉnh sửa, điều gì thường áp dụng đối với các tệp và thư mục con nằm bên trong thư mục đó?",
    "code": "",
    "svg": "",
    "options": [
      "Các tệp bên trong thư mục tự động bị di chuyển ra khỏi tài khoản chủ sở hữu và xóa vĩnh viễn bản lưu gốc.",
      "Đồng nghiệp chỉ nhìn thấy tên thư mục rỗng ở ngoài cùng và hoàn toàn không thể mở bất kì tệp con nào bên trong.",
      "Các tệp và thư mục con bên trong thường kế thừa quyền chia sẻ từ thư mục cha trừ khi được tùy chỉnh lại riêng.",
      "Toàn bộ các tệp bên trong thư mục tự động chuyển sang quyền Người xem nên đồng nghiệp không bao giờ sửa được."
    ],
    "answer": 2,
    "explanation": "Trên các hệ thống lưu trữ đám mây, quyền chia sẻ cấp cho thư mục cha mặc định được kế thừa xuống các tệp và thư mục con bên trong (trừ khi chủ sở hữu thiết lập ngoại lệ riêng), giúp quản lí quyền cho cả nhóm tệp nhanh chóng nhưng cũng cần cẩn trọng để tránh vô tình lộ tệp nhạy cảm bên trong. Đồng nghiệp vẫn xem và sửa được tệp con theo quyền kế thừa, không bị khóa rỗng hay tự động hạ xuống Người xem, và tệp gốc không bị xóa khỏi tài khoản chủ sở hữu.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-084",
    "sub": "luu-tru-dam-may",
    "difficulty": 1,
    "lang": "",
    "question": "Lợi ích thực tế lớn nhất của tính năng cộng tác trực tuyến đồng thời trên cùng một tệp văn bản đám mây là gì?",
    "code": "",
    "svg": "",
    "options": [
      "Nhiều thành viên cùng chỉnh sửa một bản duy nhất theo thời gian thực, tránh tình trạng ghép nhiều bản sao lệch nhau.",
      "Hệ thống tự động viết toàn bộ nội dung bài báo cáo thay cho nhóm mà không cần bất kì thành viên nào nhập liệu.",
      "Các thành viên có thể chỉnh sửa trực tiếp cùng lúc theo thời gian thực mà không cần thiết bị có kết nối Internet.",
      "Mỗi lần có người sửa một chữ, hệ thống tự động gửi tệp đính kèm qua thư điện tử đến toàn bộ danh bạ cá nhân."
    ],
    "answer": 0,
    "explanation": "Cộng tác trực tuyến cho phép nhiều người cùng làm việc đồng thời trên một tệp duy nhất và thấy ngay thay đổi của nhau theo thời gian thực, loại bỏ việc gửi qua lại nhiều bản sao dễ chồng chéo phiên bản. Hệ thống không tự viết nội dung thay người dùng, cộng tác thời gian thực bắt buộc cần Internet, và hệ thống cập nhật trực tiếp trên đám mây chứ không gửi tệp đính kèm hàng loạt qua thư điện tử cho mỗi chữ sửa.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-085",
    "sub": "luu-tru-dam-may",
    "difficulty": 2,
    "lang": "",
    "question": "Trong lúc 5 bạn cùng chỉnh sửa một tệp bài trình chiếu trên đám mây, một thành viên lỡ xóa nhầm toàn bộ bảng số liệu quan trọng và đã đóng trình duyệt. Tính năng nào của nền tảng đám mây giúp xử lí nhanh nhất?",
    "code": "",
    "svg": "",
    "options": [
      "Đổi quyền chia sẻ của toàn bộ nhóm từ Người chỉnh sửa sang Người xem để bảng số liệu tự động hiện lại.",
      "Đăng xuất khỏi tài khoản đám mây rồi tạo tài khoản mới thì bảng số liệu cũ sẽ tự khôi phục nguyên vẹn.",
      "Mở Lịch sử phiên bản (Version History) của tệp để xem lại mốc trước khi bị xóa nhầm và khôi phục lại bản đó.",
      "Tháo ổ đĩa cứng trong máy tính của thành viên xóa nhầm để tìm lại bảng số liệu trên đám mây."
    ],
    "answer": 2,
    "explanation": "Các nền tảng tài liệu đám mây lưu lại Lịch sử phiên bản ghi nhận mốc thời gian và người chỉnh sửa, cho phép xem lại và khôi phục nhanh phiên bản trước khi xảy ra thao tác xóa nhầm. Tệp nằm trên máy chủ từ xa nên tháo ổ cứng máy cá nhân không giải quyết được; hạ quyền chia sẻ chỉ ngăn sửa tiếp chứ không tự trả lại dữ liệu đã mất; tạo tài khoản mới hoàn toàn không có dữ liệu cũ.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-086",
    "sub": "luu-tru-dam-may",
    "difficulty": 2,
    "lang": "",
    "question": "Khi người dùng lỡ tay nhấn xóa một tệp quan trọng trên không gian lưu trữ đám mây, cơ chế an toàn thông thường của nền tảng hỗ trợ khôi phục bằng cách nào?",
    "code": "",
    "svg": "",
    "options": [
      "Tệp bị xóa chỉ có thể lấy lại được bằng cách tăng tần số xung nhịp CPU của máy tính đang sử dụng.",
      "Tệp bị xóa sẽ tự động in ra giấy ở máy in gần nhất để người dùng có thể gõ lại toàn bộ dữ liệu.",
      "Tệp bị xóa tự động chuyển sang tài khoản đám mây ngẫu nhiên của một người dùng khác để nhờ giữ hộ.",
      "Tệp bị xóa thường được chuyển tạm vào mục Thùng rác trong một khoảng thời gian nhất định để người dùng khôi phục."
    ],
    "answer": 3,
    "explanation": "Tương tự hệ điều hành máy tính, hầu hết dịch vụ lưu trữ đám mây chuyển tệp đã xóa vào Thùng rác (Trash/Recycle Bin) và giữ trong một thời hạn (ví dụ 30 ngày) trước khi xóa vĩnh viễn, giúp người dùng kịp thời khôi phục nếu xóa nhầm. Các phương án in ra giấy, chuyển sang tài khoản người lạ hay tăng xung nhịp CPU đều không có thật.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-087",
    "sub": "luu-tru-dam-may",
    "difficulty": 3,
    "lang": "",
    "question": "Nhờ tính năng Lịch sử phiên bản trên tài liệu cộng tác đám mây, trưởng nhóm làm việc có thể kiểm soát quá trình hoàn thiện sản phẩm theo cách nào?",
    "code": "",
    "svg": "",
    "options": [
      "Theo dõi trực tiếp toàn bộ tin nhắn riêng tư và lịch sử duyệt web trên điện thoại cá nhân của từng thành viên.",
      "Theo dõi mốc thay đổi, xác định thành viên nào đã chỉnh sửa phần nội dung nào và so sánh hoặc khôi phục khi cần.",
      "Tự động ngăn chặn mọi thành viên đã được cấp quyền Người chỉnh sửa không thể gõ thêm chữ vào tài liệu.",
      "Nén dung lượng tệp xuống còn 0 byte nhằm tiết kiệm tuyệt đối bộ nhớ máy chủ trong suốt quá trình cộng tác."
    ],
    "answer": 1,
    "explanation": "Lịch sử phiên bản lưu vết các bản sửa đổi kèm thời điểm và danh tính tài khoản thực hiện, giúp trưởng nhóm đánh giá tiến độ đóng góp, đối chiếu thay đổi giữa các mốc và khôi phục bản ổn định khi cần. Tính năng này chỉ ghi nhận thay đổi trong chính tệp tài liệu đó, không xâm phạm tin nhắn hay lịch sử duyệt web cá nhân, không khóa quyền gõ của Người chỉnh sửa và không thể nén tệp về 0 byte.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-088",
    "sub": "luu-tru-dam-may",
    "difficulty": 2,
    "lang": "",
    "question": "Biện pháp nào sau đây giúp bảo vệ an toàn dữ liệu lưu trữ trên tài khoản đám mây một cách thiết thực nhất?",
    "code": "",
    "svg": "",
    "options": [
      "Đặt mật khẩu mạnh riêng biệt, bật xác thực hai yếu tố và kiểm tra thu hồi các quyền chia sẻ không còn cần thiết.",
      "Lưu sẵn mật khẩu đăng nhập tài khoản đám mây trên trình duyệt ở mọi máy tính công cộng tại phòng thực hành.",
      "Đặt mật khẩu trùng với ngày sinh và dùng chung một mật khẩu đó cho tất cả mọi dịch vụ trực tuyến khác nhau.",
      "Đặt chế độ chia sẻ công khai mọi thư mục cá nhân để máy chủ đám mây tự động sao lưu nhiều bản hơn."
    ],
    "answer": 0,
    "explanation": "Mật khẩu mạnh kết hợp xác thực hai yếu tố (2FA) giảm thiểu nguy cơ bị chiếm đoạt tài khoản, còn rà soát và thu hồi quyền chia sẻ cũ ngăn rò rỉ dữ liệu ngoài ý muốn. Chia sẻ công khai làm lộ dữ liệu cá nhân chứ không tăng độ an toàn; lưu mật khẩu trên máy tính công cộng khiến người dùng sau dễ truy cập trái phép; dùng mật khẩu yếu theo ngày sinh và dùng trùng nhiều dịch vụ rất dễ bị tấn công dò mật khẩu.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-089",
    "sub": "luu-tru-dam-may",
    "difficulty": 2,
    "lang": "",
    "question": "Sau khi kết thúc một dự án nhóm, vì sao chủ sở hữu thư mục dữ liệu trên đám mây nên rà soát lại danh sách người được chia sẻ?",
    "code": "",
    "svg": "",
    "options": [
      "Vì danh sách chia sẻ dài sẽ làm giảm tần số quét màn hình và gây hỏng cổng kết nối USB trên máy tính chủ sở hữu.",
      "Vì nếu giữ nguyên danh sách chia sẻ quá một tuần thì nền tảng đám mây sẽ tự động xóa sạch toàn bộ thư mục.",
      "Để thu hồi hoặc hạ quyền các tài khoản bên ngoài không còn tham gia, tránh rò rỉ hay chỉnh sửa dữ liệu ngoài ý muốn.",
      "Vì mỗi người được chia sẻ quyền Người xem sẽ làm giảm một nửa dung lượng lưu trữ khả dụng của chủ sở hữu."
    ],
    "answer": 2,
    "explanation": "Rà soát và thu hồi quyền truy cập không còn cần thiết là nguyên tắc quan trọng trong quản trị an toàn thông tin trên đám mây, giúp ngăn chặn việc dữ liệu bị chỉnh sửa nhầm hoặc phát tán sau khi dự án đã kết thúc. Nền tảng không tự xóa thư mục sau một tuần chia sẻ, cấp quyền Người xem không cắt giảm dung lượng lưu trữ của chủ sở hữu và hoàn toàn không ảnh hưởng phần cứng màn hình hay cổng USB.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  },
  {
    "id": "t4-090",
    "sub": "luu-tru-dam-may",
    "difficulty": 3,
    "lang": "",
    "question": "Một học sinh nhận thông báo không gian lưu trữ đám mây miễn phí đã đầy nên không thể tải thêm tệp bài tập mới lên. Cách xử lí nào hợp lí và an toàn nhất?",
    "code": "",
    "svg": "",
    "options": [
      "Rà soát xóa các tệp lớn không còn dùng, dọn sạch Thùng rác đám mây hoặc sao lưu bớt tư liệu cũ về ổ cứng cá nhân.",
      "Chia sẻ công khai toàn bộ thư mục riêng tư cho nhiều người lạ để hệ thống tự động cộng thêm dung lượng miễn phí.",
      "Đổi tên các tệp video dung lượng lớn thành tên ngắn hơn một chữ cái để giảm dung lượng tệp xuống mức tối thiểu.",
      "Xóa toàn bộ trình duyệt web trên máy tính rồi cài lại vì dung lượng đám mây nằm trọn trong thư mục trình duyệt."
    ],
    "answer": 0,
    "explanation": "Các tệp nằm trong Thùng rác đám mây vẫn thường chiếm dung lượng lưu trữ cho đến khi bị dọn sạch, nên xóa tệp thừa, làm trống Thùng rác hoặc chuyển bớt dữ liệu cũ ít dùng sang lưu trữ cục bộ là cách giải phóng dung lượng đúng đắn và an toàn. Chia sẻ công khai không tăng dung lượng mà còn gây lộ dữ liệu; rút ngắn tên tệp không làm giảm dung lượng nội dung tệp; dung lượng đám mây nằm trên máy chủ nhà cung cấp nên xóa trình duyệt không giải phóng được.",
    "source": "SGK Tin học 11 (KNTT) - Bài 6: Lưu trữ và chia sẻ tệp tin trên Internet"
  }
];
