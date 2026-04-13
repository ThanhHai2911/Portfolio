import { jsx, jsxs } from "react/jsx-runtime";
import { L as Layout } from "./Layout-BXefwRLT.js";
import { GraduationCap, Briefcase, Wrench } from "lucide-react";
import "@tanstack/react-router";
import "react";
function ResumePage() {
  return /* @__PURE__ */ jsx(Layout, { children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-3xl px-6 py-16", children: [
    /* @__PURE__ */ jsx("h1", { className: "font-heading text-3xl font-bold tracking-tight md:text-4xl", children: "Kinh Nghiệm" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-muted-foreground", children: "Học vấn, kỹ năng và kinh nghiệm làm việc." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(GraduationCap, { size: 20, className: "text-primary" }),
        /* @__PURE__ */ jsx("h2", { className: "font-heading text-xl font-semibold", children: "Học Vấn" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "rounded-xl border bg-card p-6", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-heading text-base font-semibold", children: "Cao đẳng Công nghệ Thủ Đức" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: "Cao đẳng Công nghệ phần mềm • 08/2022 – 08/2025" }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm", children: "GPA: 3.0/4.0 — Sinh viên nhận học bổng." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(Briefcase, { size: 20, className: "text-primary" }),
        /* @__PURE__ */ jsx("h2", { className: "font-heading text-xl font-semibold", children: "Kinh Nghiệm Làm Việc" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl border bg-card p-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { className: "font-heading text-base font-semibold", children: "Softworld Vietnam Ltd" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-primary", children: "Mobile Developer Intern" })
            ] }),
            /* @__PURE__ */ jsx("span", { className: "rounded-full bg-pastel-green px-3 py-0.5 text-xs font-medium", children: "12/2024 – 03/2025" })
          ] }),
          /* @__PURE__ */ jsxs("ul", { className: "mt-4 space-y-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsx("li", { children: "• Xây dựng app đặt sân thể thao cross-platform bằng Flutter." }),
            /* @__PURE__ */ jsx("li", { children: "• Áp dụng BLoC architecture tách UI và business logic." }),
            /* @__PURE__ */ jsx("li", { children: "• Tích hợp Firebase Auth, Firestore, push notification." }),
            /* @__PURE__ */ jsx("li", { children: "• Responsive UI đa kích thước, tham gia code review." })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rounded-xl border bg-card p-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h3", { className: "font-heading text-base font-semibold", children: "MindX Technology School" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-primary", children: "Programming Instructor" })
            ] }),
            /* @__PURE__ */ jsx("span", { className: "rounded-full bg-pastel-blue px-3 py-0.5 text-xs font-medium", children: "08/2024 – Hiện tại" })
          ] }),
          /* @__PURE__ */ jsxs("ul", { className: "mt-4 space-y-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsx("li", { children: "• Dạy lập trình cơ bản cho học sinh 15–18 tuổi." }),
            /* @__PURE__ */ jsx("li", { children: "• Hướng dẫn dự án cá nhân và nhóm từ ý tưởng đến trình bày." }),
            /* @__PURE__ */ jsx("li", { children: "• Phát triển tài liệu giảng dạy và bài tập thực hành." })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(Wrench, { size: 20, className: "text-primary" }),
        /* @__PURE__ */ jsx("h2", { className: "font-heading text-xl font-semibold", children: "Kỹ Năng" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-4 sm:grid-cols-3", children: [{
        title: "Mobile",
        skills: ["Flutter", "Dart", "BLoC", "Provider", "Responsive UI"],
        color: "bg-pastel-blue"
      }, {
        title: "Backend & APIs",
        skills: ["Firebase", "RESTful APIs", "MySQL", "SQL Server"],
        color: "bg-pastel-green"
      }, {
        title: "Tools",
        skills: ["Git / GitHub", "Figma", "VS Code", "Android Studio", "Xcode"],
        color: "bg-pastel-beige"
      }].map((group) => /* @__PURE__ */ jsxs("div", { className: "rounded-xl border bg-card p-5", children: [
        /* @__PURE__ */ jsx("h3", { className: "font-heading text-sm font-semibold", children: group.title }),
        /* @__PURE__ */ jsx("div", { className: "mt-3 flex flex-wrap gap-2", children: group.skills.map((s) => /* @__PURE__ */ jsx("span", { className: `rounded-full ${group.color} px-2.5 py-1 text-xs font-medium`, children: s }, s)) })
      ] }, group.title)) })
    ] })
  ] }) });
}
export {
  ResumePage as component
};
