# Hướng dẫn phát triển

## Yêu cầu

- **Node.js** ≥ 22 (npm) cho frontend (Vite 8 / rolldown).
- **Go 1.25+** cho backend (3 module dùng `go 1.25.x`; route kiểu method-pattern của Go 1.22+).
- **Không bắt buộc hàng ngày:** Rust + wasm-pack (IronRDP, UltraViewer), .NET 10 SDK (dotnet_wrapper), trunk (PhotoCraft) — chỉ cần khi **build lại wasm**.

## 1. Chạy frontend (dev)

```bash
npm install
npm run dev        # Vite dev server (mặc định port 5173)
```

### 1b. Fetch mọi dependency bằng 1 lệnh (không cần nhớ 4-5 script)

```bash
./scripts/fetch/fetch_all.sh            # npm ci + go mod download (3 module) + clone/cập nhật 2 repo nguồn wasm + DuckDB CLI/ext + cimbar wasm

# Tuỳ chọn (XOÁ SẠCH — kể cả src_wasm/pkg/ — rồi kéo lại từ đầu):
# ./scripts/fetch/fetch_all.sh --fresh
```

Script tự tìm root, chạy idempotent và **tự kiểm tra đầu ra** (báo lỗi nếu thiếu binary DuckDB/clone/cimbar). `--fresh` xoá `node_modules/`, 2 `external_repo/`, toàn bộ `src_wasm/pkg/`, binary DuckDB CLI/extensions — nhưng **giữ** Go module cache, `dist/`, `out/`. Vì `--fresh` xoá cả wasm đã build, sau đó phải chạy `./scripts/build/build_wasm.sh` (hoặc `./scripts/utils/extract_wasm_from_binary.sh <binary release>` nếu không có toolchain) rồi mới `npm run build`. Có thể gọi tự động từ `build_all.sh` với `TM_FETCH_ALL=1 ./build_all.sh`.

Lưu ý dev-only:

- WASM được phục vụ qua **middleware của viteStaticCopy** ở đúng đường dẫn prod:
  `/assets-wasm-<version>/rdp/…`, `/assets-wasm-<version>/ultraviewer/…`, `…/photocraft/manifest.json`, `…/dotnet.js`. Không cần build wasm cho dev **trừ khi** `src_wasm/pkg/*` đang trống (clone mới sẽ trống vì `src_wasm/pkg/` là gitignored — chạy `./scripts/build/build_wasm.sh` một lần).
- Alias: `@` → `src`, `@wasm` → `src_wasm`.
- Agent URL mặc định `http://localhost:7777` (`src/cfg/config.js`). Tool cần agent sẽ lỗi "agent not found" nếu daemon chưa chạy.

## 2. Build frontend

```bash
npm run build
```

- Output: `dist/` (gitignored) — gồm bundle `assets/tjs-*`, `assets/tas-*` (có version) và `assets-wasm-<version>/<tên>/` được copy từ **mọi** folder con của `src_wasm/pkg/`, **giữ nguyên thư mục con** (quan trọng với `snippets/<crate>-<hash>/` do wasm-bindgen sinh ra — file glue import tương đối vào đó).
- `src_wasm/pkg/` là **gitignored** (~58 MB). `vite.config.js` quét động các folder con nên folder nào rỗng thì **cảnh báo và bỏ qua** để build vẫn xanh; dùng `REQUIRE_WASM=1 npm run build` khi build phát hành — lúc đó `pkg/` trống hoặc folder rỗng là **fail ngay**.
- Chạy `npm run dev` sau đó Ctrl-click mở tool bị đổi để smoke-test; rồi `npm run build` để chắc chắn không phá bundle.

## 3. Build backend (Go)

Mỗi module là một Go module riêng:

```bash
cd src_backend/tm_config       && go build ./...
cd ../tm_core_service          && go build ./... && go vet ./... && go test ./...
cd ../tm_app                   && go build ./...
```

Script chính thức:

| Script | Kết quả |
|---|---|
| `scripts/build/build_api.sh` | `out/dev-tool-api-{mac-arm\|linux\|window.exe}` — chỉ API app (không nhúng frontend) |
| `scripts/build/build_daemon.sh` | `out/dev-tool-{mac-arm\|linux\|window}-<VERSION>` — daemon **nhúng frontend** |
| `scripts/build/build_web_for_daemon.sh` | `npm install && npm run build`, rồi copy `dist/` → `src_backend/tm_core_service/internal/web/dist/` (để `go:embed all:dist`) |
| `./build_all.sh` | Cả quy trình: version → (wasm, tùy chọn) → web → api → daemon |

