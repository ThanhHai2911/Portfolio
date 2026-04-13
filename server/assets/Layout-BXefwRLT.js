import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { X, Menu, Mail, Phone, Github } from "lucide-react";
const navLinks = [
  { to: "/", label: "Giới thiệu" },
  { to: "/projects", label: "Dự án" },
  { to: "/resume", label: "Kinh nghiệm" }
];
function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md", children: [
    /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-5xl items-center justify-between px-6 py-4", children: [
      /* @__PURE__ */ jsxs(Link, { to: "/", className: "font-heading text-xl font-bold tracking-tight", children: [
        "Thanh Hải",
        /* @__PURE__ */ jsx("span", { className: "text-primary", children: "." }),
        "dev"
      ] }),
      /* @__PURE__ */ jsx("nav", { className: "hidden gap-1 md:flex", children: navLinks.map((link) => /* @__PURE__ */ jsx(
        Link,
        {
          to: link.to,
          className: "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
          activeProps: { className: "!bg-pastel-blue !text-foreground font-semibold" },
          activeOptions: { exact: true },
          children: link.label
        },
        link.to
      )) }),
      /* @__PURE__ */ jsx(
        "button",
        {
          className: "rounded-md p-2 md:hidden",
          onClick: () => setMobileOpen(!mobileOpen),
          "aria-label": "Menu",
          children: mobileOpen ? /* @__PURE__ */ jsx(X, { size: 22 }) : /* @__PURE__ */ jsx(Menu, { size: 22 })
        }
      )
    ] }),
    mobileOpen && /* @__PURE__ */ jsx("nav", { className: "flex flex-col gap-1 border-t px-6 py-4 md:hidden", children: navLinks.map((link) => /* @__PURE__ */ jsx(
      Link,
      {
        to: link.to,
        className: "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted",
        activeProps: { className: "!bg-pastel-blue !text-foreground font-semibold" },
        activeOptions: { exact: true },
        onClick: () => setMobileOpen(false),
        children: link.label
      },
      link.to
    )) })
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsx("footer", { className: "border-t bg-muted/30", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between", children: [
    /* @__PURE__ */ jsx("p", { children: "© 2025 Thanh Hải Dev. All rights reserved." }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsx("a", { href: "mailto:thanhhai291120@gmail.com", className: "hover:text-foreground transition-colors", "aria-label": "Email", children: /* @__PURE__ */ jsx(Mail, { size: 18 }) }),
      /* @__PURE__ */ jsx("a", { href: "tel:0932476700", className: "hover:text-foreground transition-colors", "aria-label": "Phone", children: /* @__PURE__ */ jsx(Phone, { size: 18 }) }),
      /* @__PURE__ */ jsx("a", { href: "https://github.com", target: "_blank", rel: "noopener noreferrer", className: "hover:text-foreground transition-colors", "aria-label": "GitHub", children: /* @__PURE__ */ jsx(Github, { size: 18 }) })
    ] })
  ] }) });
}
function Layout({ children }) {
  return /* @__PURE__ */ jsxs("div", { className: "flex min-h-screen flex-col", children: [
    /* @__PURE__ */ jsx(Header, {}),
    /* @__PURE__ */ jsx("main", { className: "flex-1", children }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  Layout as L
};
