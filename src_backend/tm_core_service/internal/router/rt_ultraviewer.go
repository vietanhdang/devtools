package router

import (
	"net/http"
	"tm_core_service/internal/service"
)

// Inject UltraViewer WebSocket proxy route.
// Phần giao thức UltraViewer nằm ở module WASM (src_wasm/ultraviewer), daemon
// chỉ làm trung gian mở TCP + TLS tới relay rồi chuyển byte hai chiều.
func InjectUltraViewerRouter(app *http.ServeMux) {
	app.HandleFunc("GET /ultraviewer/ws", service.HandleUltraViewerWebSocket)
	// Alias có tiền tố /api: vite dev server chuyển tiếp WebSocket nguyên
	// đường dẫn (rewrite không áp dụng cho WS) → trình duyệt gọi
	// "/api/ultraviewer/ws" như agentURL mặc định (origin + "/api").
	app.HandleFunc("GET /api/ultraviewer/ws", service.HandleUltraViewerWebSocket)
}
