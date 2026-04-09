import { useEffect, useRef, useState } from 'react';
import { User, Crown, PenTool, CheckCircle, Shield } from 'lucide-react';

const memberGroups = [
  {
    title: '负责人',
    icon: Crown,
    color: '#f59e0b',
    members: ['KobeBeanBryantCox'],
  },
  {
    title: '出题人',
    icon: PenTool,
    color: '#6366f1',
    members: ['KobeBeanBryantCox', 'A_Step_Back', 'DZ1000', 'SukiYuri', 'wwjjrr'],
  },
  {
    title: '验题人 & 工作人员',
    icon: CheckCircle,
    color: '#22c55e',
    members: ['SukiYuri', '_Acheron_', 'Naszt', 'DZ1000', 'KobeBeanBryantCox'],
  },
  {
    title: '审核员',
    icon: Shield,
    color: '#8b5cf6',
    members: ['C1942huangjiaxu', 'irris', 'zyc_lIIll'],
  },
];

export function Members() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="members"
      ref={sectionRef}
      className="relative py-24 bg-[#020617]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-radial from-[#6366f1]/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-[#6366f1] text-sm font-medium uppercase tracking-wider">
            Team Members
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">
            核心<span className="text-gradient">团队</span>
          </h2>
          <p className="mt-4 text-[#94a3b8] max-w-2xl mx-auto">
            热爱算法竞赛的出题人们，共同为 OIer 打造优质比赛
          </p>
        </div>

        {/* Member Groups */}
        <div className="grid md:grid-cols-2 gap-8">
          {memberGroups.map((group, groupIndex) => (
            <div
              key={group.title}
              className={`transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${groupIndex * 150}ms` }}
            >
              {/* Group Header */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${group.color}20` }}
                >
                  <group.icon className="w-5 h-5" style={{ color: group.color }} />
                </div>
                <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                <span className="text-sm text-[#64748b]">({group.members.length}人)</span>
              </div>

              {/* Members Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {group.members.map((member, memberIndex) => (
                  <div
                    key={`${group.title}-${member}`}
                    className="group flex items-center gap-3 p-3 rounded-lg bg-[#0f172a] border border-[#1e293b] hover:border-[#6366f1]/50 transition-all duration-300 hover:-translate-y-1"
                    style={{
                      transitionDelay: `${groupIndex * 150 + memberIndex * 50}ms`,
                    }}
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm text-[#94a3b8] group-hover:text-white transition-colors truncate">
                      {member}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Team Stats */}
        <div
          className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            { label: '核心成员', value: '5+' },
            { label: '出题人', value: '5' },
            { label: '验题团队', value: '5' },
            { label: '审核员', value: '3' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl bg-[#0f172a] border border-[#1e293b]"
            >
              <div className="text-3xl font-bold text-gradient">{stat.value}</div>
              <div className="mt-1 text-sm text-[#64748b]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
