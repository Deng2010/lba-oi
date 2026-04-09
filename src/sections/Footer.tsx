import { Code2, ExternalLink, Heart } from 'lucide-react';

const quickLinks = [
  { href: '#home', label: '首页' },
  { href: '#about', label: '关于' },
  { href: '#contests', label: '比赛' },
  { href: '#members', label: '成员' },
];

const socialLinks = [
  {
    href: 'https://www.luogu.com.cn/team/112044',
    label: '洛谷团队',
  },
];

export function Footer() {
  return (
    <footer className="relative bg-[#0f172a] border-t border-[#1e293b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <a href="#home" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white group-hover:text-gradient transition-all">
                LBA-OI
              </span>
            </a>
            <p className="text-sm text-[#64748b]">
              洛谷算法竞赛出题团队
              <br />
              专注高质量竞赛题目设计
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">快速链接</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#64748b] hover:text-[#6366f1] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">联系我们</h4>
            <ul className="space-y-2">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-[#64748b] hover:text-[#6366f1] transition-colors"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 text-sm text-[#64748b]">
              团队ID: <span className="text-[#94a3b8]">112044</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#1e293b] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#64748b]">
            © 2025-2026 LBA-OI. All rights reserved.
          </p>
          <p className="text-sm text-[#64748b] flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-[#ef4444]" /> for OIers
          </p>
        </div>
      </div>
    </footer>
  );
}
