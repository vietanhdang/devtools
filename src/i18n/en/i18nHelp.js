export default {
  i18nHelp: {
    welcome: {
      purpose: {
        title: "Why this app exists?",
        content:
          "Dev Tools is a suite of utilities designed to assist developers during the software development process. Instead of installing multiple separate applications for each feature or writing complex scripts that take time, you can use the built-in tools right here.",
      },
      quickStart: {
        title: "Quick Start",
        selectTool:
          "Select a tool from the sidebar menu on the left to get started.",
        searchTool:
          "Press Ctrl + P (or Cmd + P on Mac) to open the search box, type the tool name you need and press Enter to open it quickly.",
        note: "Tip: Use ↑↓ to navigate between search results.",
      },
      multiTab: {
        title: "Working with Multiple Tabs",
        description:
          "The application supports opening multiple tools simultaneously as tabs. This allows you to avoid opening multiple browser windows to use different features at the same time.",
        rightClick:
          "Right-click on a tab name to open the context menu with the following options:",
        duplicateTab: "Duplicate tab - Create a copy of the current tab",
        closeTab: "Close tab - Close the selected tab",
        closeAllTabs: "Close all - Close all open tabs",
        dragReorder: "Drag and drop tabs to reorder them.",
      },
      agent: {
        title: "The tools in this app are divided into 2 types:",
        webOnly:
          "Web-based - No additional installation required, works directly in the browser.",
        needAgent:
          "Requires Agent - Need to download and run the Agent app (desktop application) as backend, helping to bypass browser limitations such as CORS, SSL, fake headers,...",
        downloadAgent:
          'To download the Agent, click on the Help menu in the top header and select "Download Agent".',
      },
    },
    oneTimePassword: {
      purpose: {
        title: "What is OTP Tool?",
        content:
          "A tool to generate 6-character OTP (One-Time Password) codes that automatically refresh every 30 seconds. Supports importing accounts from Google Authenticator via QR code, URL, or manual entry.",
      },
      importData: {
        title: "Import Data",
        scanQR:
          "Scan QR Code - Upload an image file containing the QR code from Google Authenticator to automatically import accounts.",
        pasteURL:
          "Paste URL - Paste the otpauth-migration:// link from Google Authenticator to import accounts.",
        manual:
          "Manual Entry - Fill in issuer, name, and secret to add a new account.",
      },
      security: {
        title: "Security",
        description:
          "OTP data is stored only in your browser cache on this device and is never sent to a server. The tool no longer uses an account/password: importing a QR code saves the data immediately and it is loaded automatically next time. Anyone using the same machine/browser can see your OTP codes, so clear the data when using a shared computer.",
      },
      quickUse: {
        title: "Quick Use",
        copyOTP: "Click on any OTP code to copy it to clipboard.",
        autoRefresh: "OTP codes automatically refresh every 30 seconds.",
        note: "The progress bar above shows the remaining time before the OTP code changes.",
      },
    },
    compareCode: {
      purpose: {
        title: "What is Code Compare?",
        content:
          "A tool to compare code and view diffs between two code snippets with syntax highlighting for multiple programming languages.",
      },
      supportedFormats: {
        title: "Supported Formats",
        list: "PostgreSQL, MySQL, SQL, JSON, CSS, JavaScript, TypeScript, C#, C++, Rust, Shell, XML, YAML, PowerShell, Markdown and many more.",
      },
      features: {
        title: "Features",
        highlight: "Syntax highlighting based on selected language.",
        wrapText:
          "Support wrap text to view long code without horizontal scrolling.",
      },
    },
    imageToBase64: {
      purpose: {
        title: "What is Image to Base64?",
        content:
          "A tool to convert image files to Base64 strings, commonly used to embed images directly in HTML/CSS or transmit via API.",
      },
      howToUse: {
        title: "How to Use",
        select: "Select the image file to convert.",
        preview: "Preview the selected image in the left panel.",
        copy: "Press the Copy button to copy the Base64 string.",
      },
      note: {
        title: "Note",
        content:
          "Base64 strings can be very long, especially for large images.",
      },
    },
    base64ToImage: {
      purpose: {
        title: "What is Base64 to Image?",
        content:
          "A tool to convert Base64 strings back to image files, supporting image download.",
      },
      howToUse: {
        title: "How to Use",
        paste: "Paste the Base64 string into the left panel.",
        convert: "Press Convert button to view the image.",
        download: "Press Download button to save the image to your device.",
      },
      note: {
        title: "Note",
        content:
          "The Base64 string must have the prefix data:image/...;base64,",
      },
    },
    codeFormatter: {
      purpose: {
        title: "What is Code Formatter?",
        content:
          "A tool to automatically format SQL code, supporting PostgreSQL and MySQL with various formatting options.",
      },
      howToUse: {
        title: "How to Use",
        select: "Select SQL type (PostgreSQL or MySQL).",
        paste: "Paste SQL code to format in the left panel.",
        format: "Press Format button to format the code.",
      },
      supported: {
        title: "Supported Languages",
        content: "PostgreSQL, MySQL.",
      },
    },
    textCompress: {
      purpose: {
        title: "What is Text Compress?",
        content:
          "A tool to compress and decompress text using popular compression algorithms like Gzip, Deflate.",
      },
      howToUse: {
        title: "How to Use",
        compress:
          "Paste text to compress, select algorithm and press Compress.",
        decompress: "Paste compressed text and press Decompress to decompress.",
      },
      algorithms: {
        title: "Compression Algorithms",
        gzip: "Gzip - Compress data in Gzip standard, widely compatible.",
        deflate: "Deflate - Compress data in Deflate standard.",
        deflateRaw: "Deflate Raw - Compress data without header/footer.",
      },
    },
    textManipulation: {
      purpose: {
        title: "What is Text Manipulation?",
        content:
          "A tool to batch process text using predefined templates, allowing transformation with given expressions.",
      },
      howToUse: {
        title: "How to Use",
        input:
          "Enter list of text to process (one item per line), set column and row separators.",
        expression:
          "Enter processing expression, use $0, $1, $2... to refer to corresponding columns.",
        execute: "Press Manipulate to process and view results.",
      },
      expressions: {
        title: "Supported Expressions",
        variable: "$n - Get value of column n.",
        upper: "$n.upper - Uppercase column n value.",
        lower: "$n.lower - Lowercase column n value.",
        snake: "$n.snake - Convert column n value to snake_case.",
        trim: "$n.trim - Trim whitespace from column n value.",
      },
    },
    textGenerator: {
      purpose: {
        title: "What is Text Generator?",
        content:
          "A tool to quickly generate sample text (Lorem Ipsum) for use in development and testing.",
      },
      howToUse: {
        title: "How to Use",
        selectType: "Select type of text to generate (Word or Paragraph).",
        enterCount: "Enter number of words/paragraphs to generate.",
        generate: "Press Generate to create text.",
      },
      generationTypes: {
        title: "Supported Text Types",
        word: "Word - Generate n random words.",
        paragraph: "Paragraph - Generate n Lorem Ipsum paragraphs.",
      },
    },
    cosinSimilarity: {
      purpose: {
        title: "What is Cosine Similarity?",
        content:
          "A tool to calculate cosine similarity between two n-dimensional vectors, commonly used in ML and NLP.",
      },
      howToUse: {
        title: "How to Use",
        enterFirst: "Enter the first vector (numbers separated by commas).",
        enterSecond: "Enter the second vector (same dimensions as the first).",
        calculate: "Press Calculate to compute.",
      },
      inputFormat: {
        title: "Input Format",
        content: "Enter numbers separated by commas. Example: 1, 2, 3, 4, 5",
        note: "Both vectors must have the same dimensions (number of elements).",
      },
    },
    vectorMockGenerator: {
      purpose: {
        title: "What is Mock Embedding Generator?",
        content:
          "A tool that simulates embedding vector generation from text, mimicking AI models like text-embedding-ada-002. Uses N-Gram with SimHash algorithm to produce customizable-dimension vectors. The result can be copied and used in the Cosine Similarity tool to compare similarity.",
      },
      howToUse: {
        title: "How to Use",
        setDimensions:
          "Choose vector dimensions (default 128) and N-Gram size (default 3).",
        enterText: "Enter text in the Text Input field.",
        generate: "Click Generate Vector to create the embedding vector.",
        copy: "Copy the result vector (JSON) and paste it into the Cosine Similarity tool for comparison.",
      },
      algorithm: {
        title: "Algorithm",
        content:
          "Input text is normalized (lowercase, trim) and split into consecutive N-Grams. Each N-Gram is deterministically hashed into a byte array; bits in each byte determine whether to add (+1) or subtract (-1) from the n-dimensional vector. The final vector is normalized to unit length.",
        note: "The same text always produces the same vector. Texts sharing more N-Grams produce closer vectors.",
      },
    },
    apiMocking: {
      purpose: {
        title: "What is API Mocking?",
        content:
          "A tool to create mock APIs to fake data in environments where it's not possible to call external APIs. Data is stored on the backend (Agent).",
      },
      howToUse: {
        title: "How to Use",
        createMock:
          "Select HTTP method, enter endpoint and configure request/response. The request body can be JSON or Form Data, chosen from the combo box at the top.",
        configure: "Use the right panel to manage created mock APIs.",
        saveMock: "Press Save to save mock API, then copy CURL to call it.",
      },
      collection: {
        title: "Collection Management",
        description:
          "Organize mock APIs into groups for easy management. You can create new groups, delete groups and mock APIs.",
      },
      requirement: {
        title: "Requirements",
        note: "This tool requires downloading and running the Agent app (desktop application) as backend. Please click Help menu in the header to download Agent.",
      },
    },
    apiTesting: {
      purpose: {
        title: "What is API Testing?",
        content:
          "A tool to call APIs bypass CORS, SSL. Full configuration of Headers and Body in JSON or Form Data.",
      },
      howToUse: {
        title: "How to Use",
        createRequest:
          "Select HTTP method, enter endpoint and configure Headers and Body (JSON or Form Data).",
        importCURL:
          "Click the Import CURL button to fill the request from an existing curl command.",
        sendRequest:
          "Click Send to call the API, the response is shown in the Response panel.",
        copyCURL:
          "Click Copy CURL to get the curl command of the current request, ready to run in the Automation tool.",
        copyMockData:
          "Click Copy mock to get the request and response data of the API that was just called, then import it into the API Mocking tool to build mock data.",
      },
      features: {
        title: "Features",
        collection: "Store and manage created requests by groups.",
        history: "History of called requests, support quick re-call.",
        import: "Support import from Postman (JSON) or ZIP CURL collection.",
        automationNote:
          "Use the Automation tool to run multiple APIs through a JavaScript script.",
      },
      requirement: {
        title: "Requirements",
        note: "This tool requires downloading and running the Agent app (desktop application) as backend. Please click Help menu in the header to download Agent.",
      },
    },
    automation: {
      purpose: {
        title: "What is the Automation Tool?",
        content:
          "A tool to write JavaScript scenarios that automate API workflows: login to get a token, call many APIs, read or write local files. The scenario runs inside the app, while every API call and file operation goes through the Agent app.",
      },
      howToUse: {
        title: "How to Use",
        writeScript:
          "Enter a script name then write the JavaScript scenario in the editor on the left.",
        runScript:
          "Click Send to run the scenario, the elapsed time and the result are shown in the Response panel.",
        returnValue:
          "The value returned at the end of the scenario (return) is shown in the Response panel, so return whatever data you want to inspect.",
        apiDocs:
          "The built-in functions are available in your script without any import, click the API Reference button in the header to read the full documentation with examples.",
        intelliSenseNote:
          "Async functions must be awaited before using their result.",
      },
      features: {
        title: "Features",
        collection:
          "Store and manage scripts by collections, rename or delete them when no longer needed.",
        history: "History of executed scripts, support quick reopening.",
        import:
          "Support importing many scripts from a single zip file, each file in the zip is one script.",
      },
      requirement: {
        title: "Requirements",
        note: "This tool requires downloading and running the Agent app (desktop application) as backend. Please click Help menu in the header to download Agent.",
      },
    },
    qrCodeToText: {
      purpose: {
        title: "What is QR Code Reader?",
        content:
          "A tool to read multiple QR codes and automatically combine them into a text. Supports decoding compressed data from the QR generation tool.",
      },
      howToUse: {
        title: "How to Use",
        upload:
          "Upload image files containing QR codes to read (supports multiple images).",
        scan: "Click Convert to scan and merge content from QR codes.",
        copy: "Click Copy to copy the result.",
      },
      features: {
        title: "Features",
        compress:
          "Automatically decompress data if text was compressed before.",
        header:
          "Support sorting QR fragments by header (creation date and sequence number).",
      },
    },
    textToQRCode: {
      purpose: {
        title: "What is QR Code Generator?",
        content:
          "A tool to generate multiple QR codes from text. Supports marking QR codes by creation date and sequence, encoding content for increased accuracy.",
      },
      howToUse: {
        title: "How to Use",
        input: "Enter the text to generate QR codes.",
        generate: "Click Generate to create QR codes.",
        copyDownload:
          "Click on a QR code to copy, click Download All to download all.",
      },
      features: {
        title: "Features",
        compress:
          "Compress data before generating QR to reduce number of codes.",
        header:
          "Add header (timestamp + sequence) to each QR code to support merging when reading.",
        batch:
          "Automatically split text into multiple QR codes if content is too long.",
      },
    },
    ocr: {
      purpose: {
        title: "What is OCR?",
        content:
          "Optical Character Recognition tool to extract text from images. Supports Vietnamese and English.",
      },
      howToUse: {
        title: "How to Use",
        upload: "Upload images to recognize (supports multiple images).",
        process: "Click Process to run OCR.",
        copy: "Click on each result or Copy All to copy all.",
      },
      features: {
        title: "Features",
        language: "Supports multiple languages: Vietnamese, English.",
        psm: "Customize page segmentation mode (PSM).",
        whitelist: "Only recognize characters in the allowed list.",
        preprocessing:
          "Image preprocessing to improve accuracy (grayscale, contrast enhancement, denoising).",
      },
    },
    jsonToPostgreSQL: {
      purpose: {
        title: "What is JSON to PostgreSQL?",
        content:
          "A tool to convert JSON data into PostgreSQL SQL statements (INSERT, CREATE TABLE, DELETE).",
      },
      howToUse: {
        title: "How to Use",
        input: "Paste JSON directly or upload a JSON file.",
        configure:
          "Configure table name, schema, primary key and other options.",
        convert: "Click Convert to generate SQL script.",
      },
      features: {
        title: "Features",
        createTable:
          "Auto-generate CREATE TABLE script with appropriate data types.",
        deleteScript:
          "Generate DELETE script to remove old data before INSERT.",
        fileUpload: "Support uploading JSON file to process.",
      },
    },
    jsonToOneLineString: {
      purpose: {
        title: "What is JSON to String?",
        content:
          "A tool to convert JSON to a single-line string in the syntax of various programming languages.",
      },
      howToUse: {
        title: "How to Use",
        input: "Paste JSON or JS object into the input field.",
        selectLanguage:
          "Select output language (JavaScript, C#, Go, Python, Java, Raw).",
        convert: "Click Convert to transform.",
      },
      features: {
        title: "Features",
        languages:
          "Supports multiple languages: JavaScript, C#, Go, Python, Java, Raw.",
        escapeUnicode: "Option to escape Unicode characters to \\uXXXX.",
      },
    },
    jsonToExcel: {
      purpose: {
        title: "What is JSON to Excel?",
        content:
          "A tool to view JSON data as a table and convert it to Excel (.xlsx).",
      },
      howToUse: {
        title: "How to Use",
        input: "Paste JSON or upload a JSON file.",
        render:
          "Press Convert to build the result. Level 1 keys become column names, nested objects/arrays are kept as JSON text.",
        copy:
          "Press Copy for Excel, then paste into Excel / Google Sheets / WPS to get a real table.",
        download: "Press Download Excel to save the table as a .xlsx file.",
      },
      features: {
        title: "Features",
        showTable:
          "View table option (on by default): shows the result table below the editor. Turn it off to hide the table and give the editor the full height.",
        copyFormat:
          "Copy uses both HTML and TSV clipboard formats, so pasting always lands as columns.",
        contextMenu:
          "Right-click a cell to copy that row or the whole table for Excel.",
        boldHeader: "Bold header row.",
        autoWidth: "Auto-fit column widths.",
        freezeRow: "Freeze the first row when scrolling.",
      },
    },
    excelToJSON: {
      purpose: {
        title: "What is Excel to JSON?",
        content: "A tool to convert Excel files (.xlsx, .xls) to JSON data.",
      },
      howToUse: {
        title: "How to Use",
        upload: "Upload the Excel file to convert.",
        result: "JSON result will display in the right panel.",
        download: "Click the button to download JSON file.",
      },
      features: {
        title: "Features",
        multiSheet: "Support reading multiple sheets in one Excel file.",
        outputFormat:
          "Choose output format: object (by sheet) or array (all sheets merged).",
        trimValues: "Automatically remove extra whitespace from data.",
      },
    },
    jsonToModel: {
      purpose: {
        title: "What is JSON to Model?",
        content:
          "A tool to convert JSON to model class for multiple programming languages.",
      },
      howToUse: {
        title: "How to Use",
        input: "Paste JSON into the input field.",
        selectLanguage: "Select output language.",
        convert: "Click Convert to generate model class.",
      },
      features: {
        title: "Features",
        languages: "Supports multiple languages: C#,Go.",
        namespace: "Customize namespace/class name.",
        options:
          "Many options: PascalCase, nullable, JsonProperty, record type...",
      },
    },
    jsonSortByKey: {
      purpose: {
        title: "What is JSON Sort by Key?",
        content:
          "A tool to sort the keys of a JSON object alphabetically using localeCompare for easier reading and comparison.",
      },
      howToUse: {
        title: "How to Use",
        input: "Paste a JSON object or array into the input field.",
        sort: "Click Sort to arrange all keys alphabetically.",
      },
      features: {
        title: "Features",
        recursive: "Sort keys recursively in nested objects and arrays.",
        example: "Use the Example button to load a sample JSON.",
        history: "Sort history is saved and can be reused.",
      },
    },
    remoteDesktop: {
      purpose: {
        title: "What is Window RDP?",
        content:
          "Window RDP is a tool to connect to remote computers via RDP (Remote Desktop Protocol). Uses IronRDP WebAssembly to connect directly from the browser.",
      },
      howToUse: {
        title: "How to Use",
        inputHost:
          "Enter the host address and port of the computer to connect to (e.g. 192.168.1.1:3389).",
        inputCredentials: "Enter username and password for authentication.",
        connect: "Click Connect button to start the remote session.",
        fullscreen:
          "Click fullscreen button to enlarge the display, press ESC to exit.",
      },
      features: {
        title: "Features",
        keyboard: "Full keyboard control support.",
        mouse: "Mouse support with click, scroll and movement.",
        clipboard: "Clipboard support for copy/paste text.",
        agent: "Requires running Agent app to connect via proxy.",
      },
      troubleshooting: {
        title: "Troubleshooting",
        connection: "Check if the host address and port are correct.",
        credentials: "Check the username and password.",
        agent: "Make sure the Agent app is running and connected.",
      },
    },
    
    ultraViewer: {
      purpose: {
        title: "What is UltraViewer?",
        content:
          "UltraViewer connects to computers running the UltraViewer application on Windows. The protocol is implemented in a WebAssembly module, so the tool works on every platform.",
      },
      howToUse: {
        title: "How to Use",
        inputHost:
          "On the partner computer, read the ID and password shown in the UltraViewer window.",
        inputCredentials: "Enter that ID and password in the Connection panel on the right.",
        connect: "Click the Connect button to start the remote session.",
        fullscreen:
          "Click the fullscreen button to enlarge the display, press ESC to exit.",
      },
      features: {
        title: "Features",
        keyboard: "Full keyboard control (US physical layout).",
        mouse: "Mouse: move, click, double click and wheel.",
        clipboard: "Two-way clipboard sync (enable it in the Connection panel).",
        chat: "Chat with the partner during the session.",
        agent: "Requires the Agent app to reach the relay.",
        direct:
          "Direct LAN connection (enable it in the Connection panel): when both computers share the same LAN the screen stream goes straight between them instead of through the relay, so the latency is lower.",
        multiSession:
          "Multiple sessions: click the plus button on the toolbar to open another session tab — running sessions continue in their own tabs.",
      },
      troubleshooting: {
        title: "Troubleshooting",
        connection: "Check the partner ID and password.",
        credentials:
          "The partner computer must be running UltraViewer and allow the connection.",
        agent: "Make sure the Agent app is running and reachable.",
      },
    },
    postgreSQLQuery: {
      purpose: {
        title: "PostgreSQL Query",
        content: "Supports connecting to and querying PostgreSQL data.",
      },
      howToUse: {
        title: "How to Use",
        step1:
          "1. Open the Connections tab in the right sidebar to add groups and configure PostgreSQL connections.",
        step2:
          "2. Select the desired connection from the combobox in the header.",
        step3:
          "3. Enter the SQL statement into the editor (intellisense suggestions are supported).",
        step4: "4. Press the 'Run Query' button or Ctrl+Enter to execute.",
        step5:
          "5. The results are displayed below as a scrollable and sortable table.",
      },
      features: {
        title: "Features",
        intellisense:
          "Intellisense SQL suggestions: Keywords, table names, and column names are automatically loaded from the PostgreSQL server.",
        savedScripts:
          "Save script: Save frequently used queries to the 'Saved Scripts' section for reuse.",
        formatCode:
          "Code Formatting: Automatically format the SQL statement for easy reading.",
        multipleConnections:
          "Multiple Connections: Manage multiple connections and group them easily.",
        objectInspect:
          "Object Inspection: Hover over a table/view/function name in the editor to see its type; right-click and select 'Inspect Object DDL' to view the full DDL in the DB Inspect dialog.",
        listDatabases:
          "List Databases: Use the 'Database List' action in the Explore menu to list all databases on the same server. Click a database to add it as a new connection with auto-filled host/port/credentials.",
      },
    },
    cimbarEncode: {
      purpose: {
        title: "Purpose",
        content:
          "Encode text or a file into a Cimbar (color-icon-matrix barcode). The code is played as a sequence of animated frames on screen; another machine only needs to record the screen and decode it, with no network, Bluetooth or NFC.",
      },
      howToUse: {
        title: "How to use",
        source:
          "1. Pick the data source: Text (type it and name the output file) or File (choose one from disk).",
        mode:
          "2. Choose the encoding mode. B is standard, Bm is smaller, Bu is faster, 4C uses 4 colors. The decoder must use the same mode or Auto.",
        start:
          "3. Choose a frame rate and press Start. The data is compressed and streamed as an animated code.",
        progress:
          "4. While playing, the corner of the code area shows the frame count and percentage of one loop. 100% means the whole payload has been sent once, so you can stop recording.",
        capture:
          "5. On the receiving machine, record the whole code area (screen recording or phone camera), then use the Cimbar decoder tool to recover the data.",
      },
      notes: {
        title: "Notes",
        photosensitivity:
          "Cimbar flickers strongly. People with a history of photosensitive epilepsy should not look directly at the screen while it plays.",
        sizeLimit:
          "The data limit is about 33 MB after compression. Compress large files first.",
        fileName:
          "The file name entered here becomes the file name when the receiving machine decodes successfully.",
        md5:
          "After you press Start, the tool shows the MD5 of the source data. Note it down to compare with the MD5 shown by the decoder.",
      },
    },
    cimbarDecode: {
      purpose: {
        title: "Purpose",
        content:
          "Decode the Cimbar stream in a screen recording and restore the original file or text.",
      },
      howToUse: {
        title: "How to use",
        record:
          "1. On the sending machine, record the screen area that shows the Cimbar frame while the code is playing.",
        upload:
          "2. Choose that video in this tool. You can preview the video and its duration.",
        mode:
          "3. Choose the decoding mode: Auto (recommended) or the exact mode used when encoding.",
        start:
          "4. Choose a sample rate and press Decode. Once enough data is collected, the original file appears for download or the text can be copied.",
      },
      notes: {
        title: "Notes",
        quality:
          "Sharper video with less re-encoding decodes faster. Do not record through glass, blur it, or crop the code frame.",
        sampleFps:
          "A low sample rate can skip frames; if decoding does not finish, raise it to 20-30 fps.",
        duration:
          "Long videos take proportionally longer because every frame is scanned in wasm.",
        md5:
          "After decoding, the tool shows the MD5 of the received data. Compare it with the MD5 on the sender: a match means the file is intact.",
      },
    },
    duckDBQuery: {
      purpose: {
        title: "Purpose",
        content:
          "DuckDB Query lets you upload Excel, CSV, Parquet, or JSON files and query the data with SQL instantly — no server or database installation required. DuckDB runs entirely in-memory inside the local daemon.",
      },
      howToUse: {
        title: "How to use",
        step1:
          "1. Click the Upload button (arrow-up icon) on the toolbar to select an Excel/CSV/Parquet/JSON/ODS file.",
        step2:
          "2. The file is loaded and a DuckDB table is created automatically from the file name (e.g. sales.xlsx → SELECT * FROM sales). Multi-sheet Excel/ODS files create multiple tables: filename_sheetname.",
        step3:
          "3. Write your SQL in the editor and press Run or Ctrl/Cmd + Enter.",
        step4:
          "4. Results are shown below as a table. You can copy or download them as JSON via the Export menu.",
        step5:
          "5. Click any sheet in the sidebar to quickly copy the table name to clipboard. Hover over a sheet to see file name, table name, and row count.",
      },
      features: {
        title: "Key features",
        noServer: "No server needed: DuckDB runs in-memory, nothing to install.",
        excelSupport: "Supports Excel (.xlsx, .xls), ODS, CSV, TSV, Parquet, JSON, NDJSON, JSONL.",
        multiSheet: "Multi-sheet Excel/ODS auto-creates multiple tables with unique names (auto _1, _2 if duplicate).",
        multiTable: "Upload multiple files, each becomes a table — JOIN freely.",
        formatCode: "Automatic SQL formatting.",
        savedScripts: "Save and reload frequently used queries via the 'SQL Save' tab.",
        sessionPersist: "Session persists until the daemon stops or you create a new session.",
        resultLimit:
          "By default, rows are limited in the backend when your query has no LIMIT; you can disable or adjust the limit in the Setting tab.",
      },
    },
  },
};
