import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "../components/Layout";
import { Users, Zap } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Dự Án - Thanh Hải" },
      {
        name: "description",
        content:
          "Các dự án Flutter và ứng dụng mobile mà Thanh Hải đã phát triển.",
      },
    ],
  }),
  component: ProjectsPage,
});

const projects = [
  {
    title: "Đố Vui — Ứng dụng Quiz",
    desc: "Ứng dụng quiz thời gian thực sử dụng Flutter & Firebase. Hiện đang trong giai đoạn thử nghiệm trên Google Play.",
    tags: ["Flutter", "Firebase", "BLoC"],
    icon: Zap,
    color: "bg-blue-100",
    highlights: [
      "Kiến trúc BLoC dễ mở rộng",
      "Cập nhật câu hỏi real-time",
      "Xác thực người dùng & bảng xếp hạng",
      "Tối ưu hiệu năng ứng dụng",
    ],
    images: [
      "/images/batdau.png",
      "/images/trangchu.png",
      "/images/theloai.png",
      "/images/bxh.png",
      "/images/phongcho.png",
      "/images/manchoi.png",
      "/images/cauhoi.png",
      "/images/cauhoi1.png",
      "/images/cauhoi2.png",
    ],
  },
  {
    title: "Ứng dụng Đặt Sân Thể Thao",
    desc: "Ứng dụng đặt sân thể thao đa nền tảng (Android & iOS) với khả năng cập nhật trạng thái theo thời gian thực.",
    tags: ["Flutter", "Firebase", "Thông báo đẩy"],
    icon: Users,
    color: "bg-green-100",
    highlights: [
      "Kiến trúc BLoC tách biệt rõ ràng",
      "Firebase Authentication & Firestore",
      "Cập nhật trạng thái đặt sân realtime",
      "Giao diện responsive đa thiết bị",
    ],
  },
];

function ProjectsPage() {
  return (
    <Layout>
      <div className="mx-auto max-w-5xl px-6 py-16">
        {/* Header */}
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Dự Án
        </h1>
        <p className="mt-2 text-muted-foreground">
          Một số dự án cá nhân và sản phẩm mình đã thực hiện.
        </p>

        {/* Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {projects.map((p) => (
            <div
              key={p.title}
              className="group flex flex-col rounded-2xl border bg-white/70 backdrop-blur p-6 transition-all hover:shadow-xl hover:-translate-y-1"
            >
              {/* Icon */}
              <div
                className={`mb-4 inline-flex self-start rounded-xl ${p.color} p-3 shadow-sm`}
              >
                <p.icon size={22} />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold tracking-tight">
                {p.title}
              </h3>

              {/* Desc */}
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {p.desc}
              </p>

              {/* Highlights */}
              <ul className="mt-4 space-y-1.5">
                {p.highlights.slice(0, 3).map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-xs text-muted-foreground"
                  >
                    <span className="mt-1.5 h-1 w-1 rounded-full bg-primary" />
                    {h}
                  </li>
                ))}
              </ul>

              {/* Gallery */}
              {p.images && <ImageGallery images={p.images} />}

              {/* Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

function ImageGallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-5">
      {/* Ảnh lớn */}
      <div className="grid grid-cols-2 gap-3">
        {[active, active + 1].map((i) =>
          images[i] ? (
            <div
              key={i}
              className="aspect-[9/16] overflow-hidden rounded-xl border"
            >
              <img
                src={images[i]}
                className="h-full w-full object-cover transition duration-300 hover:scale-105"
              />
            </div>
          ) : null
        )}
      </div>

      {/* Thumbnail */}
      {images.length > 2 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              onClick={() => setActive(index)}
              className={`h-20 w-12 cursor-pointer rounded-md object-cover border transition 
              ${
                index === active
                  ? "ring-2 ring-primary"
                  : "opacity-70 hover:opacity-100"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}