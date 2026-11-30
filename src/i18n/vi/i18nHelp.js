export default {
  i18nHelp: {
    welcome: {
      purpose: {
        title: "Tại sao lại có app này?",
        content:
          "Dev Tools là bộ công cụ hỗ trợ lập trình viên trong quá trình phát triển phần mềm. Thay vì phải cài đặt nhiều ứng dụng riêng lẻ cho từng tính năng hoặc tự viết các script phức tạp tốn thời gian, bạn có thể sử dụng ngay các công cụ được tích hợp sẵn tại đây.",
      },
      quickStart: {
        title: "Bắt đầu nhanh",
        selectTool: "Chọn công cụ từ thanh menu bên trái để bắt đầu sử dụng.",
        searchTool:
          "Nhấn Ctrl + P (hoặc Cmd + P trên Mac) để mở hộp tìm kiếm, gõ tên công cụ bạn cần và nhấn Enter để mở nhanh.",
        note: "Mẹo: Sử dụng ↑↓ để di chuyển giữa các kết quả tìm kiếm.",
      },
      multiTab: {
        title: "Làm việc với nhiều tab",
        description:
          "Ứng dụng hỗ trợ mở nhiều công cụ cùng lúc dưới dạng tab. Điều này giúp bạn không cần mở nhiều cửa sổ trình duyệt để sử dụng đồng thời các tính năng khác nhau.",
        rightClick:
          "Nhấn chuột phải vào tên tab để mở menu ngữ cảnh với các tùy chọn:",
        duplicateTab: "Nhân bản tab - Tạo bản sao của tab hiện tại",
        closeTab: "Đóng tab - Đóng tab đang chọn",
        closeAllTabs: "Đóng tất cả - Đóng toàn bộ các tab đang mở",
        dragReorder: "Kéo thả tab để sắp xếp lại thứ tự các tab.",
      },
      agent: {
        title: "Các công cụ trong app được chia làm 2 loại:",
        webOnly:
          "Chạy trên web - Không cần cài đặt thêm, hoạt động trực tiếp trên trình duyệt.",
        needAgent:
          "Cần Agent - Cần tải và chạy app Agent (ứng dụng desktop) để làm backend, giúp vượt qua các giới hạn của trình duyệt như CORS, SSL, fake header,...",
        downloadAgent:
          'Để tải Agent, bấm vào menu Trợ giúp ở thanh header phía trên và chọn "Tải Agent".',
      },
    },
    oneTimePassword: {
      purpose: {
        title: "Công cụ OTP là gì?",
        content:
          "Công cụ giúp tạo mã OTP (One-Time Password) 6 ký tự, tự động thay đổi mỗi 30 giây. Hỗ trợ import tài khoản từ Google Authenticator thông qua QR code, URL hoặc nhập thủ công.",
      },
      importData: {
        title: "Nhập dữ liệu",
        scanQR:
          "Quét QR Code - Upload file ảnh chứa mã QR từ Google Authenticator để tự động nhập tài khoản.",
        pasteURL:
          "Dán URL - Dán link otpauth-migration:// từ Google Authenticator để import tài khoản.",
        manual:
          "Nhập thủ công - Điền thông tin issuer, name và secret để thêm tài khoản mới.",
      },
      security: {
        title: "Bảo mật",
        description:
          "Dữ liệu OTP chỉ được lưu cục bộ trong cache trình duyệt trên thiết bị của bạn, không gửi lên server. Tool không dùng tài khoản/mật khẩu: import QR xong là dữ liệu được lưu luôn, lần sau mở tool sẽ tự load lại. Ai dùng chung máy/trình duyệt đều xem được mã OTP, hãy xoá dữ liệu khi dùng máy lạ.",
      },
      quickUse: {
        title: "Sử dụng nhanh",
        copyOTP: "Nhấp vào bất kỳ mã OTP nào để sao chép vào clipboard.",
        autoRefresh: "Mã OTP tự động làm mới mỗi 30 giây.",
        note: "Thanh progress phía trên hiển thị thời gian còn lại trước khi mã OTP thay đổi.",
      },
    },
    compareCode: {
      purpose: {
        title: "So sánh code là gì?",
        content:
          "Công cụ so sánh code hỗ trợ xem diff giữa 2 đoạn code với tính năng highlight cú pháp cho nhiều ngôn ngữ lập trình khác nhau.",
      },
      supportedFormats: {
        title: "Định dạng được hỗ trợ",
        list: "PostgreSQL, MySQL, SQL, JSON, CSS, JavaScript, TypeScript, C#, C++, Rust, Shell, XML, YAML, PowerShell, Markdown và nhiều ngôn ngữ khác.",
      },
      features: {
        title: "Tính năng",
        highlight: "Highlight cú pháp code theo ngôn ngữ được chọn.",
        wrapText: "Hỗ trợ wrap text để xem code dài mà không cần cuộn ngang.",
      },
    },
    imageToBase64: {
      purpose: {
        title: "Chuyển ảnh sang Base64 là gì?",
        content:
          "Công cụ chuyển đổi file ảnh thành chuỗi Base64, thường dùng để nhúng ảnh trực tiếp vào HTML/CSS hoặc truyền qua API.",
      },
      howToUse: {
        title: "Cách sử dụng",
        select: "Chọn file ảnh cần chuyển đổi.",
        preview: "Xem trước ảnh đã chọn ở panel bên trái.",
        copy: "Nhấn nút Copy để sao chép chuỗi Base64.",
      },
      note: {
        title: "Lưu ý",
        content:
          "Chuỗi Base64 có thể rất dài, đặc biệt với ảnh có kích thước lớn.",
      },
    },
    base64ToImage: {
      purpose: {
        title: "Chuyển Base64 sang ảnh là gì?",
        content:
          "Công cụ chuyển đổi chuỗi Base64 thành file ảnh, hỗ trợ tải ảnh về máy.",
      },
      howToUse: {
        title: "Cách sử dụng",
        paste: "Dán chuỗi Base64 vào panel bên trái.",
        convert: "Nhấn nút Convert để xem ảnh.",
        download: "Nhấn nút Download để tải ảnh về máy.",
      },
      note: {
        title: "Lưu ý",
        content: "Chuỗi Base64 phải có prefix data:image/...;base64,",
      },
    },
    codeFormatter: {
      purpose: {
        title: "Định dạng code SQL là gì?",
        content:
          "Công cụ format code SQL tự động, hỗ trợ PostgreSQL và MySQL với nhiều tùy chọn định dạng.",
      },
      howToUse: {
        title: "Cách sử dụng",
        select: "Chọn loại SQL (PostgreSQL hoặc MySQL).",
        paste: "Dán code SQL cần format vào panel bên trái.",
        format: "Nhấn nút Format để định dạng code.",
      },
      supported: {
        title: "Ngôn ngữ được hỗ trợ",
        content: "PostgreSQL, MySQL.",
      },
    },
    textCompress: {
      purpose: {
        title: "Nén/Giải nén text là gì?",
        content:
          "Công cụ nén và giải nén văn bản sử dụng các thuật toán nén phổ biến như Gzip, Deflate.",
      },
      howToUse: {
        title: "Cách sử dụng",
        compress: "Dán text cần nén, chọn thuật toán và nhấn Compress.",
        decompress: "Dán text đã nén và nhấn Decompress để giải nén.",
      },
      algorithms: {
        title: "Thuật toán nén",
        gzip: "Gzip - Nén dữ liệu theo chuẩn Gzip, tương thích rộng rãi.",
        deflate: "Deflate - Nén dữ liệu theo chuẩn Deflate.",
        deflateRaw: "Deflate Raw - Nén dữ liệu không có header/footer.",
      },
    },
    textManipulation: {
      purpose: {
        title: "Xử lý text hàng loạt là gì?",
        content:
          "Công cụ xử lý hàng loạt văn bản theo mẫu có sẵn, cho phép biến đổi text với các biểu thức cho trước.",
      },
      howToUse: {
        title: "Cách sử dụng",
        input:
          "Nhập danh sách text cần xử lý (mỗi dòng 1 item), đặt separator cho cột và dòng.",
        expression:
          "Nhập biểu thức xử lý, dùng $0, $1, $2... để refer đến cột tương ứng.",
        execute: "Nhấn Xử lý để xử lý và xem kết quả.",
      },
      expressions: {
        title: "Các biểu thức được hỗ trợ",
        variable: "$n - Lấy giá trị cột thứ n.",
        upper: "$n.upper - Viết hoa giá trị cột thứ n.",
        lower: "$n.lower - Viết thường giá trị cột thứ n.",
        snake: "$n.snake - Chuyển giá trị cột thứ n thành snake_case.",
        trim: "$n.trim - Trim khoảng trắng giá trị cột thứ n.",
      },
    },
    textGenerator: {
      purpose: {
        title: "Tạo text mẫu là gì?",
        content:
          "Công cụ tạo nhanh các đoạn text mẫu (Lorem Ipsum) để sử dụng trong quá trình phát triển và testing.",
      },
      howToUse: {
        title: "Cách sử dụng",
        selectType: "Chọn loại text cần tạo (Word hoặc Paragraph).",
        enterCount: "Nhập số lượng từ/đoạn cần tạo.",
        generate: "Nhấn Generate để tạo text.",
      },
      generationTypes: {
        title: "Loại text được hỗ trợ",
        word: "Word - Tạo n từ ngẫu nhiên.",
        paragraph: "Paragraph - Tạo n đoạn văn Lorem Ipsum.",
      },
    },
    cosinSimilarity: {
      purpose: {
        title: "Tính độ tương đồng Cosine là gì?",
        content:
          "Công cụ tính toán độ tương đồng cosine giữa 2 vector n chiều, thường dùng trong ML và NLP.",
      },
      howToUse: {
        title: "Cách sử dụng",
        enterFirst: "Nhập vector thứ nhất (các số cách nhau bằng dấu phẩy).",
        enterSecond: "Nhập vector thứ hai (cùng số chiều với vector thứ nhất).",
        calculate: "Nhấn Calculate để tính toán.",
      },
      inputFormat: {
        title: "Định dạng nhập liệu",
        content: "Nhập các số cách nhau bằng dấu phẩy. Ví dụ: 1, 2, 3, 4, 5",
        note: "Cả 2 vector phải có cùng số chiều (số phần tử).",
      },
    },
    vectorMockGenerator: {
      purpose: {
        title: "Mock Embedding Generator là gì?",
        content:
          "Công cụ giả lập tạo vector embedding từ văn bản, mô phỏng cách hoạt động của các mô hình AI như text-embedding-ada-002. Sử dụng thuật toán N-Gram kết hợp với SimHash để tạo ra các vector có số chiều tuỳ chỉnh. Kết quả có thể copy và dùng ở tool Cosine Similarity để so sánh độ tương đồng.",
      },
      howToUse: {
        title: "Cách sử dụng",
        setDimensions:
          "Chọn số chiều vector (mặc định 128) và kích thước N-Gram (mặc định 3).",
        enterText: "Nhập văn bản vào ô Text Input.",
        generate: "Nhấn Generate Vector để tạo vector embedding.",
        copy: "Copy vector kết quả (dạng JSON) và dán vào tool Cosine Similarity để so sánh.",
      },
      algorithm: {
        title: "Thuật toán",
        content:
          "Văn bản đầu vào được chuẩn hoá (lowercase, trim) và cắt thành các N-Gram liên tiếp. Mỗi N-Gram được băm deterministic thành một mảng byte, các bit trong byte sẽ quyết định cộng (+1) hoặc trừ (-1) vào vector n chiều. Cuối cùng vector được chuẩn hoá về độ dài đơn vị (unit vector).",
        note: "Cùng một văn bản luôn cho ra cùng một vector. Văn bản giống nhau càng nhiều N-Gram thì vector càng gần nhau.",
      },
    },
    apiMocking: {
      purpose: {
        title: "Mock API là gì?",
        content:
          "Công cụ tạo mock API giúp fake data ở những môi trường không thể call ra API bên ngoài internet. Dữ liệu được lưu trữ phía backend (Agent).",
      },
      howToUse: {
        title: "Cách sử dụng",
        createMock:
          "Chọn HTTP method, nhập endpoint và cấu hình request/response. Body của request có thể chọn kiểu JSON hoặc Form Data ở combo box trên cùng.",
        configure: "Sử dụng panel bên phải để quản lý các mock API đã tạo.",
        saveMock: "Nhấn Save để lưu mock API, sau đó có thể copy CURL để gọi.",
      },
      collection: {
        title: "Quản lý Collection",
        description:
          "Tổ chức các mock API theo nhóm (group) để dễ quản lý. Có thể tạo nhóm mới, xóa nhóm và xóa mock API.",
      },
      requirement: {
        title: "Yêu cầu",
        note: "Công cụ này cần tải và chạy app Agent (ứng dụng desktop) để làm backend. Vui lòng bấm menu Trợ giúp ở header để tải Agent.",
      },
    },
    apiTesting: {
      purpose: {
        title: "Test API là gì?",
        content:
          "Công cụ gọi API bypass CORS, SSL. Cấu hình đầy đủ Header và Body dạng JSON hoặc Form Data.",
      },
      howToUse: {
        title: "Cách sử dụng",
        createRequest:
          "Chọn HTTP method, nhập endpoint, cấu hình Header và Body (JSON hoặc Form Data).",
        importCURL:
          "Nhấn nút Nhập CURL để điền nhanh thông tin request từ lệnh curl có sẵn.",
        sendRequest:
          "Nhấn nút Gửi để gọi API, kết quả trả về hiển thị ở panel Response.",
        copyCURL:
          "Nhấn nút Sao chép CURL để lấy lệnh curl của request đang cấu hình, dùng để chạy trong tool Automation.",
        copyMockData:
          "Nhấn nút Sao chép mock để lấy dữ liệu request và response của api vừa gọi, nhập vào tool API Mocking để dựng mock data.",
      },
      features: {
        title: "Tính năng",
        collection: "Lưu trữ và quản lý các request đã tạo theo nhóm.",
        history: "Lịch sử các request đã gọi, hỗ trợ gọi lại nhanh.",
        import: "Hỗ trợ import từ Postman (JSON) hoặc ZIP collection CURL.",
        automationNote:
          "Muốn chạy nhiều API theo kịch bản JavaScript thì dùng tool Automation.",
      },
      requirement: {
        title: "Yêu cầu",
        note: "Công cụ này cần tải và chạy app Agent (ứng dụng desktop) để làm backend. Vui lòng bấm menu Trợ giúp ở header để tải Agent.",
      },
    },
    automation: {
      purpose: {
        title: "Công cụ Automation là gì?",
        content:
          "Công cụ viết kịch bản JavaScript để tự động hoá quy trình gọi API: đăng nhập lấy token, gọi hàng loạt API, đọc hoặc ghi file trên máy. Kịch bản chạy ngay trong ứng dụng, các lệnh gọi API và đọc ghi file đều đi qua app Agent.",
      },
      howToUse: {
        title: "Cách sử dụng",
        writeScript:
          "Nhập tên script rồi viết kịch bản JavaScript trong ô editor bên trái.",
        runScript:
          "Nhấn nút Gửi để chạy kịch bản, thời gian chạy và kết quả hiển thị ở panel Response.",
        returnValue:
          "Giá trị cuối cùng trả về của kịch bản (return) được hiển thị ở panel Response, muốn xem dữ liệu nào thì return dữ liệu đó.",
        apiDocs:
          "Các hàm dựng sẵn trong script không cần import, hãy bấm nút Tài liệu API Reference ở header để xem tài liệu chi tiết kèm ví dụ sử dụng.",
        intelliSenseNote:
          "Các hàm bất đồng bộ thì phải dùng await trước khi lấy kết quả.",
      },
      features: {
        title: "Tính năng",
        collection:
          "Lưu trữ và quản lý các script theo từng collection, đổi tên hoặc xoá khi không dùng.",
        history: "Lịch sử các script đã chạy, hỗ trợ mở lại nhanh.",
        import:
          "Hỗ trợ import nhiều script từ 1 file zip, mỗi file trong zip là 1 script.",
      },
      requirement: {
        title: "Yêu cầu",
        note: "Công cụ này cần tải và chạy app Agent (ứng dụng desktop) để làm backend. Vui lòng bấm menu Trợ giúp ở header để tải Agent.",
      },
    },
    qrCodeToText: {
      purpose: {
        title: "Đọc QR Code là gì?",
        content:
          "Công cụ đọc hàng loạt mã QR và tự động nối lại thành đoạn văn bản. Hỗ trợ giải mã dữ liệu đã được nén từ tool tạo mã QR.",
      },
      howToUse: {
        title: "Cách sử dụng",
        upload: "Upload file ảnh chứa mã QR cần đọc (hỗ trợ nhiều ảnh).",
        scan: "Nhấn nút Convert để quét và ghép nối nội dung từ các mã QR.",
        copy: "Nhấn nút Copy để sao chép kết quả.",
      },
      features: {
        title: "Tính năng",
        compress: "Tự động giải nén dữ liệu nếu text được nén trước đó.",
        header:
          "Hỗ trợ sắp xếp các mảnh QR theo header (ngày tạo và số thứ tự).",
      },
    },
    textToQRCode: {
      purpose: {
        title: "Tạo QR Code là gì?",
        content:
          "Công cụ tạo hàng loạt mã QR từ đoạn văn bản. Hỗ trợ đánh dấu mã QR theo ngày tạo và số thứ tự, mã hóa nội dung để tăng độ chính xác.",
      },
      howToUse: {
        title: "Cách sử dụng",
        input: "Nhập đoạn text cần tạo mã QR.",
        generate: "Nhấn Generate để tạo các mã QR.",
        copyDownload:
          "Click vào mã QR để copy, nhấn Download All để tải tất cả.",
      },
      features: {
        title: "Tính năng",
        compress: "Nén dữ liệu trước khi tạo QR để giảm số lượng mã.",
        header:
          "Thêm header (timestamp + thứ tự) vào mỗi mã QR để hỗ trợ ghép nối khi đọc.",
        batch: "Tự động chia text thành nhiều mã QR nếu nội dung quá dài.",
      },
    },
    ocr: {
      purpose: {
        title: "OCR là gì?",
        content:
          "Công cụ nhận dạng ký tự quang học (OCR) giúp trích xuất text từ ảnh. Hỗ trợ tiếng Việt và tiếng Anh.",
      },
      howToUse: {
        title: "Cách sử dụng",
        upload: "Upload ảnh cần nhận dạng (hỗ trợ nhiều ảnh).",
        process: "Nhấn Process để xử lý OCR.",
        copy: "Click vào từng kết quả hoặc Copy All để sao chép toàn bộ.",
      },
      features: {
        title: "Tính năng",
        language: "Hỗ trợ nhiều ngôn ngữ: Tiếng Việt, Tiếng Anh.",
        psm: "Tùy chỉnh chế độ phân đoạn trang (PSM).",
        whitelist: "Chỉ nhận dạng các ký tự trong danh sách cho phép.",
        preprocessing:
          "Tiền xử lý ảnh để tăng độ chính xác (grayscale, tăng contrast, khử nhiễu).",
      },
    },
    jsonToPostgreSQL: {
      purpose: {
        title: "JSON to PostgreSQL là gì?",
        content:
          "Công cụ chuyển đổi dữ liệu JSON thành câu lệnh SQL (INSERT, CREATE TABLE, DELETE) cho PostgreSQL.",
      },
      howToUse: {
        title: "Cách sử dụng",
        input: "Dán JSON trực tiếp hoặc upload file JSON.",
        configure:
          "Cấu hình tên bảng, schema, primary key và các tùy chọn khác.",
        convert: "Nhấn Convert để tạo script SQL.",
      },
      features: {
        title: "Tính năng",
        createTable:
          "Tự động tạo script CREATE TABLE với kiểu dữ liệu phù hợp.",
        deleteScript: "Tạo script DELETE để xóa dữ liệu cũ trước khi INSERT.",
        fileUpload: "Hỗ trợ upload file JSON để xử lý.",
      },
    },
    jsonToOneLineString: {
      purpose: {
        title: "JSON to String là gì?",
        content:
          "Công cụ chuyển đổi JSON thành chuỗi string một dòng theo cú pháp của nhiều ngôn ngữ lập trình khác nhau.",
      },
      howToUse: {
        title: "Cách sử dụng",
        input: "Dán JSON hoặc JS object vào ô input.",
        selectLanguage:
          "Chọn ngôn ngữ đầu ra (JavaScript, C#, Go, Python, Java, Raw).",
        convert: "Nhấn Convert để chuyển đổi.",
      },
      features: {
        title: "Tính năng",
        languages:
          "Hỗ trợ nhiều ngôn ngữ: JavaScript, C#, Go, Python, Java, Raw.",
        escapeUnicode: "Tùy chọn escape các ký tự Unicode thành \\uXXXX.",
      },
    },
    jsonToExcel: {
      purpose: {
        title: "JSON to Excel là gì?",
        content:
          "Công cụ hiển thị dữ liệu JSON thành bảng và chuyển đổi sang file Excel (.xlsx).",
      },
      howToUse: {
        title: "Cách sử dụng",
        input: "Dán JSON hoặc upload file JSON.",
        render:
          "Nhấn Chuyển đổi để xem kết quả. Key level 1 thành tên cột, object/array lồng nhau được giữ dạng text JSON.",
        copy:
          "Nhấn Copy cho Excel, sau đó dán vào Excel / Google Sheets / WPS để có bảng thật.",
        download: "Nhấn Tải file Excel để lưu bảng ra file .xlsx.",
      },
      features: {
        title: "Tính năng",
        showTable:
          "Tùy chọn Xem bảng (bật mặc định): hiển thị bảng kết quả bên dưới editor. Tắt đi để ẩn bảng, editor sẽ chiếm hết chiều cao.",
        copyFormat:
          "Copy dùng cả định dạng clipboard HTML và TSV nên dán vào luôn ra cột.",
        contextMenu:
          "Chuột phải vào 1 ô để copy dòng đó hoặc copy cả bảng cho Excel.",
        boldHeader: "In đậm dòng header.",
        autoWidth: "Tự động điều chỉnh độ rộng cột.",
        freezeRow: "Cố định dòng đầu tiên khi cuộn.",
      },
    },
    excelToJSON: {
      purpose: {
        title: "Excel to JSON là gì?",
        content:
          "Công cụ chuyển đổi file Excel (.xlsx, .xls) sang dữ liệu JSON.",
      },
      howToUse: {
        title: "Cách sử dụng",
        upload: "Upload file Excel cần chuyển đổi.",
        result: "Kết quả JSON sẽ hiển thị ở panel bên phải.",
        download: "Nhấn nút tải file JSON về máy.",
      },
      features: {
        title: "Tính năng",
        multiSheet: "Hỗ trợ đọc nhiều sheet trong một file Excel.",
        outputFormat:
          "Chọn định dạng đầu ra: object (theo sheet) hoặc array (gộp tất cả).",
        trimValues: "Tự động loại bỏ khoảng trắng thừa trong dữ liệu.",
      },
    },
    jsonToModel: {
      purpose: {
        title: "JSON to Model là gì?",
        content:
          "Công cụ chuyển đổi JSON thành class model cho nhiều ngôn ngữ lập trình.",
      },
      howToUse: {
        title: "Cách sử dụng",
        input: "Dán JSON vào ô input.",
        selectLanguage: "Chọn ngôn ngữ đầu ra.",
        convert: "Nhấn Convert để tạo model class.",
      },
      features: {
        title: "Tính năng",
        languages: "Hỗ trợ nhiều ngôn ngữ: C#,Go.",
        namespace: "Tùy chỉnh namespace/class name.",
        options:
          "Nhiều tùy chọn: PascalCase, nullable, JsonProperty, record type...",
      },
    },
    jsonSortByKey: {
      purpose: {
        title: "Sắp xếp JSON theo key là gì?",
        content:
          "Công cụ sắp xếp các key của JSON object theo thứ tự bảng chữ cái sử dụng localeCompare, giúp dữ liệu dễ đọc và dễ so sánh hơn.",
      },
      howToUse: {
        title: "Cách sử dụng",
        input: "Dán JSON object hoặc array vào ô nhập liệu.",
        sort: "Nhấn Sort để sắp xếp tất cả các key theo thứ tự bảng chữ cái.",
      },
      features: {
        title: "Tính năng",
        recursive: "Sắp xếp key đệ quy trong các object và array lồng nhau.",
        example: "Dùng nút Example để tải JSON mẫu.",
        history: "Lịch sử sắp xếp được lưu lại để sử dụng lại.",
      },
    },
    remoteDesktop: {
      purpose: {
        title: "Window RDP là gì?",
        content:
          "Window RDP là công cụ kết nối máy tính từ xa qua giao thức RDP (Remote Desktop Protocol). Sử dụng IronRDP WebAssembly để kết nối trực tiếp từ trình duyệt.",
      },
      howToUse: {
        title: "Cách sử dụng",
        inputHost:
          "Nhập địa chỉ host và port của máy muốn kết nối (vd: 192.168.1.1:3389).",
        inputCredentials: "Nhập tên người dùng và mật khẩu để xác thực.",
        connect: "Nhấn nút Kết nối để bắt đầu phiên làm việc từ xa.",
        fullscreen:
          "Nhấn nút fullscreen để phóng to màn hình, nhấn ESC để thoát.",
      },
      features: {
        title: "Tính năng",
        keyboard: "Hỗ trợ điều khiển bàn phím đầy đủ.",
        mouse: "Hỗ trợ chuột với click, scroll và di chuyển.",
        clipboard: "Hỗ trợ clipboard để copy/paste text.",
        agent: "Cần chạy Agent app để kết nối qua proxy.",
      },
      troubleshooting: {
        title: "Xử lý sự cố",
        connection: "Kiểm tra địa chỉ host và port đã đúng chưa.",
        credentials: "Kiểm tra tên đăng nhập và mật khẩu.",
        agent: "Đảm bảo Agent app đang chạy và kết nối được.",
      },
    },
    
    ultraViewer: {
      purpose: {
        title: "UltraViewer là gì?",
        content:
          "UltraViewer là công cụ kết nối tới máy tính đang chạy phần mềm UltraViewer trên Windows. Giao thức UltraViewer được cài đặt trong module WebAssembly nên chạy được trên mọi nền tảng.",
      },
      howToUse: {
        title: "Cách sử dụng",
        inputHost:
          "Mở máy đối tác, xem ID và mật khẩu hiển thị trên cửa sổ UltraViewer.",
        inputCredentials: "Nhập ID và mật khẩu đó vào khung Kết nối ở thanh bên phải.",
        connect: "Nhấn nút Kết nối để bắt đầu phiên làm việc từ xa.",
        fullscreen:
          "Nhấn nút fullscreen để phóng to màn hình, nhấn ESC để thoát.",
      },
      features: {
        title: "Tính năng",
        keyboard: "Điều khiển bàn phím đầy đủ (bàn phím vật lý kiểu US).",
        mouse: "Chuột: di chuyển, click, click đúp và lăn.",
        clipboard: "Đồng bộ clipboard hai chiều (bật ở khung Kết nối).",
        chat: "Chat với máy đối tác trong phiên.",
        agent: "Cần chạy Agent app để kết nối qua relay.",
        direct:
          "Kết nối LAN trực tiếp (bật ở khung Kết nối): khi 2 máy cùng mạng LAN thì màn hình đi thẳng giữa 2 máy, không qua relay nên độ trễ thấp hơn.",
        multiSession:
          "Nhiều phiên cùng lúc: bấm nút dấu cộng trên thanh công cụ để mở thêm tab phiên mới — các phiên đang chạy vẫn tiếp tục ở tab của chúng.",
      },
      troubleshooting: {
        title: "Xử lý sự cố",
        connection: "Kiểm tra ID và mật khẩu của máy đối tác.",
        credentials: "Máy đối tác phải đang chạy UltraViewer và cho phép kết nối.",
        agent: "Đảm bảo Agent app đang chạy và kết nối được.",
      },
    },
    postgreSQLQuery: {
      purpose: {
        title: "PostgreSQL Query",
        content: "Hỗ trợ kết nối và truy vấn dữ liệu PostgreSQL.",
      },
      howToUse: {
        title: "Hướng dẫn sử dụng",
        step1:
          "1. Mở tab Kết nối ở thanh bên phải để thêm nhóm và cấu hình kết nối PostgreSQL.",
        step2: "2. Chọn kết nối muốn dùng từ combobox ở header.",
        step3:
          "3. Nhập câu lệnh SQL vào ô soạn thảo (hỗ trợ gợi ý intellisense).",
        step4: "4. Nhấn nút 'Chạy truy vấn' hoặc Ctrl+Enter để thực thi.",
        step5:
          "5. Kết quả hiển thị bên dưới dưới dạng bảng có thể cuộn và sắp xếp.",
      },
      features: {
        title: "Các tính năng",
        intellisense:
          "Gợi ý SQL thông minh: Keywords, tên bảng, tên cột được load tự động từ PostgreSQL server.",
        savedScripts:
          "Lưu script: Lưu các câu query thường dùng vào mục 'Script đã lưu' để tái sử dụng.",
        formatCode: "Định dạng code: Tự động định dạng câu SQL cho dễ đọc.",
        multipleConnections:
          "Nhiều kết nối: Quản lý nhiều kết nối và phân nhóm dễ dàng.",
        objectInspect:
          "Tra cứu Object: Di chuột vào tên table/view/function trong editor để xem loại; chuột phải và chọn 'Xem DDL Object' để xem DDL đầy đủ trong hộp thoại DB Inspect.",
        listDatabases:
          "Danh sách Database: Dùng menu 'Danh sách Database' trong nhóm Explore để xem tất cả database trên cùng server. Click vào database để thêm kết nối mới với thông tin host/port được điền sẵn.",
      },
    },
    cimbarEncode: {
      purpose: {
        title: "Mục đích",
        content:
          "Tạo mã Cimbar (color-icon-matrix barcode) từ văn bản hoặc file. Mã được phát thành chuỗi khung hình động trên màn hình; máy khác chỉ cần ghi lại màn hình rồi giải mã, không cần mạng, Bluetooth hay NFC.",
      },
      howToUse: {
        title: "Cách sử dụng",
        source:
          "1. Chọn nguồn dữ liệu: Văn bản (nhập trực tiếp, đặt tên file) hoặc File (chọn từ máy).",
        mode:
          "2. Chọn chế độ mã. B là chuẩn, Bm nhỏ hơn, Bu nhanh hơn, 4C dùng 4 màu. Máy giải mã phải chọn đúng chế độ hoặc để Tự động.",
        start:
          "3. Chọn tốc độ khung hình rồi nhấn Bắt đầu. Dữ liệu được nén và phát thành chuỗi mã động.",
        progress:
          "4. Trong lúc phát, góc vùng mã hiển thị số khung và % của một vòng. Đạt 100% nghĩa là dữ liệu đã được phát đủ một lần, có thể dừng quay.",
        capture:
          "5. Trên máy nhận, ghi lại toàn bộ vùng mã (quay màn hình hoặc quay bằng điện thoại), sau đó dùng tool Giải mã Cimbar để khôi phục dữ liệu.",
      },
      notes: {
        title: "Lưu ý",
        photosensitivity:
          "Mã Cimbar nhấp nháy rất mạnh. Người có tiền sử động kinh cảm quang không nên nhìn trực tiếp vào màn hình khi đang phát.",
        sizeLimit:
          "Giới hạn dữ liệu khoảng 33 MB sau khi nén. File lớn nên nén trước khi mã hóa.",
        fileName:
          "Tên file nhập ở đây sẽ được dùng làm tên file khi máy nhận giải mã thành công.",
        md5:
          "Sau khi bắt đầu, tool hiển thị MD5 của dữ liệu nguồn. Ghi lại giá trị này để đối chiếu với MD5 hiện ở máy giải mã.",
      },
    },
    cimbarDecode: {
      purpose: {
        title: "Mục đích",
        content:
          "Giải mã chuỗi mã Cimbar trong video ghi màn hình và khôi phục lại đúng file hoặc văn bản gốc.",
      },
      howToUse: {
        title: "Cách sử dụng",
        record:
          "1. Trên máy phát mã, ghi lại màn hình chứa khung mã Cimbar trong lúc mã đang chạy.",
        upload:
          "2. Chọn video đó trong tool này. Có thể xem trước video và thời lượng.",
        mode:
          "3. Chọn chế độ giải: Tự động (khuyến nghị) hoặc đúng chế độ đã dùng khi mã hóa.",
        start:
          "4. Chọn tốc độ lấy mẫu rồi nhấn Giải mã. Khi đủ dữ liệu, file gốc hiện ra để tải về hoặc sao chép văn bản.",
      },
      notes: {
        title: "Lưu ý",
        quality:
          "Video càng nét, càng ít nén lại thì giải mã càng nhanh. Không quay qua kính, không làm mờ hoặc cắt mất khung mã.",
        sampleFps:
          "Tốc độ lấy mẫu thấp sẽ bỏ sót khung hình; nếu giải mã không xong, hãy tăng lên 20-30 fps.",
        duration:
          "Video dài sẽ mất thời gian xử lý tương ứng vì mỗi khung hình đều được quét trong wasm.",
        md5:
          "Sau khi giải mã xong, tool hiển thị MD5 của dữ liệu nhận được. So sánh với MD5 ở máy gửi: khớp là file toàn vẹn.",
      },
    },
    duckDBQuery: {
      purpose: {
        title: "Mục đích của tool",
        content:
          "DuckDB Query cho phép bạn upload file Excel, CSV, Parquet hoặc JSON và truy vấn dữ liệu bằng SQL ngay lập tức — không cần cài đặt server hay database. DuckDB chạy hoàn toàn trong memory tại daemon cục bộ của bạn.",
      },
      howToUse: {
        title: "Hướng dẫn sử dụng",
        step1:
          "1. Nhấn nút Upload (biểu tượng mũi tên lên) trên thanh toolbar để chọn file Excel/CSV/Parquet/JSON/ODS.",
        step2:
          "2. File được nạp và tự động tạo bảng DuckDB từ tên file (ví dụ: sales.xlsx → SELECT * FROM sales). File có nhiều sheet tạo nhiều bảng riêng, tên bảng = tên file + '_' + tên sheet.",
        step3:
          "3. Viết câu SQL vào editor, nhấn nút Run hoặc Ctrl/Cmd + Enter để chạy query.",
        step4:
          "4. Kết quả hiển thị bên dưới dạng bảng. Có thể copy hoặc tải về dạng JSON qua menu Export.",
        step5:
          "5. Click vào bất kỳ sheet nào trong sidebar để copy nhanh tên bảng vào clipboard. Di chuột vào sheet để xem chi tiết tên file, tên bảng và số dòng.",
      },
      features: {
        title: "Tính năng nổi bật",
        noServer: "Không cần server: DuckDB chạy in-memory, không cài đặt gì thêm.",
        excelSupport: "Hỗ trợ Excel (.xlsx, .xls), ODS, CSV, TSV, Parquet, JSON, NDJSON, JSONL.",
        multiSheet: "Excel/ODS nhiều sheet tự tạo nhiều bảng, tên duy nhất (tự thêm _1, _2 nếu trùng).",
        multiTable: "Upload nhiều file, mỗi file là một bảng, có thể JOIN thoải mái.",
        formatCode: "Tự động định dạng SQL.",
        savedScripts: "Lưu và tải lại các câu query đã dùng qua tab 'SQL Save'.",
        sessionPersist: "Session tồn tại đến khi daemon tắt hoặc bạn tạo session mới.",
        resultLimit:
          "Mặc định giới hạn số dòng trả về ở backend khi câu query không có LIMIT; có thể tắt hoặc điều chỉnh trong tab Setting.",
      },
    },
  },
};
