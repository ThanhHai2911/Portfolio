import { jsx, jsxs } from "react/jsx-runtime";
import { createRootRoute, Link, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter, createHashHistory, useRouter } from "@tanstack/react-router";
const appCss = "/Portfolio/assets/styles-BrsfPN4d.css";
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "font-heading text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Không tìm thấy trang" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Trang bạn tìm kiếm không tồn tại hoặc đã được di chuyển." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Về trang chủ"
      }
    ) })
  ] }) });
}
const Route$3 = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Thanh Hải Dev — Mobile Developer Portfolio" },
      { name: "description", content: "Portfolio cá nhân của Lê Thanh Hải — Flutter & Mobile Developer" },
      { property: "og:title", content: "Thanh Hải Dev — Mobile Developer Portfolio" },
      { name: "twitter:title", content: "Thanh Hải Dev — Mobile Developer Portfolio" },
      { property: "og:description", content: "Portfolio cá nhân của Lê Thanh Hải — Flutter & Mobile Developer" },
      { name: "twitter:description", content: "Portfolio cá nhân của Lê Thanh Hải — Flutter & Mobile Developer" },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2cea0836-30d0-4f85-82c7-57836c58a08e/id-preview-fd5ce7c0--f3b8ad27-3bde-4482-9709-f96ab5cd5ff1.lovable.app-1776056074169.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2cea0836-30d0-4f85-82c7-57836c58a08e/id-preview-fd5ce7c0--f3b8ad27-3bde-4482-9709-f96ab5cd5ff1.lovable.app-1776056074169.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" }
    ],
    links: [
      { rel: "stylesheet", href: appCss }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "vi", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  return /* @__PURE__ */ jsx(Outlet, {});
}
const $$splitComponentImporter$2 = () => import("./resume-ChtphvqU.js");
const Route$2 = createFileRoute("/resume")({
  head: () => ({
    meta: [{
      title: "Kinh Nghiệm & Resume — Thanh Hải Dev"
    }, {
      name: "description",
      content: "Học vấn, kinh nghiệm làm việc và kỹ năng của Lê Thanh Hải."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./projects-CxUPAdyq.js");
const Route$1 = createFileRoute("/projects")({
  head: () => ({
    meta: [{
      title: "Dự Án - Thanh Hải"
    }, {
      name: "description",
      content: "Các dự án Flutter và ứng dụng mobile mà Thanh Hải đã phát triển."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-By90lXMD.js");
const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Thanh Hải — Mobile Developer"
    }, {
      name: "description",
      content: "Xin chào! Mình là Lê Thanh Hải — Mobile Developer đam mê xây dựng ứng dụng mobile chất lượng."
    }, {
      property: "og:title",
      content: "Thanh Hải Dev — Mobile Developer"
    }, {
      property: "og:description",
      content: "Portfolio cá nhân của Lê Thanh Hải — Flutter & Mobile Developer tại TP.HCM"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const ResumeRoute = Route$2.update({
  id: "/resume",
  path: "/resume",
  getParentRoute: () => Route$3
});
const ProjectsRoute = Route$1.update({
  id: "/projects",
  path: "/projects",
  getParentRoute: () => Route$3
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$3
});
const rootRouteChildren = {
  IndexRoute,
  ProjectsRoute,
  ResumeRoute
};
const routeTree = Route$3._addFileChildren(rootRouteChildren)._addFileTypes();
function DefaultErrorComponent({
  error,
  reset
}) {
  const router = useRouter();
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("div", { className: "mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10", children: /* @__PURE__ */ jsx(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        className: "h-8 w-8 text-destructive",
        fill: "none",
        viewBox: "0 0 24 24",
        stroke: "currentColor",
        strokeWidth: 2,
        children: /* @__PURE__ */ jsx(
          "path",
          {
            strokeLinecap: "round",
            strokeLinejoin: "round",
            d: "M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
          }
        )
      }
    ) }),
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold tracking-tight text-foreground", children: "Something went wrong" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "An unexpected error occurred. Please try again." }),
    false,
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex items-center justify-center gap-3", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const getRouter = () => {
  const router = createRouter({
    routeTree,
    context: {},
    history: createHashHistory(),
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    defaultErrorComponent: DefaultErrorComponent
  });
  return router;
};
export {
  getRouter
};
