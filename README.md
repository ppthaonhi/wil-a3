# RMIT Global Mobility

[Mở website trên GitHub Pages](https://ppthaonhi.github.io/wil-a3/)

GitHub Pages phục vụ giao diện trong thư mục `docs`. Dashboard, lịch, checklist và xuất lịch trình chạy trong trình duyệt. AI và tính năng gửi đề xuất câu hỏi sử dụng máy chủ Node.js bên dưới. Nhân viên gửi yêu cầu hỗ trợ qua Service Connect / People Support.

## Chạy trên máy

Mở Terminal tại thư mục chứa `README.md` và `server.mjs`. Dùng Node.js 24 chạy lệnh sau.

```bash
node server.mjs
```

Mở `http://localhost:3000`. Bạn có thể dùng Dashboard, lịch, checklist và tạo lịch trình ngay. Để nhận hướng dẫn từ model, chọn một cách cấu hình AI bên dưới. Để bật tính năng gửi đề xuất câu hỏi qua email, đặt `RESEND_API_KEY` và `CONSULTATION_FROM` trên máy chủ rồi khởi động lại.

## Lịch trình cá nhân trên Plan with AI

Người dùng chọn thủ tục, chọn người cần chuẩn bị hồ sơ, rồi đặt ngày và thêm công việc nếu cần. Nút Quay lại giữ các lựa chọn trước đó. Trang lập lịch nhắc cho từng việc đã chọn. Người dùng có thể đổi ngày, thêm việc riêng, đánh dấu hoàn tất, lưu vào Dashboard hoặc tải lịch (.ics) và bảng Excel (.xlsx). Lịch nhắc do người dùng điều chỉnh. Hạn nộp hồ sơ theo email của Global Mobility.

Trang gửi `POST /api/planner/answer` với `mode: "timeline"`, ngôn ngữ, mục tiêu, người đi cùng, mốc thời gian cùng mã và ngày của các bước trong hướng dẫn. Máy chủ lấy nội dung tương ứng từ danh mục song ngữ, rồi yêu cầu model viết hướng dẫn cho từng bước. Ngày nhắc và tiến độ do ứng dụng quản lý. Tên việc riêng được lưu trong trình duyệt. Khi dịch vụ AI gián đoạn, lịch và hai định dạng xuất vẫn dùng được với hướng dẫn có sẵn.

Trang khách gửi yêu cầu đến `POST /api/planner/answer` trên cùng tên miền với trang web. Khi triển khai, chạy `node server.mjs` bằng Node.js 24 và trỏ tên miền vào cổng của tiến trình này (mặc định 3000). Nếu trang mở được nhưng yêu cầu tạo kế hoạch trả về HTTP 404 hoặc 405, kiểm tra máy chủ đang phục vụ cổng đó. Trước khi thay tiến trình đang gửi mail, cấu hình lại các biến môi trường của dịch vụ mail trên tiến trình mới.

## Dùng NVIDIA Nemotron qua OpenRouter

Tạo khóa trong OpenRouter rồi lưu vào Secrets của backend dưới tên `OPENROUTER_API_KEY`. Khởi động lại máy chủ để nhận khóa. Khi có khóa này, backend tự chọn `nvidia/nemotron-3.5-super-vl:free`. Nếu đã đặt biến `PLANNER_PROVIDER` cho model khác, đổi giá trị thành `openrouter`. [Tạo khóa OpenRouter](https://openrouter.ai/settings/keys)

Backend gửi các lựa chọn và hướng dẫn của từng bước tới OpenRouter. Phiên bản miễn phí có hạn mức và phụ thuộc vào năng lực phục vụ tại thời điểm hỏi. [Model trên OpenRouter](https://openrouter.ai/nvidia/nemotron-3.5-super-vl:free)

Khách bấm **Xem kế hoạch của tôi** để xem lịch và hướng dẫn theo lựa chọn của mình. Người quản trị cấu hình khóa một lần trên máy chủ. 

## Dùng Gemini Flash cho tiếng Anh và tiếng Việt

Trong [Google AI Studio](https://aistudio.google.com/apikey), tạo một API key cho project của bạn. Trong phần Secrets của máy chủ, đặt tên khoá là `GEMINI_API_KEY` và gắn nó làm biến môi trường cùng tên cho backend. Khởi động lại backend sau khi lưu. Backend tự chọn `gemini-flash-latest` khi có khoá này và chưa chỉ định nhà cung cấp khác. Bạn có thể đặt `PLANNER_PROVIDER=gemini` và `GEMINI_MODEL` để chọn rõ phiên bản.

Chế độ này gửi các lựa chọn và hướng dẫn của từng bước tới Google. Kiểm tra quyền sử dụng, điều khoản và hạn mức của project nếu dùng với dữ liệu nhân viên thật. [Tài liệu Gemini API](https://ai.google.dev/gemini-api/docs/text-generation)

## Chạy model trên máy chủ

Dùng Node.js 24 trên Linux và chạy từ thư mục chứa `server.mjs`. Lệnh tải model cần Internet và khoảng 2,84 GB dung lượng cho tệp trọng số. Script kiểm tra SHA-256 trước khi dùng. Tệp giấy phép của NVIDIA nằm trong thư mục `models`.

```bash
npm ci --prefix planner-ai --ignore-scripts
bash planner-ai/setup-model.sh
node server.mjs
```

Mở `/?page=plan` trên máy chủ này. Bản mặc định dùng NVIDIA Nemotron 3 Nano 4B và chạy được bằng CPU. Các bước được xử lý trên máy chủ của website. [Model do NVIDIA phát hành](https://huggingface.co/nvidia/NVIDIA-Nemotron-3-Nano-4B-GGUF)

## Dùng NVIDIA API

Lưu khóa NVIDIA Build vào biến môi trường `NVIDIA_API_KEY` của backend, rồi khởi động lại máy chủ. Nếu đây là khóa duy nhất, web tự chọn `nvidia/nemotron-3.5-super-vl-120b-a12b`. Nếu đã cấu hình nhiều nhà cung cấp, đặt `PLANNER_PROVIDER=nvidia-api` để chọn NVIDIA. Chế độ này gửi các lựa chọn và hướng dẫn liên quan đến NVIDIA. Giới hạn sử dụng tùy tài khoản và model. [Danh mục API của NVIDIA](https://integrate.api.nvidia.com/v1/models)

Ví dụ với Bash, nhập key khi terminal hỏi. Bước này thay cho việc tải model về máy chủ.

```bash
read -rsp 'NVIDIA API key: ' NVIDIA_API_KEY
echo
export NVIDIA_API_KEY
export PLANNER_PROVIDER=nvidia-api
node server.mjs
```

Giữ các biến cấu hình email hiện có khi triển khai lại website. Với triển khai có khóa chung, phục vụ giao diện và endpoint AI trên cùng tên miền HTTPS.