**Thứ tự đúng:** `build_web_for_daemon.sh` PHẢI chạy trước `build_daemon.sh` (nếu không `go:embed` thiếu `dist` và build Go sẽ fail).

## 4. Cấu hình runtime & database

- Config: daemon tìm `config/config.json` hoặc `config.json` đi ngược từ thư mục exe; thiếu thì tự sinh file mặc định cạnh exe. File mẫu: `src_backend/tm_app/cmd/api_app/config.json`. `config.json` bị gitignore.
- Port: API **7777**, Web UI **1403**, Mock API **8888**.
- Database: `dev_tool.db` (SQLite, WAL) cạnh exe; migration idempotent tự chạy lúc khởi động.
- CORS: khi request có `Origin` thì echo đúng origin + `Allow-Credentials: true` (cần cho cookie session đăng nhập); không có `Origin` (curl/same-origin) thì `*`. Path lowercased mặc định (`endpoint_case_sensitive: false`).

### 4b. Đăng nhập (login) khi truy cập daemon

- Bật/tắt bằng `auth_config.enable` trong `config.json`, hoặc trực tiếp trong **Settings → "Đăng nhập & bảo mật"** (lưu ngay vào config, không cần restart).
- Khi bật: mọi API + WebSocket (RDP, UltraViewer) yêu cầu cookie session `tm_session` (HttpOnly, SameSite=Lax, TTL 7 ngày). Session nằm trong memory daemon → restart daemon phải đăng nhập lại.
- Tài khoản mặc định **admin / admin** (seed lúc khởi động khi bảng `tm_auth_user` trống, không bao giờ đè mật khẩu đã đổi). Đổi trong Settings.
- Cookie **không có flag Secure** vì deploy HTTP trong LAN — nếu đặt TLS (reverse proxy) thì nên bật thêm.
- Mock API (port 8888) là listener riêng, không đi qua auth.
- Endpoint: `GET /auth/status`, `POST /auth/login|/logout|/change_credentials|/set_enabled` (response chuẩn `{success, message, data}`).

### 4c. Cache localStorage — setting lưu xuống daemon

- Toàn bộ cache mức **localStorage** (UserSettings + các `*ConfigLayout`, `MonacoTheme`, `PostgreSQLBinPath`, `UltraViewerProfile`, `AgreementAccepted`...) lưu ở daemon (bảng `tm_user_setting`, mỗi key 1 row, value JSON) — đổi máy / xoá cache vẫn giữ nguyên. Cache mức indexedDB (lịch sử tool, OTP...) và session/inMemory **không** đồng bộ.
- Endpoint: `GET /user_setting/get_all`, `POST /user_setting/save {key, value}` (đi qua auth khi login bật).
- FE (`TMCache.js`): mỗi lần `set()` key localStorage tự xếp hàng đẩy xuống daemon (debounce 1s, best-effort — daemon offline thì còn cache local); `applyRemoteCache()` kéo `get_all` về ghi đè local lúc khởi động (backend thắng), gọi từ `TMAppStartup` sau khi có agentURL.
- `agentURL` cũng đồng bộ theo; `TMUtility._resolveAgentURLForPage()` tự sửa host localhost theo host của trang lúc đọc nên mở app từ máy khác bằng IP LAN vẫn gọi đúng daemon.

## 5. Build WASM (chỉ khi cần)

```bash
./scripts/build/build_wasm.sh
```

Script lần lượt build:

1. **IronRDP** → `src_wasm/pkg/rdp/` (wasm-pack `--target web`)
2. **UltraViewer** → `src_wasm/pkg/ultraviewer/` (wasm-pack `--target web`, không cần external repo)
3. **.NET Wrapper** → `src_wasm/pkg/dotnet/` (dotnet publish browser-wasm, copy `_framework`)
4. **PhotoCraft** → `src_wasm/pkg/photocraft/` (trunk build external_repo)

Trong mỗi `build.sh`, source được lấy từ `src_wasm/<tên>/external_repo/` (clone on-demand bởi `scripts/fetch/fetch_wasm_sources.sh`, gitignored) và được `scripts/utils/git_pull_if_repo.sh` cập nhật **về nhánh mặc định** rồi `git pull origin` trước khi build. Sau khi build wasm, **bắt buộc chạy lại `npm run build`** vì viteStaticCopy lấy từ `src_wasm/pkg/`.

