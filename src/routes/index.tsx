import { createFileRoute, Link } from "@tanstack/react-router";
import { Layout } from "../components/Layout";
import { ArrowRight, Code2, Database, Mail, Phone, MapPin, Github, Send } from "lucide-react";
import { useState } from "react";

import { ExternalLink, Smartphone, Users, Zap } from "lucide-react";

const projects = [
  {
    title: "Do Vui — Quiz App",
    desc: "Ứng dụng quiz real-time sử dụng Flutter & Firebase.",
    tags: ["Flutter", "Firebase", "BLoC"],
    icon: Zap,
    color: "bg-pastel-blue",
  },
  {
    title: "Sports Field Booking App",
    desc: "Ứng dụng đặt sân thể thao cross-platform.",
    tags: ["Flutter", "Firebase"],
    icon: Users,
    color: "bg-pastel-green",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Thanh Hải — Mobile Developer" },
      { name: "description", content: "Xin chào! Mình là Lê Thanh Hải — Mobile Developer đam mê xây dựng ứng dụng mobile chất lượng." },
      { property: "og:title", content: "Thanh Hải Dev — Mobile Developer" },
      { property: "og:description", content: "Portfolio cá nhân của Lê Thanh Hải — Flutter & Mobile Developer tại TP.HCM" },
    ],
  }),
  component: Index,
});

function Index() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 py-16 md:py-24">
        <div className="flex flex-col-reverse items-center gap-10 md:flex-row md:gap-16">
          <div className="flex-1 text-center md:text-left">
            <p className="mb-2 inline-block rounded-full bg-pastel-green px-3 py-1 font-heading text-xs font-medium text-accent-foreground">
              Mobile Developer
            </p>
            <h1 className="font-heading text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Xin chào, mình là<br />
              <span className="text-primary">Thanh Hải</span> 👋
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">
              Mobile Developer tốt nghiệp chuyên ngành CNTT, đam mê xây dựng ứng dụng mobile với kiến trúc sạch, hiệu suất cao và trải nghiệm người dùng tuyệt vời.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Xem dự án <ArrowRight size={16} />
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border bg-background px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                Liên hệ
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="h-48 w-48 overflow-hidden rounded-2xl border-4 border-pastel-beige shadow-lg md:h-56 md:w-56">
              <img
                src="/images/avatar.jpg"
                alt="Lê Thanh Hải"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-3 -right-3 rounded-xl bg-pastel-blue p-2.5 shadow-md">
              <Smartphone size={24} className="text-primary" />
            </div>
          </div>
        </div>
      </section>

      {/* Skills overview */}
      <section className="border-t bg-muted/20">
        <div className="mx-auto grid max-w-5xl gap-6 px-6 py-16 sm:grid-cols-3">
          {[
            { icon: Smartphone, title: "Mobile Dev", desc: "Flutter, Dart, BLoC, Provider — xây dựng app Android & iOS", color: "bg-pastel-blue" },
            { icon: Database, title: "Backend", desc: "Firebase, RESTful APIs, MySQL, SQL Server", color: "bg-pastel-green" },
            { icon: Code2, title: "Tools", desc: "Git, Figma, VS Code, Android Studio, Xcode", color: "bg-pastel-beige" },
          ].map((skill) => (
            <div key={skill.title} className="rounded-xl border bg-card p-6 transition-shadow hover:shadow-md">
              <div className={`mb-4 inline-flex rounded-lg ${skill.color} p-3`}>
                <skill.icon size={22} className="text-foreground" />
              </div>
              <h3 className="font-heading text-base font-semibold">{skill.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{skill.desc}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Projects Section */}
<section className="border-t">
  <div className="mx-auto max-w-5xl px-6 py-16">
    <h2 className="font-heading text-2xl font-bold md:text-3xl">
      Dự Án Nổi Bật
    </h2>
    <p className="mt-2 text-muted-foreground">
      Một số dự án mình đã thực hiện.
    </p>

    <div className="mt-10 grid gap-6 md:grid-cols-2">
      {projects.map((p) => (
        <div
          key={p.title}
          className="group flex flex-col rounded-xl border bg-card p-6 transition hover:shadow-md"
        >
          <div className={`mb-4 inline-flex rounded-lg ${p.color} p-3`}>
            <p.icon size={22} />
          </div>

          <h3 className="font-heading font-semibold">{p.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-muted px-2.5 py-0.5 text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>

    {/* Nút xem thêm */}
    <div className="mt-10 text-center">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        Xem tất cả dự án <ArrowRight size={16} />
      </Link>
    </div>
  </div>
</section>
      

      {/* Contact Section */}
      <section id="contact" className="border-t">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-heading text-2xl font-bold tracking-tight md:text-3xl">
            Liên Hệ
          </h2>
          <p className="mt-2 text-muted-foreground">
            Bạn có dự án muốn hợp tác? Hãy gửi tin nhắn cho mình!
          </p>

          <div className="mt-10 grid gap-10 md:grid-cols-5">
            {/* Info */}
            <div className="space-y-6 md:col-span-2">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-pastel-blue p-2.5">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <a href="mailto:thanhhai291120@gmail.com" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    thanhhai291120@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-pastel-green p-2.5">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium">Điện thoại</p>
                  <a href="tel:0932476700" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    0932 476 700
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-pastel-beige p-2.5">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium">Địa điểm</p>
                  <p className="text-sm text-muted-foreground">TP. Hồ Chí Minh</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-muted p-2.5">
                  <Github size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium">GitHub</p>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    github.com/thanhhai
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-3">
              {submitted ? (
                <div className="rounded-xl border bg-pastel-green/30 p-8 text-center">
                  <p className="font-heading text-lg font-semibold">Cảm ơn bạn! 🎉</p>
                  <p className="mt-2 text-sm text-muted-foreground">Tin nhắn đã được gửi. Mình sẽ phản hồi sớm nhất có thể.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Họ tên</label>
                    <input
                      type="text"
                      required
                      placeholder="Nguyễn Văn A"
                      className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Email</label>
                    <input
                      type="email"
                      required
                      placeholder="email@example.com"
                      className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium">Lời nhắn</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Viết lời nhắn của bạn..."
                      className="w-full rounded-lg border bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Gửi tin nhắn <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
