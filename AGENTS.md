# AGENTS.md: hướng dẫn cho AI agent và người đóng góp

DevTools (tên hiển thị **Tools**, repo GitHub `tonguyenducmanh/devtools`) là một bộ sưu tập công cụ dành cho lập trình viên, mô hình **Client–Daemon**:

- **Frontend (Client):** Vue 3 SPA chạy trên browser (`src/`), có thể host độc lập (Cloudflare Pages) hoặc được daemon phục vụ.
- **Backend (Daemon/Agent):** Go, 3 module riêng trong `src_backend/` (`tm_config`, `tm_core_service`, `tm_app`). Daemon lo phần cần máy nội bộ: SQLite, RDP over WebSocket, Mock API, PostgreSQL, đọc ghi file.
- **WASM (`src_wasm/`):** IronRDP (Remote Desktop), .NET Wrapper (C#), web app "craft" PhotoCraft — **wasm đã build KHÔNG commit** (nằm ở `src_wasm/pkg/`, gitignored ~58 MB), KHÔNG dùng git submodule. Cloudflare Pages deploy **thủ công** qua `scripts/deploy/deploy_cloudflare.sh`.

Quy ước toàn repo: tiền tố frontend `TM*`, backend file `tm_*.go` với tiền tố tầng (`bl_` service, `dl_` database, `rt_` router). Ngôn ngữ giao diện & tài liệu chính là **tiếng Việt**; i18n hỗ trợ `en`/`vi` (fallback `vi`). **Đọc file này trước, rồi `docs/`.**

## 1. Định hướng (5 phút)

| Đọc                           | Vì sao                                                                               |
| ----------------------------- | ------------------------------------------------------------------------------------ |
| `docs/architecture.md`        | Sơ đồ client–daemon, cấu trúc frontend/backend/WASM, mẫu CRUD generic, các cổng mạng |
| `docs/development.md`         | Build, chạy, debug, version/release, thứ tự build bắt buộc                           |
| `docs/contributing.md`        | Luật đóng góp; checklist "thêm một tool" và "thêm một API"                           |
| `src/stores/TMToolConfigs.js` | Nơi duy nhất đăng ký tool/sidebar (`sidebarConfig`)                                  |
| `README.md`                   | Tổng quan, cài đặt, phần WASM                                                        |
| `scripts/utils/tm_version.sh`       | Cơ chế version duy nhất (UI + BE luôn khớp)                                          |

## 2. Bản đồ workspace

```text
src/                            Frontend Vue 3 SPA (Vite 8 / rolldown)
  main.js App.vue               Bootstrap: global components, plugin, load locale
  cfg/config.js                 window.__env (bundle vào entry, có hash/version)
  stores/                       Store tự viết (không Pinia): TMTabManager (tab), TMToolConfigs (tool/sidebar), TMAppState
  common/                       TMUtility, TMDialogUtil+TMDialogEnum, TMToastPlugin, api/request/AgentAPI,
                                automation/ (window.__tmAPI), cache/ (mã hoá AES-GCM), proto/, mock/, plugin/,
                                worker/ (TMWorkerPool — pool Web Worker dùng chung), qrcode/ (TMQRCodeWorker + client)
  components/                   ~29 component TM*.vue dùng chung
  monarch/                      Language feature cho editor: TMLanguageFeatureRegistry.js + json/, pgsql/,
                                sqlite/, apiTesting/; logic ngôn ngữ KHÔNG nằm trong TMTextEditor (Luật 19)
  mixins/                       TMLayoutConfigMixin, TMCollectionMixin, TMDotNetWasmMixin, ...
  views/tools/                  Các tool (extends base/TMToolBase.vue); APITesting/, PostgreSQLQuery/, codeTemplateTools/
  views/helps/                  Help component tương ứng từng tool
  views/dialogs/                Popup (TMDialogEnum → DialogComponentMap)
  views/misc/                   Header/Sidebar/TabView/Footer/Welcome/UserSettings
  i18n/                         i18nData (không vue-i18n); en/ + vi/, mỗi locale 5 file
src_backend/                    Backend Go 1.25 (3 module riêng)
  tm_config/                    Config singleton + var Version (gắn qua ldflags)
  tm_core_service/              Thư viện lõi: internal/router/, service/, database/ (+migrations), middleware/
  tm_app/                       Binary: cmd/api_app (chỉ API), cmd/daemon_app (API + Web embed dist)
src_wasm/                       Nguồn WASM
  iron_rdp → pkg/rdp            RDP client (Rust, wasm-pack)
  ultraviewer → pkg/ultraviewer UltraViewer client (Rust, wasm-pack) — xem Luật 14
  dotnet_wrapper → pkg/dotnet   .NET 10 browser-wasm (AppBundle/_framework)
  photocraft → pkg/photocraft    Static site PhotoCraft (trunk, wasm nén gzip)
scripts/
  build/          build_all.sh, build_wasm.sh, build_web_for_daemon.sh, build_api.sh, build_daemon.sh
  fetch/          fetch_all.sh (ĐIỂM VÀO DUY NHẤT: mọi dependency, cờ --fresh), fetch_wasm_sources.sh, fetch_duckdb_cli.sh, fetch_duckdb_extensions.sh
  deploy/         deploy_cloudflare.sh
  utils/          tm_version.sh, git_pull_if_repo.sh, wasm_dist_common.sh, patch_wasm_dist.go, check_wasm_dist.go,
                  check_wasm_imports.go, extract_go_embed.go, extract_wasm_from_binary.sh
  maintenance/    remove_all_db_file.sh, remove_old_tag.sh
vite.config.js                  Build frontend; viteStaticCopy wasm → dist/assets-wasm-<VERSION>/…;
                                worker.rollupOptions.output cho tên file worker (xem Luật 13)
wrangler.jsonc                  Cloudflare Pages config (project `devtools`, output `dist/`)
```

**Thứ tự phụ thuộc bất biến:** WASM phải build trước `npm run build` (vì `viteStaticCopy` lấy từ `src_wasm/pkg/*`), và frontend phải build trước `build_daemon.sh` (vì `internal/web/bl_web.go` có `//go:embed all:dist`).

## 3. Luật vàng

1. **Frontend luôn build được.** `npm run build` phải xanh mỗi lần thay đổi. Vite 8 dùng rolldown — không phá `build.rolldownOptions`, không phá naming có bản quyền `assets/tjs-...`/`tas-...` (đã gắn version chống cache CDN). Thiếu wasm chỉ cảnh báo (`vite.config.js` bỏ qua folder rỗng); build phát hành thì dùng `REQUIRE_WASM=1` để fail sớm.
2. **Backend luôn build được.** Build cả 3 module: `go build ./...` trong `tm_config`, `tm_core_service`, `tm_app`. Giữ đúng `replace` directives trong `go.mod`; không thêm dependency nặng không cần thiết.
3. **API response chuẩn.** Mọi endpoint trả `{success, message, data}`. Lỗi nhập liệu/file hỏng → trả lỗi nhẹ nhàng, KHÔNG panic server, KHÔNG sập daemon. Đừng chỉ dựa vào panic-safe; tự kiểm tra input.
4. **Mẫu CRUD generic là chuẩn.** Backend: model implement `TableName()`/`PrimaryKey()`, dùng `TMDLBase[T]` (data) + `TMBLBase[T]` (controller); tool master-detail dùng `TMCollection[TGroup,TItem]` (tự đăng ký CRUD + `get_tree`, xoá group cascade). Không tự viết router/DB riêng lẻ kiểu copy-paste khi có thể tái dùng mẫu này.
5. **Tool mới = TMToolBase + sidebarConfig + i18n.** Mỗi tool extends `TMToolBase`, đăng ký lazy `import()` trong `TMToolConfigs.js` (group `groupKey` hoặc route), tiêu đề qua `meta.titleKey` (không hard-code chuỗi), thêm Help component trong `views/helps/` khi cần. Tab được quản lý bằng `TMTabManager` (không vue-router).
6. **i18n bắt buộc.** Dùng `$t("i18nCommon...")`; mọi key phải có ở cả `en/` và `vi/` (fallback `vi`). Tool title qua `meta.titleKey`. Không viết chuỗi tiếng Việt cứng trong component trừ khi là comment.
7. **Thứ tự build.** WASM → `npm run build` → copy `dist/` vào `src_backend/tm_core_service/internal/web/dist/` → `build_daemon.sh`. Bỏ sót một bước là daemon không chạy (`go:embed` lỗi) hoặc wasm 404.
8. **Version 1 nguồn duy nhất.** `VERSION=1.2.3 ./build_all.sh` (hoặc `package.json.version`). `tm_version.sh` tạo ldflags `-X tm_config.Version=...` cho Go và `import.meta.env.PACKAGE_VERSION` cho UI. Không tự ý sửa version rải rác.
9. **WASM đã build KHÔNG commit.** `src_wasm/pkg/` gitignored (~58 MB) — đừng `git add -f` thư mục này. Cloudflare Pages cũng **KHÔNG được bật Git integration** (Pages checkout code không có wasm → bản deploy hỏng); deploy bằng `scripts/deploy/deploy_cloudflare.sh` (build local → `wrangler pages deploy`). Khi build lại wasm, source được `scripts/utils/git_pull_if_repo.sh` cập nhật về nhánh mặc định rồi mới build.
10. **`window.__tmAPI` là cầu nối chung.** `automation.agentURL` quyết định URL agent (UI tự đọc để gọi API); `automation.*` là các hàm inject cho tool Automation; `dotnetExports` từ .NET WASM. Đừng đổi shape tùy tiện mà không cập nhật tất cả nơi dùng.
11. **Dialog enum append-only.** `TMDialogEnum` + `DialogComponentMap` nằm trong `src/common/TMDialogUtil.js`. Thêm dialog mới = thêm enum ở CUỐI `TMDialogEnum` + mapping trong `DialogComponentMap` + component trong `views/dialogs/`. Không đổi/đảo số enum cũ.
12. **Không commit artifact.** `dist/`, `out/`, `node_modules/`, `config.json`, `*.db*`, `src_wasm/pkg/`, `src_wasm/*/external_repo/` đều gitignore. `build_daemon.sh` nén 3 binary cuối cùng (mac/linux → `.tar.gz`, window → `.zip`) rồi xoá bản thô, nên `out/` chỉ còn file upload release — upload thẳng cả thư mục.
13. **Tác vụ nặng phải tách Web Worker.** Bất kỳ thứ gì block >~200ms trên main thread (đọc/ghi ảnh, encode giải mã, parse lớn, tính toán lặp) là bug UX — app đứng hình, user không click được tab khác. Dùng `TMWorkerPool` (`src/common/worker/TMWorkerPool.js`) + một worker file riêng. Mẫu tham chiếu: `src/common/qrcode/TMQRCodeWorker.js`.
    - **3 lỗi phải tránh** (đều đã dính rồi, đừng lặp lại):
      1. `new Worker(new URL("./x.js", import.meta.url), {type:"module"})` phải nằm **LITERALLY** trong module gọi. Truyền `new Worker(urlVar)` sẽ **không** được Vite transform → build xong worker không tồn tại, chạy lúc mới lộ. (Plugin `vite:worker-import-meta-url` chỉ match regex lồng nhau.)
      2. **Không** truyền object reactive của Vue (Proxy), function, hay DOM node vào worker — structured-clone không hỗ trợ → `DataCloneError`. Hằng số config đặt ở **ngoài component** (module scope) hoặc dùng `markRaw()`.
      3. Worker **không có DOM**. Dùng `createImageBitmap(blob)` thay `Image`/`FileReader`, `OffscreenCanvas` thay `document.createElement("canvas")`, `ImageData` thì có sẵn. Chỉ giữ lại phần cần DOM (vd QrScanner, ZXing) làm fallback ở main thread.
    - **Protocol** (giữ nguyên cho mọi worker): `main → worker: {id, type, payload}`; `worker → main: {id, final:true, ok, result|error}` và `{id, final:false, …}` cho progress. Task trong worker phải **serialize bằng chuỗi promise** (pool giả định 1 worker chạy 1 task/lần).
    - **Bắt buộc:** xử lý `message.id` của task mới nhất trong component (token/generation id) để lần gọi sau không bị lần trước đè; và **báo tiến trình** (spinner + x/y) vì tác vụ vẫn mất vài giây.
    - **Naming:** worker được Vite bundle **riêng**, KHÔNG đi qua `build.rolldownOptions.output`. Muốn giữ prefix `tjs-`/`tas-` + version (Luật 1) thì phải khai báo thêm `worker.rollupOptions.output` trong `vite.config.js` — nếu không, file worker sẽ tên trần, mất version chống cache CDN.
14. **Port code của dự án khác phải ghi rõ nguồn.** Khi chuyển code từ dự án khác về (vd module `src_wasm/ultraviewer/` port từ [MacViewer](https://github.com/DeanOpen/MacViewer) của DeanOpen, giấy phép MIT) thì BẮT BUỘC:
    - Giữ nguyên giấy phép gốc trong thư mục đó (vd `LICENSE-MacViewer`) và ghi rõ tên tác giả + URL repo.
    - Mỗi file được port phải có header trỏ về nguồn (xem `src_wasm/ultraviewer/src/*.rs`).
    - Ghi rõ trong README của module: file nào port từ đâu, file nào viết mới, và tài nguyên bên thứ ba nào kèm theo (vd `8bit.dat` là từ điển zstd của UltraViewer, **không** phải mã nguồn mở).
    - Nêu nguồn trong `README.md`/`docs/` của repo nếu là tính năng người dùng thấy được.
15. **Module WASM không được link thư viện C.** Crate `cc` (mà `zstd-sys` dùng) **KHÔNG** phát `cargo:rustc-link-lib` cho target `wasm32-unknown-unknown` → toàn bộ hàm C thành import từ module `"env"` mà trình duyệt không có → **module wasm không instantiate được**: tool chết ngay lúc load mà log không nói gì (WebSocket mở nhưng không có byte nào chạy). Dùng crate Rust thuần (vd `ruzstd` thay `zstd-safe`).
    - Kiểm tra sau mỗi lần build wasm: import section của file `.wasm` **không được có** module `"env"`. Script kiểm tra: xem `wasm-tools`/`wasm-objdump`, hoặc đọc trực tiếp import section (byte 2 của file wasm).
    - `wasm-bindgen` của module Rust phải **khớp phiên bản** với CLI mà `wasm-pack` dùng, nếu không glue sinh ra sẽ hỏng (thiếu import, file `_bg.js` không được tạo). Xem `Cargo.lock` của module `iron_rdp` (0.2.114) và dùng đúng phiên bản đó cho module mới.
16. **WebSocket từ WASM phải chờ `open` mới gửi được.** `new WebSocket(url)` trả về ở trạng thái `CONNECTING`; gọi `send()` ngay sẽ ném lỗi `InvalidStateError` và message **không bao giờ tới đích**. Phải xếp hàng đợi message rồi gửi trong callback `onopen`.
17. **Kênh LAN direct của UltraViewer: daemon phải làm lớp mã hoá.** Trình duyệt không mở được socket lắng nghe → daemon mở listener TCP và **giải mã/ mã hoá khung AES-256-CBC** (`LE32(len)+IV(16)+ciphertext`, khoá = `MD5(key)` chép `0..16` và `15..31` — lần chồng byte 15). Nhờ vậy phía WASM chỉ thấy byte thô giống kênh relay, chuyển đường chỉ là đổi số kênh.
    - **Thứ tự sự kiện quan trọng:** máy đối tác có thể kết nối thẳng vào listener **trước khi** ta nhận được kết quả tra cứu → phải **giữ kết nối** và chỉ gửi login khi đã biết địa chỉ LAN dự kiến (suy ra từ lệnh tra cứu), nếu không sẽ từ chối oan.
    - Khi chuyển đường sang direct, **bộ đệm khung hình phải reset** (kênh mới có chuỗi số khung riêng).
    - Đối chiếu vector mã hoá bằng `openssl enc -aes-256-cbc` (xem `bl_ultraviewer_direct_test.go`) để chắc chắn khớp client gốc.
18. **Ưu tiên `let` thay vì `const`.** Khi khai báo biến trong JS/Vue, hãy dùng `let` làm mặc định; chỉ dùng `const` khi giá trị thực sự không bao giờ được gán lại sau khi khởi tạo. Tránh khai báo `const` cho biến sau đó phải gán lại hoặc biến có thể thay đổi.
19. **Component dùng chung không được chứa logic đặc thù.** `TMTextEditor` và mọi component dùng chung khác chỉ được biết **hợp đồng generic**; logic riêng của từng ngôn ngữ/tool phải nằm trong module riêng và được **inject** vào (registry + dynamic component + slot). Đây là luật chống nợ kỹ thuật, áp dụng cho cả editor lẫn toàn app:
    - **Editor — chuẩn bắt buộc:** logic riêng của ngôn ngữ đặt dưới `src/monarch/<language>/` và đăng ký tại `src/monarch/TMLanguageFeatureRegistry.js` (`languages`, `footerControls`, `getActions`, `preview.transform`). Tham chiếu mẫu: `src/monarch/json/` (`TMJSONUtils.js`, `TMJSONActions.js`, `TMJSONFooterControls.vue`, `index.js`). Hàm biến đổi dữ liệu phải là hàm thuần, tách khỏi Vue/Monaco.
    - **Cấm trong `TMTextEditor.vue`:** `if (language === "json"/"pgsql"/...)`, điều kiện theo tên tool, state/label/menu/checkbox riêng của một ngôn ngữ. Thêm ngôn ngữ mới = thêm feature module + đăng ký, **không sửa `TMTextEditor`**.
    - **Toàn app:** component chung (`src/components/`), mixin, store, worker, common util **không** được biết nghiệp vụ của một tool cụ thể. Logic riêng đặt ở `views/tools/<Tool>/`, module `src/common/<domain>/`, adapter/registry hoặc qua slot/props do tool truyền vào; backend bám mẫu `TMDLBase`/`TMBLBase`/`TMCollection`.
    - **Điều kiện review (bắt buộc):** `grep` component dùng chung không thấy literal tên ngôn ngữ/tool; thêm một ngôn ngữ/tool mới không phải sửa file dùng chung; phần xử lý dữ liệu test được độc lập. Không đạt → refactor trước khi merge, **không** thêm `if` tạm hay copy-paste để "chạy được đã".
20. **DuckDB CLI phải tương thích CPU của máy đích.** Daemon **KHÔNG nhúng** DuckDB CLI vào binary (nhúng làm binary phình ~35–59 MB mỗi platform) — spawn CLI tìm qua PATH hoặc biến môi trường `TM_DUCKDB_CLI`. Từ **DuckDB 2.0.0**, binary CLI chính thức cho linux/windows amd64 được build với `-march=x86-64-v3` (**cần AVX2 + BMI2 + FMA**). Máy không có AVX2 (Intel Pentium Silver N6005/J5005, Xeon E5 v1/v2, VM với CPU model cũ) → CLI crash bằng **SIGILL** ngay lúc khởi động, không có stderr để đọc, user thấy `signal: illegal instruction (core dumped)`. Xem https://github.com/duckdb/duckdb/issues/27691
    - **Vì vậy `scripts/fetch/fetch_duckdb_cli.sh` ghim version `v1.5.6`** (bản cuối nhánh 1.x, baseline x86-64-v2 → chạy được trên mọi CPU phổ thông). **KHÔNG** đổi sang "latest release" — sẽ âm thầm làm hỏng toàn bộ máy CPU cũ. Cài đúng bản này vào PATH của server.
    - Backend đã có chốt an toàn: `dl_duckdb_session.go` probe CLI (`--version`) và nhận diện SIGILL → trả về thông điệp tiếng Việt rõ ràng thay vì lỗi thô. **Đừng bỏ probe này.**
    - Nâng version lên 2.x chỉ khi chắc chắn mọi máy đích đều có AVX2 (hoặc upstream đã hạ baseline).
21. **WASM đã build có thể lấy lại từ binary release, không cần toolchain.** `src_wasm/pkg/` gitignored (~26 MB) nên clone mới không có; build lại thì cài Rust + wasm-pack + .NET SDK + trunk (rất nặng). Nhưng daemon release nhúng `dist/` qua `//go:embed all:dist` → dùng `scripts/utils/extract_wasm_from_binary.sh <binary>` để trích ra `src_wasm/pkg/` (khớp 100% bản release, không cần mạng/toolchain). Nền tảng là `scripts/utils/extract_go_embed.go` (Go standard library `debug/elf`/`debug/macho`/`debug/pe` + `archive/tar`/`archive/zip` nên chạy được trên macOS/Linux/Windows, không cần `readelf`/`tar`/`unzip`/Python; chỉ đọc cấu trúc `embed.FS`: `FS{files *[]file}`, `file{name, data string, hash[16]}` — stride **48** byte, `data` là `string` 16 byte chứ không phải `[]byte` 24 byte).
22. **Đọc bảng tính cho DuckDB: `rusty_sheet` + chia lô, KHÔNG dùng thư viện Go.** Tool DuckDB Query nạp `.xlsx/.ods` bằng extension `rusty_sheet` (nhúng sẵn, xem `internal/database/duckdb/dl_duckdb_spreadsheet.go`), convert từng sheet sang parquet tạm rồi `CREATE VIEW` trên parquet đó. `.csv` đọc thẳng bằng `read_csv_auto`, `.xls` vẫn dùng `xlrd-go`.
    - **Tuyệt đối không quay lại `go-ods`/`excelize`.** Chúng nạp TOÀN BỘ bảng tính vào RAM (ODS 1 triệu dòng × 10 cột ≈ **8,4 GB RSS**, 25 s) và — bug gốc của tool — coi dòng sentinel cuối sheet của LibreOffice/Excel (`table:number-rows-repeated="1048576"` + ô `<text:p/>`) là dòng có dữ liệu → nở ra 1.048.576 dòng × 1024 cột ⇒ tràn RAM, treo máy user (3 sheet × 1000 dòng là đủ chết). Test hồi quy: `dl_duckdb_spreadsheet_test.go` (`TestSpreadsheetSentinelNotExpanded`, `TestSpreadsheetBandsKeepRowsAfterBlank`).
    - **Luôn đọc theo lô dòng, không "một phát".** Extension materialize cả `range` trong RAM (~115 byte/ô) nên đọc nguyên sheet lớn sẽ ngốn GB. Đọc `range='A2:J888889'`, `'A888890:J1777778'`, … mỗi lô tối đa `spreadsheetBandCellBudget` (~8 triệu ô ≈ 900 MB) rồi ghép bằng `read_parquet([...])`. Đo thật (sheet 1 triệu dòng × 30 cột): chia 4 lô → 30 s / **688 MB**, đọc 1 lượt → 11 s / **2.066 MB**. Máy yếu là ưu tiên, đổi lại chậm hơn là có chủ ý.
    - **`skip_empty_rows=true` là bắt buộc**; đọc `header=false` + `TRY_CAST("A" AS <type>) AS "<tên>"` theo vị trí (không phụ thuộc header trùng/rỗng).
    - **Chỉ dừng khi gặp lô RỖNG**, không dừng khi `count < bandRows`: `skip_empty_rows` bỏ dòng trống GIỮA sheet nên lô không đầy ≠ đã hết dữ liệu (dừng sớm sẽ mất dòng). Giá phải trả là đúng một lần đọc dư ở cuối mỗi sheet (~6–13 s vì calamine phải quét hết mới biết rỗng). Đừng "tối ưu" chỗ này.
    - Nếu một lô vẫn hết bộ nhớ, ngân sách ô giảm một nửa và đọc lại từ lô 1 (sàn `spreadsheetMinBandCells`), rồi trả thông điệp tiếng Việt dễ hiểu. `isLikelyOutOfMemory` cố ý KHÔNG coi "panicked" là OOM.
    - **Tên file extension là load-bearing:** DuckDB suy ra hàm init từ tên file (`rusty_sheet_init_c_api`) → phải stage ra đúng tên `rusty_sheet.duckdb_extension` và `LOAD '<đường dẫn tuyệt đối>'`. File binary gitignored; clone mới chạy `scripts/fetch/fetch_duckdb_extensions.sh` (ghim `DUCKDB_EXT_VERSION=v0.4.2`, load được cả CLI 1.5.6 và 2.0.0).
    - Đo tham chiếu (macOS arm64, CLI v1.5.6): ODS sentinel 3×1000 dòng → 0,34 s / **84 MB**; ODS 1M×10 → 13 s / 590 MB; XLSX 1M×10 → 11 s / 629 MB; ODS 1M×30 → 49 s / 726 MB; CSV 1M → 0,15 s / 199 MB.
23. **CSS trong template/preview: chỉ style đúng phần được yêu cầu, mọi giá trị khác lấy từ CSS variable của app.** File mẫu trong `src/templates/scss/` chỉ được định nghĩa phần được yêu cầu (ví dụ màu gradient của viền/button); KHÔNG thêm rule cho text (`h3`, `p`), padding, font-size, màu nền/chữ, box-shadow… bằng literal. Dùng `var(--padding)`, `var(--padding-large)`, `var(--border-radius)`, `var(--font-size-medium-rare)`, `var(--base-component-height)`, `var(--small-component-height)` (chiều cao 25px của nút/combo small), `var(--bg-main-color)`, `var(--text-primary-color)`, `var(--box-shadow)`, `var(--main-font)`… từ `src/styles/tm_main.scss` (kể cả appVars do `TMMonacoTheme.js` inject). Ngoài việc đọc `tm_main.scss` để lấy CSS variable, **luôn đọc `src/styles/tm_icon.scss` và dùng các class icon có sẵn ở đó** (icon sprite qua `mask-image`) cho mọi nút/thao tác — KHÔNG tự vẽ icon hay kéo thư viện icon khác; xem bảng icon trong file đó để chọn class phù hợp. Ưu tiên nút icon (`iconClass` của `TMButton` / `TMUpload`) kèm tooltip cho các thao tác như copy, tải xuống, làm mới/thực hiện. Chỉ giữ literal cho giá trị thuộc bản chất hiệu ứng (màu `--*-from`/`--*-to`, độ dày nét). Riêng các chỗ xem Markdown thì dùng component chung `src/common/markdown/TMMarkdownViewer.vue` (tool Văn bản Markdown có wrapper mỏng ở `src/views/tools/blanktext/TMBlankTextMarkdownPreview.vue`), làm theo [markdown-live-preview](https://github.com/tanabe/markdown-live-preview): dùng `marked` + `DOMPurify` rồi nhúng stylesheet bên thứ ba `github-markdown-css` (light/dark theo theme của app) vào phần tử `.markdown-body`; stylesheet này giữ nguyên, không chép lại hay sửa literal. Popup tài liệu API (DuckDB/Automation) cũng dùng viewer này qua flag `renderMarkdown: true` của `TMQuickPreview`, kèm nút copy nguyên Markdown gốc trên header. Vì preview chạy trong `iframe` (document riêng, không kế thừa `:root` của app), phải gọi `injectAppCssVariables()` từ `src/common/TMPreviewUtil.js` để copy CSS custom property từ app vào `:root` của `srcdoc`, đồng thời dùng `MutationObserver` cập nhật lại khi đổi theme — đừng tự viết lại logic copy var ở từng component. Markup mẫu trong `previews/*.html` chỉ chứa element của chính hiệu ứng, không tự sáng tạo layout riêng.

## 4. Chọn việc làm

Ưu tiên: hạ tầng/refactor an toàn → tool có giá trị sử dụng cao → long tail.

0. **Đọc README + `docs/`** trước để nắm vòng đời build.
1. **Mở app (`npm run dev`)** xem sidebar: tool Automation là route riêng (`type: "automation"`); các nhóm group: API, QRCode, Database, RemoteDesktop, Text, JSON, SampleCode, Image, AI, Miscellaneous.
2. Tool mới nên bám theo nhóm hiện có trong `sidebarConfig`, đặt tên `TM<Thing>.vue` theo chuẩn.
3. Backend: kiểm tra endpoint đã có trong `rt_*.go`; chỉ thêm khi tool thật sự cần agent (cần máy nội bộ / nhạy cảm).
4. Trước khi tối ưu code, hỏi: "việc này có block main thread không?" — nếu có thì tách worker (Luật 13) chứ đừng tối ưu/thêm `await` giả.
5. Không có file roadmap — ghi ý tưởng vào commit message hoặc issue GitHub, không tự tạo `docs/roadmap.md` trừ khi được yêu cầu.

## 5. Trước khi kết thúc task

```sh
# Clone mới / thiếu dependency ngoài source code (1 lệnh, có --fresh để làm lại từ đầu):
./scripts/fetch/fetch_all.sh

# Frontend
npm run dev          # smoke-test tool bị đổi: mở tool, thao tác cơ bản
npm run build        # PHẢI xanh

# Backend (nếu đụng src_backend)
cd src_backend/tm_config && go build ./...
cd ../tm_core_service && go build ./... && go vet ./... && go test ./...   # có 2 test Go hiện có
cd ../tm_app && go build ./...

# WASM (CHỈ khi đụng src_wasm)
./scripts/build/build_wasm.sh                       # build rdp + ultraviewer + dotnet + craft tool
npm run build                                 # build lại vì viteStaticCopy lấy từ pkg/

# Không có toolchain? Lấy wasm từ bản daemon release đã có sẵn (Luật 21):
./scripts/utils/extract_wasm_from_binary.sh ./out/dev-tool-linux-22.0.4
npm run build

# Module WASM viết bằng Rust (CHỈ khi đụng src_wasm/<module>)
cd src_wasm/ultraviewer && cargo test         # 79 test: giao thức + end-to-end với relay giả lập
cd src_wasm/ultraviewer && cargo build --target wasm32-unknown-unknown --lib
```

- **Sau khi build wasm mới, kiểm tra import section** (Luật 15): file `.wasm` không được có import từ module `"env"`. Nếu có, module sẽ không load được trong trình duyệt:
  ```sh
  go run scripts/utils/check_wasm_imports.go src_wasm/pkg/ultraviewer/ultraviewer_client_bg.wasm
  ```
  (Lưu ý: `dotnet/dotnet.native.wasm` là runtime .NET do Microsoft build, import `env` là bình thường — chỉ module Rust của repo mới bị kiểm tra.)

- **Test:** repo CHƯA có framework test frontend; tự kiểm tra thủ công trên `npm run dev`. Với Go, chạy `go test ./...` của module đụng đến (hiện có `dl_group_test.go`, `bl_collection_test.go`). Với module Rust (`src_wasm/ultraviewer`), chạy `cargo test` — phần giao thức viết để test được native, không cần trình duyệt.
- **Module WASM viết bằng Rust phải tách phần giao thức khỏi phần WASM.** `src_wasm/ultraviewer/src/{wire,messages,screen,input,chat,clipboard}.rs` là Rust thuần (test được native); phần gắn với trình duyệt nằm riêng trong `wasm_glue.rs` (`#[cfg(target_arch = "wasm32")]`). Không dùng thread/`std::net` trong module WASM — trình duyệt không có; mọi I/O đi qua WebSocket tới daemon.
- **Đụng Web Worker thì phải verify cả 2 lớp** — `npm run build` xanh KHÔNG đủ:
  1. **Dev server**: `curl http://localhost:<port>/src/<path>/<File>WorkerClient.js` → phải thấy `new URL("...Worker.js?worker_file&type=module", ...)` trong code đã transform. Đây là lỗi #1 ở Luật 13, dev mode lộ ra trước.
  2. **File worker có thật trong `dist/`**: `ls dist/assets/ | grep -i worker` → file phải có prefix `tjs-` + version (Luật 13, naming).
  3. **Chạy thật trong browser**: bundle worker là file IIFE/ESM tự đăng ký listener `message`, nên load nó vào trang test rồi post message trực tiếp là smoke-test nhanh nhất — đây là cách bắt được lỗi `DataCloneError` và lỗi DOM API mà Node không lộ (Node thiếu `OffscreenCanvas`/`createImageBitmap` thật).
  4. **Đo main thread còn phản hồi**: bọc tác vụ bằng `setInterval(ticks++, 16)` rồi đếm tick trong lúc chờ. Nếu tick ≈ 0 → main thread đang block (tức là tác vụ chạy sai chỗ).
- **Maintainability (Luật 19):** trước khi kết thúc, `grep` các file dùng chung vừa sửa xem có literal tên ngôn ngữ/tool hoặc `if` đặc thù không; nếu có, chuyển logic sang feature module/registry hoặc inject qua slot/component.
- Commit nhỏ, rõ ràng, 1 ý/commit. Cập nhật `README.md` / `docs/` nếu hành vi hoặc bước build thay đổi.
- Không commit các file artifact nêu trong Luật 12.

## 6. Agent song song

- Không chạy `npm run build` hay `go build` đồng thời vào cùng cache build (`dist/`, module Go) — chờ nhau, đừng sửa file artifact của nhau.
- Mỗi agent chỉ sửa file mình được giao. File dùng chung (`TMToolConfigs.js`, `TMDialogUtil.js`, `i18n/*`, `internal/router/*`, `go.mod`) sửa tối thiểu, đọc lại trước khi sửa.
- Không build lại wasm nếu không cần (tốn thời gian: Rust/.NET/trunk).
- Dev server: mỗi agent dùng port riêng nếu cần (`npm run dev -- --port 5180`).

## 7. Theo dõi ở đâu

- **Git + GitHub** `tonguyenducmanh/devtools`. Version release theo tag `v<version>` (hiện có `v17.x … v19.x`); `scripts/maintenance/remove_old_tag.sh` dọn tag cũ (giữ danh sách `EXCLUDE_TAGS`).
- **Release binary:** `./build_all.sh` → `out/dev-tool-{mac-arm|linux|window}-<VERSION>` (daemon nhúng frontend), đăng lên GitHub Releases (`window.__env.githubSource.releasesUrl`, mục "Download agent" bên header).
- **Deploy web:** Cloudflare Pages project `devtools` — `./scripts/deploy/deploy_cloudflare.sh` (thủ công, xem Luật 9). KHÔNG bật Git integration trên Cloudflare.
- **Tài liệu:** `README.md` (tổng quan) + `docs/` (AI-ready: architecture, development, contributing).
