import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { L as Layout } from "./Layout-BXefwRLT.js";
import { ArrowRight, Smartphone, Database, Code2, Zap, Users, Mail, Phone, MapPin, Github, Send } from "lucide-react";
import { useState } from "react";
const projects = [{
  title: "Do Vui — Quiz App",
  desc: "Ứng dụng quiz real-time sử dụng Flutter & Firebase.",
  tags: ["Flutter", "Firebase", "BLoC"],
  icon: Zap,
  color: "bg-pastel-blue"
}, {
  title: "Sports Field Booking App",
  desc: "Ứng dụng đặt sân thể thao cross-platform.",
  tags: ["Flutter", "Firebase"],
  icon: Users,
  color: "bg-pastel-green"
}];
function Index() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return /* @__PURE__ */ jsxs(Layout, { children: [
    /* @__PURE__ */ jsx("section", { className: "mx-auto max-w-5xl px-6 py-16 md:py-24", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col-reverse items-center gap-10 md:flex-row md:gap-16", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex-1 text-center md:text-left", children: [
        /* @__PURE__ */ jsx("p", { className: "mb-2 inline-block rounded-full bg-pastel-green px-3 py-1 font-heading text-xs font-medium text-accent-foreground", children: "Mobile Developer" }),
        /* @__PURE__ */ jsxs("h1", { className: "font-heading text-4xl font-bold leading-tight tracking-tight md:text-5xl", children: [
          "Xin chào, mình là",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "text-primary", children: "Thanh Hải" }),
          " 👋"
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg", children: "Mobile Developer tốt nghiệp chuyên ngành CNTT, đam mê xây dựng ứng dụng mobile với kiến trúc sạch, hiệu suất cao và trải nghiệm người dùng tuyệt vời." }),
        /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap justify-center gap-3 md:justify-start", children: [
          /* @__PURE__ */ jsxs(Link, { to: "/projects", className: "inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90", children: [
            "Xem dự án ",
            /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
          ] }),
          /* @__PURE__ */ jsx("a", { href: "#contact", className: "inline-flex items-center gap-2 rounded-lg border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted", children: "Liên hệ" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx("div", { className: "h-48 w-48 overflow-hidden rounded-2xl border-4 border-pastel-beige shadow-lg md:h-56 md:w-56", children: /* @__PURE__ */ jsx("img", { src: "/images/avatar.jpg", alt: "Lê Thanh Hải", className: "h-full w-full object-cover" }) }),
        /* @__PURE__ */ jsx("div", { className: "absolute -bottom-3 -right-3 rounded-xl bg-pastel-blue p-2.5 shadow-md", children: /* @__PURE__ */ jsx(Smartphone, { size: 24, className: "text-primary" }) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "border-t bg-muted/20", children: /* @__PURE__ */ jsx("div", { className: "mx-auto grid max-w-5xl gap-6 px-6 py-16 sm:grid-cols-3", children: [{
      icon: Smartphone,
      title: "Mobile Dev",
      desc: "Flutter, Dart, BLoC, Provider — xây dựng app Android & iOS",
      color: "bg-pastel-blue"
    }, {
      icon: Database,
      title: "Backend",
      desc: "Firebase, RESTful APIs, MySQL, SQL Server",
      color: "bg-pastel-green"
    }, {
      icon: Code2,
      title: "Tools",
      desc: "Git, Figma, VS Code, Android Studio, Xcode",
      color: "bg-pastel-beige"
    }].map((skill) => /* @__PURE__ */ jsxs("div", { className: "rounded-xl border bg-card p-6 transition-shadow hover:shadow-md", children: [
      /* @__PURE__ */ jsx("div", { className: `mb-4 inline-flex rounded-lg ${skill.color} p-3`, children: /* @__PURE__ */ jsx(skill.icon, { size: 22, className: "text-foreground" }) }),
      /* @__PURE__ */ jsx("h3", { className: "font-heading text-base font-semibold", children: skill.title }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm leading-relaxed text-muted-foreground", children: skill.desc })
    ] }, skill.title)) }) }),
    /* @__PURE__ */ jsx("section", { className: "border-t", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl px-6 py-16", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-heading text-2xl font-bold md:text-3xl", children: "Dự Án Nổi Bật" }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-muted-foreground", children: "Một số dự án mình đã thực hiện." }),
      /* @__PURE__ */ jsx("div", { className: "mt-10 grid gap-6 md:grid-cols-2", children: projects.map((p) => /* @__PURE__ */ jsxs("div", { className: "group flex flex-col rounded-xl border bg-card p-6 transition hover:shadow-md", children: [
        /* @__PURE__ */ jsx("div", { className: `mb-4 inline-flex rounded-lg ${p.color} p-3`, children: /* @__PURE__ */ jsx(p.icon, { size: 22 }) }),
        /* @__PURE__ */ jsx("h3", { className: "font-heading font-semibold", children: p.title }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: p.desc }),
        /* @__PURE__ */ jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: p.tags.map((tag) => /* @__PURE__ */ jsx("span", { className: "rounded-full bg-muted px-2.5 py-0.5 text-xs", children: tag }, tag)) })
      ] }, p.title)) }),
      /* @__PURE__ */ jsx("div", { className: "mt-10 text-center", children: /* @__PURE__ */ jsxs(Link, { to: "/projects", className: "inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline", children: [
        "Xem tất cả dự án ",
        /* @__PURE__ */ jsx(ArrowRight, { size: 16 })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "contact", className: "border-t", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl px-6 py-16", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-heading text-2xl font-bold tracking-tight md:text-3xl", children: "Liên Hệ" }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-muted-foreground", children: "Bạn có dự án muốn hợp tác? Hãy gửi tin nhắn cho mình!" }),
      /* @__PURE__ */ jsxs("div", { className: "mt-10 grid gap-10 md:grid-cols-5", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-6 md:col-span-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsx("div", { className: "rounded-lg bg-pastel-blue p-2.5", children: /* @__PURE__ */ jsx(Mail, { size: 18 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "text-sm font-medium", children: "Email" }),
              /* @__PURE__ */ jsx("a", { href: "mailto:thanhhai291120@gmail.com", className: "text-sm text-muted-foreground hover:text-primary transition-colors", children: "thanhhai291120@gmail.com" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsx("div", { className: "rounded-lg bg-pastel-green p-2.5", children: /* @__PURE__ */ jsx(Phone, { size: 18 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "text-sm font-medium", children: "Điện thoại" }),
              /* @__PURE__ */ jsx("a", { href: "tel:0932476700", className: "text-sm text-muted-foreground hover:text-primary transition-colors", children: "0932 476 700" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsx("div", { className: "rounded-lg bg-pastel-beige p-2.5", children: /* @__PURE__ */ jsx(MapPin, { size: 18 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "text-sm font-medium", children: "Địa điểm" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "TP. Hồ Chí Minh" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsx("div", { className: "rounded-lg bg-muted p-2.5", children: /* @__PURE__ */ jsx(Github, { size: 18 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "text-sm font-medium", children: "GitHub" }),
              /* @__PURE__ */ jsx("a", { href: "https://github.com", target: "_blank", rel: "noopener noreferrer", className: "text-sm text-muted-foreground hover:text-primary transition-colors", children: "github.com/thanhhai" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "md:col-span-3", children: submitted ? /* @__PURE__ */ jsxs("div", { className: "rounded-xl border bg-pastel-green/30 p-8 text-center", children: [
          /* @__PURE__ */ jsx("p", { className: "font-heading text-lg font-semibold", children: "Cảm ơn bạn! 🎉" }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Tin nhắn đã được gửi. Mình sẽ phản hồi sớm nhất có thể." })
        ] }) : /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium", children: "Họ tên" }),
            /* @__PURE__ */ jsx("input", { type: "text", required: true, placeholder: "Nguyễn Văn A", className: "w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium", children: "Email" }),
            /* @__PURE__ */ jsx("input", { type: "email", required: true, placeholder: "email@example.com", className: "w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium", children: "Lời nhắn" }),
            /* @__PURE__ */ jsx("textarea", { required: true, rows: 5, placeholder: "Viết lời nhắn của bạn...", className: "w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary resize-none" })
          ] }),
          /* @__PURE__ */ jsxs("button", { type: "submit", className: "inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90", children: [
            "Gửi tin nhắn ",
            /* @__PURE__ */ jsx(Send, { size: 16 })
          ] })
        ] }) })
      ] })
    ] }) })
  ] });
}
export {
  Index as component
};
