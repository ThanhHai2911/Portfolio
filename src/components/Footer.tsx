import { Github, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p>© 2025 Thanh Hải Dev. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="mailto:thanhhai291120@gmail.com" className="hover:text-foreground transition-colors" aria-label="Email">
            <Mail size={18} />
          </a>
          <a href="tel:0932476700" className="hover:text-foreground transition-colors" aria-label="Phone">
            <Phone size={18} />
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors" aria-label="GitHub">
            <Github size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
