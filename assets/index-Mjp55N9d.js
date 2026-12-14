import{c as m,j as e}from"./index-DoBmN4pR.js";import{r as h,L as o}from"./vendor-BY17Xzxx.js";import{Q as p}from"./qr-code-BjjFGVVK.js";import{B as g}from"./bot-DNxtlH4J.js";import{C as u}from"./cpu-DrZ2IosD.js";import{C as v}from"./cloud-B2fwIo7S.js";import{A as l}from"./arrow-right-BTzrzrAK.js";import{C as x}from"./check-DBGYKx7N.js";import{C as _}from"./copy-EUiBkMU6.js";import"./state-RuPjS6by.js";import"./aws-DvbiJLxI.js";/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=m("FileCode",[["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z",key:"1mlx9k"}]]);/**
 * @license lucide-react v0.408.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=m("Rocket",[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]]),N="_page_1rvno_3",j="_hero_1rvno_10",S="_heroTitle_1rvno_18",C="_heroLead_1rvno_31",I="_docsLayout_1rvno_39",T="_sidebar_1rvno_48",A="_sidebarTitle_1rvno_57",f="_sidebarMenu_1rvno_68",D="_sidebarItem_1rvno_77",L="_activeItem_1rvno_99",P="_contentArea_1rvno_106",M="_docHeader_1rvno_114",R="_docBadge_1rvno_120",H="_docTitle_1rvno_133",K="_docDesc_1rvno_140",q="_codeSection_1rvno_147",Q="_codeHeader_1rvno_151",E="_codeBox_1rvno_163",V="_callout_1rvno_175",B="_stepList_1rvno_186",z="_stepItem_1rvno_193",w="_stepNum_1rvno_198",O="_stepText_1rvno_211",t={page:N,hero:j,heroTitle:S,heroLead:C,docsLayout:I,sidebar:T,sidebarTitle:A,sidebarMenu:f,sidebarItem:D,activeItem:L,contentArea:P,docHeader:M,docBadge:R,docTitle:H,docDesc:K,codeSection:q,codeHeader:Q,codeBox:E,callout:V,stepList:B,stepItem:z,stepNum:w,stepText:O},W={quickstart:{id:"quickstart",icon:b,title:"Khởi động Nhanh trong 3 Phút (Quick Start)",badge:"Getting Started",description:"Hướng dẫn cài đặt môi trường phát triển và khởi chạy một ứng dụng mẫu của SYNEXAN trên máy tính cục bộ của bạn.",steps:[{title:"1. Kiểm tra yêu cầu môi trường",desc:"Đảm bảo máy của bạn đã cài đặt Node.js 20+ (hoặc Python 3.11+) và Docker Desktop."},{title:"2. Khởi tạo dự án bằng CLI",desc:"Sử dụng lệnh npx create-synexan-app để tải cấu trúc thư mục chuẩn Clean Architecture."},{title:"3. Cấu hình biến môi trường",desc:"Sao chép tệp .env.example thành .env và điền các khóa API cần thiết."}],codeSnippet:`# 1. Khởi tạo dự án mẫu
npx create-synexan-app my-saas-platform --template fullstack-vietqr

# 2. Di chuyển vào thư mục và cài đặt dependencies
cd my-saas-platform
npm install

# 3. Khởi chạy môi trường Dev
npm run dev`,codeLang:"bash",callout:"💡 Mẹo: Toàn bộ các template của SYNEXAN đều được cấu hình sẵn ESLint, Prettier và TypeScript strict mode giúp phát hiện lỗi sớm khi gõ code."},vietqr:{id:"vietqr",icon:p,title:"Tích hợp VietQR Động & Webhook Ngân hàng NAPAS",badge:"Payment & Fintech",description:"Cách tạo mã VietQR động theo chuẩn EMVCo của NAPAS 247 và thiết lập Webhook lắng nghe giao dịch chuyển khoản tự động gạch nợ trong 2 giây.",steps:[{title:"1. Đăng ký thông tin tài khoản thụ hưởng",desc:"Cung cấp mã ngân hàng (BIN code) và số tài khoản doanh nghiệp."},{title:"2. Gọi API tạo mã VietQR theo mã đơn hàng",desc:"Hệ thống sinh chuỗi QR chứa nội dung chuyển khoản độc nhất (Ví dụ: SYN12345)."},{title:"3. Thiết lập Webhook nhận IPN thông báo",desc:"Khi khách chuyển tiền, máy chủ nhận Webhook xác thực chữ ký số HMAC-SHA256 và tự động cập nhật đơn hàng thành PAID."}],codeSnippet:`import { VietQRClient } from '@synexan/vietqr-sdk';

const vietqr = new VietQRClient({
  apiKey: process.env.SYNEXAN_VIETQR_KEY,
  bankBin: '970422', // MBBank
  accountNo: '0987654321',
});

// Sinh mã QR động cho đơn hàng
const qrData = await vietqr.generateOrderQR({
  orderId: 'ORD-98214',
  amount: 450000,
  memo: 'SYN98214',
});

console.log('QR Image URL:', qrData.qrImageUrl);`,codeLang:"typescript",callout:"🔒 Bảo mật: Luôn xác minh chữ ký HMAC gửi kèm trong Webhook Header để đảm bảo request thực sự được gửi từ cổng thanh toán, ngăn chặn tấn công giả mạo giao dịch."},"ai-sdk":{id:"ai-sdk",icon:g,title:"Cấu hình AI Agent SDK & Vector RAG (Qdrant)",badge:"AI & Machine Learning",description:"Hướng dẫn nạp dữ liệu Catalog / PDF vào cơ sở dữ liệu Vector và định tuyến mô hình thông minh (Model Router) giữa GPT-4o và Local Llama-3.",steps:[{title:"1. Khởi tạo cụm Vector DB Qdrant",desc:"Triển khai Qdrant qua Docker và tạo Collection chứa vector embeddings."},{title:"2. Nạp tài liệu tri thức nội bộ",desc:"Sử dụng SDK để tự động cắt nhỏ văn bản (Chunking) và tạo embeddings đa ngữ tiếng Việt."},{title:"3. Kích hoạt Agent với System Prompt & Tools",desc:"Gắn công cụ tra cứu tồn kho và tạo mã thanh toán VietQR cho Chatbot CSKH."}],codeSnippet:`import { SynexanAgent, QdrantVectorStore } from '@synexan/ai-sdk';

const agent = new SynexanAgent({
  modelRouter: {
    primary: 'openai/gpt-4o',
    fallback: 'local/llama-3-8b-instruct',
  },
  vectorStore: new QdrantVectorStore({
    collectionName: 'company_knowledge',
    url: process.env.QDRANT_URL,
  }),
});

// Truy vấn câu hỏi khách hàng với ngữ cảnh dữ liệu nội bộ
const response = await agent.chat({
  userId: 'user_102',
  message: 'Chính sách đổi trả sản phẩm trong vòng bao nhiêu ngày?',
});`,codeLang:"typescript",callout:"🧠 Tối ưu chi phí: Model Router của SYNEXAN tự động chuyển các câu hỏi đơn giản sang mô hình mã nguồn mở Local LLM để tiết kiệm đến 80% chi phí gọi API OpenAI."},matter:{id:"matter",icon:u,title:"Lập trình Giao thức Matter IoT & BLE Commissioning",badge:"Smart Home & Matter",description:"Tài liệu hướng dẫn phát triển ứng dụng di động Flutter ghép nối và điều khiển thiết bị thông minh đạt chứng chỉ CSA Matter Protocol.",steps:[{title:"1. Quét mã QR Matter trên thiết bị",desc:"Ứng dụng di động đọc mã QR để lấy thông tin Vendor ID (VID) và Product ID (PID)."},{title:"2. Xác thực chứng chỉ DAC qua BLE",desc:"Thực hiện bắt tay mã hóa PASE (Passcode-Authenticated Session Establishment)."},{title:"3. Ghép nối thiết bị vào mạng Thread / Wi-Fi",desc:"Cung cấp thông tin mạng gia đình để thiết bị trực tiếp kết nối đám mây."}],codeSnippet:`import 'package:matter_flutter_sdk/matter_flutter_sdk.dart';

final matterClient = MatterClient();

// Quét mã QR và tiến hành ghép nối thiết bị qua BLE
Future<void> commissionDevice(String qrPayload) async {
  final device = await matterClient.commissionWithPayload(
    payload: qrPayload,
    wifiSsid: 'MyHome_WiFi',
    wifiPassword: 'secure_password_123',
  );

  print('Ghép nối thành công thiết bị Node ID: \${device.nodeId}');
}`,codeLang:"dart",callout:"🌐 Khả năng tương thích: Thiết bị đạt chuẩn Matter có thể điều khiển đồng thời từ ứng dụng SYNEXAN, Apple HomeKit, Google Home và Amazon Alexa mà không cần cài thêm plugin độc quyền."},devops:{id:"devops",icon:v,title:"Triển khai Docker & Kubernetes Production",badge:"Cloud & Infrastructure",description:"Mẫu tệp tin Dockerfile đa tầng và Kubernetes Manifests để triển khai hệ thống lên AWS EKS, GCP GKE hoặc máy chủ VPS Ubuntu riêng.",steps:[{title:"1. Build Docker Image đa tầng (Multi-stage)",desc:"Tối ưu dung lượng Image từ 1.2GB xuống dưới 120MB."},{title:"2. Cấu hình Ingress & SSL Let’s Encrypt",desc:"Tự động gia hạn chứng chỉ bảo mật HTTPS."},{title:"3. Thiết lập Horizontal Pod Autoscaler (HPA)",desc:"Tự động tăng giảm số lượng Pod khi CPU vượt quá 70%."}],codeSnippet:`# Dockerfile đa tầng tối ưu cho Next.js / Node.js
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
EXPOSE 3000
CMD ["node", "dist/server.js"]`,codeLang:"dockerfile",callout:"🚀 Uptime 99.99%: Luôn cấu hình livenessProbe và readinessProbe trong Kubernetes Pod để hệ thống tự động khởi động lại nếu dịch vụ bị treo."}};function ie(){const[i,c]=h.useState("quickstart"),[s,a]=h.useState(!1),n=W[i],k=()=>{navigator.clipboard.writeText(n.codeSnippet),a(!0),setTimeout(()=>a(!1),2e3)};return e.jsxs("div",{className:t.page,children:[e.jsx("section",{className:t.hero,children:e.jsxs("div",{className:"container",children:[e.jsxs("h1",{className:t.heroTitle,children:["Tài liệu Kỹ thuật & ",e.jsx("em",{children:"Hướng dẫn Tự triển khai."})]}),e.jsx("p",{className:t.heroLead,children:"Tra cứu tài liệu API, hướng dẫn tích hợp SDK và cấu hình hạ tầng dành cho Lập trình viên và Kiến trúc sư giải pháp."})]})}),e.jsx("div",{className:"container",children:e.jsxs("div",{className:t.docsLayout,children:[e.jsxs("aside",{className:t.sidebar,children:[e.jsx("div",{className:t.sidebarTitle,children:"CHỦ ĐỀ TÀI LIỆU"}),e.jsxs("ul",{className:t.sidebarMenu,children:[e.jsx("li",{children:e.jsxs("button",{type:"button",className:`${t.sidebarItem} ${i==="quickstart"?t.activeItem:""}`,onClick:()=>c("quickstart"),children:[e.jsx(b,{size:18})," Khởi động Nhanh"]})}),e.jsx("li",{children:e.jsxs("button",{type:"button",className:`${t.sidebarItem} ${i==="vietqr"?t.activeItem:""}`,onClick:()=>c("vietqr"),children:[e.jsx(p,{size:18})," Cổng VietQR & Webhook"]})}),e.jsx("li",{children:e.jsxs("button",{type:"button",className:`${t.sidebarItem} ${i==="ai-sdk"?t.activeItem:""}`,onClick:()=>c("ai-sdk"),children:[e.jsx(g,{size:18})," AI Agent SDK & Vector"]})}),e.jsx("li",{children:e.jsxs("button",{type:"button",className:`${t.sidebarItem} ${i==="matter"?t.activeItem:""}`,onClick:()=>c("matter"),children:[e.jsx(u,{size:18})," Matter IoT Developer"]})}),e.jsx("li",{children:e.jsxs("button",{type:"button",className:`${t.sidebarItem} ${i==="devops"?t.activeItem:""}`,onClick:()=>c("devops"),children:[e.jsx(v,{size:18})," Docker & Kubernetes"]})})]}),e.jsxs("div",{style:{marginTop:"2rem",padding:"1rem",background:"#f8fafc",borderRadius:"0.75rem",border:"1px solid #e1ebf4",fontSize:"0.8rem",color:"#486581"},children:[e.jsx("strong",{children:"Cần hỗ trợ kỹ thuật?"}),e.jsx("div",{style:{marginTop:"0.35rem"},children:"Đội ngũ Tech Leads của chúng tôi luôn sẵn sàng hỗ trợ bạn."}),e.jsxs(o,{to:"/contact",style:{display:"inline-flex",alignItems:"center",gap:"0.25rem",marginTop:"0.5rem",color:"#006c4b",fontWeight:700},children:["Hỗ trợ 1-1 ",e.jsx(l,{size:12})]})]})]}),e.jsxs("main",{className:t.contentArea,children:[e.jsxs("div",{className:t.docHeader,children:[e.jsxs("span",{className:t.docBadge,children:[e.jsx(y,{size:14})," ",n.badge]}),e.jsx("h2",{className:t.docTitle,children:n.title}),e.jsx("p",{className:t.docDesc,children:n.description})]}),e.jsx("div",{className:t.stepList,children:n.steps.map((r,d)=>e.jsxs("div",{className:t.stepItem,children:[e.jsx("div",{className:t.stepNum,children:d+1}),e.jsxs("div",{className:t.stepText,children:[e.jsx("h4",{children:r.title}),e.jsx("p",{children:r.desc})]})]},d))}),e.jsxs("div",{className:t.codeSection,children:[e.jsxs("div",{className:t.codeHeader,children:[e.jsxs("span",{children:["VÍ DỤ MÃ NGUỒN (",n.codeLang.toUpperCase(),")"]}),e.jsxs("button",{type:"button",onClick:k,style:{background:"transparent",border:"none",color:"#c4d7e8",cursor:"pointer",display:"flex",alignItems:"center",gap:"0.35rem",fontSize:"0.76rem"},children:[s?e.jsx(x,{size:14,style:{color:"#32d399"}}):e.jsx(_,{size:14}),s?"Đã sao chép":"Sao chép mã"]})]}),e.jsx("pre",{className:t.codeBox,children:e.jsx("code",{children:n.codeSnippet})})]}),e.jsx("div",{className:t.callout,children:n.callout}),e.jsxs("div",{style:{marginTop:"3rem",paddingTop:"1.5rem",borderTop:"1px solid #edf2f7",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"1rem"},children:[e.jsx(o,{to:"/resources/marketplace",className:"btn btn-outline",children:"Xem các Dự án mẫu trong Marketplace"}),e.jsxs(o,{to:"/contact",className:"btn btn-primary",style:{background:"#001a41",borderColor:"#001a41"},children:["Yêu cầu Hỗ trợ Triển khai ",e.jsx(l,{size:16})]})]})]})]})})]})}export{ie as default};
