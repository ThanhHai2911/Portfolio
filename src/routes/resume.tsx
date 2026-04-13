import { createFileRoute } from "@tanstack/react-router";
import { Layout } from "../components/Layout";
import { GraduationCap, Briefcase, Wrench } from "lucide-react";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Kinh Nghiệm & Resume — Thanh Hải Dev" },
      { name: "description", content: "Học vấn, kinh nghiệm làm việc và kỹ năng của Lê Thanh Hải." },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  return (
    <Layout>
      <div className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Kinh Nghiệm
        </h1>
        <p className="mt-2 text-muted-foreground">Học vấn, kỹ năng và kinh nghiệm làm việc.</p>

        {/* Education */}
        <div className="mt-12">
          <div className="mb-4 flex items-center gap-2">
            <GraduationCap size={20} className="text-primary" />
            <h2 className="font-heading text-xl font-semibold">Học Vấn</h2>
          </div>
          <div className="rounded-xl border bg-card p-6">
            <h3 className="font-heading text-base font-semibold">Cao đẳng Công nghệ Thủ Đức</h3>
            <p className="text-sm text-muted-foreground">Cao đẳng Công nghệ phần mềm • 08/2022 – 08/2025</p>
            <p className="mt-2 text-sm">GPA: 3.0/4.0 — Sinh viên nhận học bổng.</p>
          </div>
        </div>

        {/* Work */}
        <div className="mt-12">
          <div className="mb-4 flex items-center gap-2">
            <Briefcase size={20} className="text-primary" />
            <h2 className="font-heading text-xl font-semibold">Kinh Nghiệm Làm Việc</h2>
          </div>
          <div className="space-y-4">
            <div className="rounded-xl border bg-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-heading text-base font-semibold">Softworld Vietnam Ltd</h3>
                  <p className="text-sm text-primary">Mobile Developer Intern</p>
                </div>
                <span className="rounded-full bg-pastel-green px-3 py-0.5 text-xs font-medium">12/2024 – 03/2025</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>• Xây dựng app đặt sân thể thao cross-platform bằng Flutter.</li>
                <li>• Áp dụng BLoC architecture tách UI và business logic.</li>
                <li>• Tích hợp Firebase Auth, Firestore, push notification.</li>
                <li>• Responsive UI đa kích thước, tham gia code review.</li>
              </ul>
            </div>

            <div className="rounded-xl border bg-card p-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-heading text-base font-semibold">MindX Technology School</h3>
                  <p className="text-sm text-primary">Programming Instructor</p>
                </div>
                <span className="rounded-full bg-pastel-blue px-3 py-0.5 text-xs font-medium">08/2024 – Hiện tại</span>
              </div>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>• Dạy lập trình cơ bản cho học sinh 15–18 tuổi.</li>
                <li>• Hướng dẫn dự án cá nhân và nhóm từ ý tưởng đến trình bày.</li>
                <li>• Phát triển tài liệu giảng dạy và bài tập thực hành.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-12">
          <div className="mb-4 flex items-center gap-2">
            <Wrench size={20} className="text-primary" />
            <h2 className="font-heading text-xl font-semibold">Kỹ Năng</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { title: "Mobile", skills: ["Flutter", "Dart", "BLoC", "Provider", "Responsive UI"], color: "bg-pastel-blue" },
              { title: "Backend & APIs", skills: ["Firebase", "RESTful APIs", "MySQL", "SQL Server"], color: "bg-pastel-green" },
              { title: "Tools", skills: ["Git / GitHub", "Figma", "VS Code", "Android Studio", "Xcode"], color: "bg-pastel-beige" },
            ].map((group) => (
              <div key={group.title} className="rounded-xl border bg-card p-5">
                <h3 className="font-heading text-sm font-semibold">{group.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.skills.map((s) => (
                    <span key={s} className={`rounded-full ${group.color} px-2.5 py-1 text-xs font-medium`}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
