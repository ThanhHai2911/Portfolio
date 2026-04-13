import { jsx, jsxs } from "react/jsx-runtime";
import { L as Layout } from "./Layout-BXefwRLT.js";
import { Zap, Users } from "lucide-react";
import { useState } from "react";
import "@tanstack/react-router";
const projects = [{
  title: "Đố Vui — Ứng dụng Quiz",
  desc: "Ứng dụng quiz thời gian thực sử dụng Flutter & Firebase. Hiện đang trong giai đoạn thử nghiệm trên Google Play.",
  tags: ["Flutter", "Firebase", "BLoC"],
  icon: Zap,
  color: "bg-blue-100",
  highlights: ["Kiến trúc BLoC dễ mở rộng", "Cập nhật câu hỏi real-time", "Xác thực người dùng & bảng xếp hạng", "Tối ưu hiệu năng ứng dụng"],
  images: ["/images/batdau.png", "/images/trangchu.png", "/images/theloai.png", "/images/bxh.png", "/images/phongcho.png", "/images/manchoi.png", "/images/cauhoi.png", "/images/cauhoi1.png", "/images/cauhoi2.png"]
}, {
  title: "Ứng dụng Đặt Sân Thể Thao",
  desc: "Ứng dụng đặt sân thể thao đa nền tảng (Android & iOS) với khả năng cập nhật trạng thái theo thời gian thực.",
  tags: ["Flutter", "Firebase", "Thông báo đẩy"],
  icon: Users,
  color: "bg-green-100",
  highlights: ["Kiến trúc BLoC tách biệt rõ ràng", "Firebase Authentication & Firestore", "Cập nhật trạng thái đặt sân realtime", "Giao diện responsive đa thiết bị"]
}];
function ProjectsPage() {
  return /* @__PURE__ */ jsx(Layout, { children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl px-6 py-16", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold tracking-tight md:text-4xl", children: "Dự Án" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-muted-foreground", children: "Một số dự án cá nhân và sản phẩm mình đã thực hiện." }),
    /* @__PURE__ */ jsx("div", { className: "mt-12 grid gap-8 md:grid-cols-2", children: projects.map((p) => /* @__PURE__ */ jsxs("div", { className: "group flex flex-col rounded-2xl border bg-white/70 backdrop-blur p-6 transition-all hover:shadow-xl hover:-translate-y-1", children: [
      /* @__PURE__ */ jsx("div", { className: `mb-4 inline-flex self-start rounded-xl ${p.color} p-3 shadow-sm`, children: /* @__PURE__ */ jsx(p.icon, { size: 22 }) }),
      /* @__PURE__ */ jsx("h3", { className: "text-lg font-semibold tracking-tight", children: p.title }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground leading-relaxed", children: p.desc }),
      /* @__PURE__ */ jsx("ul", { className: "mt-4 space-y-1.5", children: p.highlights.slice(0, 3).map((h) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-2 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsx("span", { className: "mt-1.5 h-1 w-1 rounded-full bg-primary" }),
        h
      ] }, h)) }),
      p.images && /* @__PURE__ */ jsx(ImageGallery, { images: p.images }),
      /* @__PURE__ */ jsx("div", { className: "mt-5 flex flex-wrap gap-2", children: p.tags.map((tag) => /* @__PURE__ */ jsx("span", { className: "rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium", children: tag }, tag)) })
    ] }, p.title)) })
  ] }) });
}
function ImageGallery({
  images
}) {
  const [active, setActive] = useState(0);
  return /* @__PURE__ */ jsxs("div", { className: "mt-5", children: [
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-3", children: [active, active + 1].map((i) => images[i] ? /* @__PURE__ */ jsx("div", { className: "aspect-[9/16] overflow-hidden rounded-xl border", children: /* @__PURE__ */ jsx("img", { src: images[i], className: "h-full w-full object-cover transition duration-300 hover:scale-105" }) }, i) : null) }),
    images.length > 2 && /* @__PURE__ */ jsx("div", { className: "mt-3 flex gap-2 overflow-x-auto", children: images.map((img, index) => /* @__PURE__ */ jsx("img", { src: img, onClick: () => setActive(index), className: `h-20 w-12 cursor-pointer rounded-md object-cover border transition 
              ${index === active ? "ring-2 ring-primary" : "opacity-70 hover:opacity-100"}` }, index)) })
  ] });
}
export {
  ProjectsPage as component
};
