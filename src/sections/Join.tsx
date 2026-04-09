import { useEffect, useRef, useState } from 'react';
import { Check, ExternalLink, Award, Clock, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const requirements = [
  { icon: Award, text: '拥有 CSP-J 一等奖或以上水平' },
  { icon: Heart, text: '对出题有热情和创意' },
  { icon: Clock, text: '愿意投入时间参与团队工作' },
];

export function Join() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="join"
      ref={sectionRef}
      className="relative py-24 bg-[#020617]"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-[#6366f1]/10 via-transparent to-transparent" />

      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-10 w-40 h-40 bg-[#6366f1]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-60 h-60 bg-[#8b5cf6]/10 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Invitation */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <span className="text-[#6366f1] text-sm font-medium uppercase tracking-wider">
              Join Us
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">
              加入 <span className="text-gradient">LBA-OI</span>
            </h2>
            <p className="mt-4 text-lg text-[#94a3b8]">
              我们持续招募热爱算法竞赛的伙伴！
            </p>

            <div className="mt-8 space-y-4">
              <p className="text-[#64748b]">如果你：</p>
              {requirements.map((req, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 text-[#94a3b8]"
                >
                  <div className="w-6 h-6 rounded-full bg-[#22c55e]/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-[#22c55e]" />
                  </div>
                  <req.icon className="w-4 h-4 text-[#6366f1]" />
                  <span>{req.text}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 rounded-lg bg-[#0f172a] border border-[#1e293b]">
              <p className="text-sm text-[#64748b]">
                欢迎申请加入我们的团队！请在赛后通过洛谷团队页面提交申请。
              </p>
            </div>
          </div>

          {/* Right: CTA Card */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="relative p-8 rounded-2xl bg-gradient-to-br from-[#6366f1]/20 to-[#8b5cf6]/20 border border-[#6366f1]/30">
              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-10 blur-xl" />

              <div className="relative">
                <h3 className="text-2xl font-bold text-white mb-4">
                  准备好加入我们了吗？
                </h3>
                <p className="text-[#94a3b8] mb-6">
                  团队ID: 112044
                  <br />
                  在洛谷搜索 "LBA-OI" 即可找到我们
                </p>

                <div className="space-y-4">
                  <Button
                    asChild
                    size="lg"
                    className="w-full bg-gradient-primary hover:opacity-90 text-white animate-pulse-glow"
                  >
                    <a
                      href="https://www.luogu.com.cn/team/112044"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      前往申请
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>

                  <div className="text-center">
                    <span className="text-xs text-[#64748b]">
                      或直接访问: luogu.com.cn/team/112044
                    </span>
                  </div>
                </div>

                {/* Stats */}
                <div className="mt-8 pt-6 border-t border-[#6366f1]/20 grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">2025</div>
                    <div className="text-xs text-[#64748b]">成立年份</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">112044</div>
                    <div className="text-xs text-[#64748b]">团队ID</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