> **Nén wasm (các craft tool):** wasm luôn được nén gzip thành `_bg.wasm.gz`; phía app giải nén bằng `DecompressionStream` trước khi gọi `init()`, còn `index.html` (trang chạy độc lập để debug) được patch cùng logic đó. Lý do: Cloudflare Pages/Workers chặn file > 25 MiB/file (PhotoCraft gốc ~27 MB), và nén giúp tải nhanh hơn nhiều. Logic này **dùng chung** ở `scripts/utils/wasm_dist_common.sh` + `scripts/utils/patch_wasm_dist.go` — đừng copy vào từng `build.sh` và đừng xoá bước nén.

### Lấy wasm từ bản release (không cần toolchain)

`src_wasm/pkg/` là gitignored nên clone mới không có. Nếu **không muốn cài** Rust/wasm-pack/.NET/trunk (rất nặng), có thể lấy lại wasm đã build sẵn từ một bản daemon release — binary Go nhúng `dist/` qua `//go:embed all:dist`, đọc thẳng cấu trúc embed.FS ra là được:

```bash
./scripts/utils/extract_wasm_from_binary.sh ./out/dev-tool-linux-22.0.4
./scripts/utils/extract_wasm_from_binary.sh /path/to/dev-tool-linux-22.0.4.tar.gz
```

Script tự suy ra version từ tên file, giải nén archive nếu cần, rồi ghi ra `src_wasm/pkg/<rdp|ultraviewer|dotnet|cimbar|photocraft>/` — **khớp 100%** với bản release đó. Sau đó chạy `npm run build` như bình thường.

Công cụ nền tảng là `scripts/utils/extract_go_embed.go` — viết bằng Go standard library (`debug/elf`/`debug/macho`/`debug/pe`, `archive/tar`/`archive/zip`) nên chạy được trên **macOS, Linux và Windows** (Git Bash/WSL) mà không cần `readelf`, `tar`, `unzip` hay Python; chỉ cần Go (backend đã bắt buộc có). Dùng được với mọi prefix, ví dụ trích cả frontend:

```bash
# Liệt kê các version wasm có trong binary
go run scripts/utils/extract_go_embed.go -list ./out/dev-tool-linux-22.0.4.tar.gz

# Trích cả frontend (index.html, assets/*.js) thay vì chỉ wasm
go run scripts/utils/extract_go_embed.go -out /tmp/frontend -prefix "dist/" \
    ./out/dev-tool-linux-22.0.4.tar.gz
```

Trên Windows không có `sh`, chạy thẳng Go: `go run scripts/utils/extract_go_embed.go -out src_wasm/pkg .\out\dev-tool-window-22.0.4.exe.zip`.

## 6. Version & phát hành

- Version 1 nguồn: biến `VERSION` khi build, hoặc `package.json.version`.
- UI: `vite.config.js` → `import.meta.env.PACKAGE_VERSION` → tên file assets có version.
- BE: `scripts/utils/tm_version.sh` → ldflags `-X tm_config.Version=…` → health check `/` trả `beVersion`.
- Release: tag `v<version>`, `build_all.sh` tạo `out/dev-tool-…-<VERSION>` cho 3 OS rồi **xoá bản thô**, chỉ giữ lại archive: mac/linux → `.tar.gz`, window → `.zip`. Nén do `build_daemon.sh` làm ở bước cuối (`-6` cho tar.gz, `-9` cho zip). Bản thô chỉ bị xoá khi archive đã tạo ra và không rỗng — nén lỗi thì giữ binary lại. Thiếu lệnh `tar`/`zip` thì giữ nguyên bản thô và chỉ cảnh báo, không làm build fail. Header trỏ tới trang releases chung nên đổi định dạng không phải sửa link.
- Dọn tag cũ: `scripts/maintenance/remove_old_tag.sh` (giữ `EXCLUDE_TAGS`, hiện `v16.1.5`).

## 6b. Deploy web lên Cloudflare Pages (thủ công)

Frontend được host ở project Cloudflare Pages **`devtools`** (cấu hình: `wrangler.jsonc`, output `dist/`).

> **KHÔNG bật Git integration cho Cloudflare Pages.** `src_wasm/pkg/` là gitignored nên Pages checkout code sẽ không có wasm → bản deploy hỏng Remote Desktop, .NET Wrapper và 4 tool Craft. Phải build ở máy local rồi đẩy `dist/`.

```bash
npx wrangler login                              # 1 lần

chmod +x ./scripts/deploy/deploy_cloudflare.sh
./scripts/deploy/deploy_cloudflare.sh                  # deploy (dùng wasm đã build sẵn)
./scripts/deploy/deploy_cloudflare.sh --build-wasm     # build lại wasm trước khi deploy
./scripts/deploy/deploy_cloudflare.sh --preview        # bản preview, URL tạm
```

Script: (build wasm nếu `--build-wasm`) → `npm install` → `REQUIRE_WASM=1 npm run build` → kiểm tra `dist/index.html` → `wrangler pages deploy dist --project-name devtools`.

Deploy headless/CI: đặt `CLOUDFLARE_API_TOKEN` (quyền **Cloudflare Pages: Edit**), và `CLOUDFLARE_PROJECT_NAME` nếu deploy sang project khác.

## 7. Debug

- **Frontend:** `npm run dev`; Vue DevTools; console đã có log `TMUtility`.
- **Backend:** `.vscode/launch.json` có sẵn 2 config Go: `Debug tm_tool_api` và `Debug tm_tool_daemon` (F5 với VS Code + Go extension).
- **Agent health:** mở `http://localhost:7777/` trong browser — trả `{success, message, beVersion}`.
- **RDP:** proxy WebSocket `GET /rdp/ws`; kiểm tra log daemon (lipgloss 2 dòng: `time│level│caller`).

## 8. Scripts tiện ích

| Script | Công dụng |
|---|---|
| `scripts/utils/tm_version.sh` | Lấy version + ldflags (source để dùng hàm) |
| `scripts/maintenance/remove_all_db_file.sh` | Dọn các `dev_tool.db` rác |
| `scripts/maintenance/remove_old_tag.sh` | Xoá tag cũ local + remote theo danh sách loại trừ |
| `scripts/fetch/fetch_all.sh` | **Điểm vào duy nhất**: fetch mọi dependency (npm, Go module, repo nguồn wasm, DuckDB CLI/ext, cimbar). `--fresh` = xoá sạch rồi kéo lại |
| `scripts/fetch/fetch_wasm_sources.sh` | Clone external repo về `src_wasm/*/external_repo/` (nếu chưa có) |
| `scripts/fetch/fetch_duckdb_cli.sh` | Tải DuckDB CLI cho 5 platform → `src_backend/.../duckdb/cli/` (không nhúng vào daemon — daemon tìm CLI qua PATH hoặc env `TM_DUCKDB_CLI`) |
| `scripts/utils/extract_wasm_from_binary.sh` | Lấy wasm đã build sẵn từ 1 bản daemon release → `src_wasm/pkg/` (không cần toolchain) |
| `scripts/utils/extract_go_embed.go` | Đọc cấu trúc `embed.FS` trong binary Go (ELF/Mach-O/PE) để trích file ra đĩa — cross-platform, chỉ cần Go |
| `scripts/utils/git_pull_if_repo.sh` | Helper: pull repo nguồn, tự về nhánh mặc định nếu đang detached HEAD |
| `scripts/deploy/deploy_cloudflare.sh` | Deploy thủ công Cloudflare Pages (build wasm + `REQUIRE_WASM=1 npm run build` → `wrangler pages deploy`) |
| `scripts/build-devtools-pi.ps1` | Build daemon linux/arm64 cho Pi 4 từ Windows (wasm + FE + Go, tùy chọn scp) |
| `scripts/build-devtools-server.ps1` | Build daemon linux/amd64 cho server Ubuntu từ Windows + đóng gói Docker (binary + Dockerfile + compose + `data/config.json` login bật sẵn) |

## 9. Deploy server Ubuntu bằng Docker

Trên máy Windows:

```powershell
.\scripts\build-devtools-server.ps1              # build + đóng gói vào out\dev-tool-docker\
.\scripts\build-devtools-server.ps1 -ServerUser ubuntu -ServerIp <ip>   # build + scp luôn
```

Trên server (đã cài Docker):

```bash
cd ~/devtool-docker
docker compose up -d --build
```

- Web UI: `http://<server-ip>:1403`, API: `http://<server-ip>:7777`.
- Đăng nhập mặc định **admin / admin** — đổi ngay trong Settings sau khi vào (server public thì bắt buộc).
- `data/` (mount vào `/app/config`) giữ `config.json` + `dev_tool.db` — persist qua các lần `docker compose up --build` lại. Nâng cấp: build binary mới, copy đè, chạy lại compose.
