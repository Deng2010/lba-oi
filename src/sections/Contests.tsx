import { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, Users, ChevronRight, Trophy } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const contests = [
  {
    round: 1,
    title: 'LBA-OI Round 1',
    date: '2026年4月5日',
    collab: '洛谷4月月赛 I',
    duration: '4小时',
    problems: 4,
    difficulty: '入门 ~ 省选/NOI-',
    participants: '3.87k',
    problemList: ['数据交锋', '战术突破', '策定乾坤', '单挑风云'],
    status: '已结束',
  },
  {
    round: 2,
    title: 'LBA-OI Round 2',
    date: '2026年1月11日',
    collab: null,
    duration: '4小时',
    problems: 4,
    difficulty: '入门 ~ 省选',
    participants: '数千',
    problemList: ['题目A', '题目B', '题目C', '题目D'],
    status: '已结束',
  },
  {
    round: 3,
    title: 'LBA-OI Round 3',
    date: '2026年3月21日',
    collab: '洛谷3月月赛 II',
    duration: '4小时',
    problems: 4,
    difficulty: '入门 ~ 省选',
    participants: '数千',
    problemList: ['A_Step_Back', '回去！', 'wywmrfz', '阵列之弈'],
    status: '已结束',
  },
];

export function Contests() {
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
      id="contests"
      ref={sectionRef}
      className="relative py-24 bg-[#020617]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-radial from-[#8b5cf6]/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-[#8b5cf6] text-sm font-medium uppercase tracking-wider">
            Contests
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">
            我们的<span className="text-gradient">比赛</span>
          </h2>
          <p className="mt-4 text-[#94a3b8] max-w-2xl mx-auto">
            精心设计的系列公开赛，为 OIer 提供高质量的竞赛体验
          </p>
        </div>

        {/* Contest Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {contests.map((contest, index) => (
            <div
              key={contest.round}
              className={`group relative rounded-xl bg-[#0f172a] border border-[#1e293b] overflow-hidden transition-all duration-500 hover:border-[#6366f1]/50 hover:-translate-y-2 hover:glow-card ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Card Header */}
              <div className="relative p-6 border-b border-[#1e293b]">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <Badge
                      variant="secondary"
                      className="bg-[#6366f1]/10 text-[#6366f1] border border-[#6366f1]/30"
                    >
                      Round {contest.round}
                    </Badge>
                    <h3 className="mt-2 text-xl font-bold text-white group-hover:text-gradient transition-all">
                      {contest.title}
                    </h3>
                  </div>
                  <Trophy className="w-6 h-6 text-[#6366f1] opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="flex flex-wrap gap-3 text-sm text-[#94a3b8]">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{contest.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{contest.duration}</span>
                  </div>
                </div>

                {contest.collab && (
                  <div className="mt-3 text-xs text-[#64748b]">
                    合作: {contest.collab}
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6">
                {/* Stats */}
                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center gap-1 text-[#94a3b8]">
                    <Users className="w-4 h-4" />
                    <span>{contest.participants} 人参赛</span>
                  </div>
                  <span className="text-[#64748b]">{contest.problems} 题</span>
                </div>

                {/* Difficulty */}
                <div className="mb-4">
                  <span className="text-xs text-[#64748b]">难度范围</span>
                  <p className="text-sm text-[#94a3b8]">{contest.difficulty}</p>
                </div>

                {/* Problem List */}
                <div>
                  <span className="text-xs text-[#64748b]">题目列表</span>
                  <div className="mt-2 space-y-1">
                    {contest.problemList.map((problem, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-sm text-[#94a3b8] hover:text-white transition-colors"
                      >
                        <span className="w-5 h-5 rounded bg-[#1e293b] flex items-center justify-center text-xs">
                          {String.fromCharCode(65 + i)}
                        </span>
                        <span className="truncate">{problem}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-6 py-4 bg-[#1e293b]/30 border-t border-[#1e293b]">
                <div className="flex items-center justify-between">
                  <Badge
                    variant="outline"
                    className="text-[#22c55e] border-[#22c55e]/30"
                  >
                    {contest.status}
                  </Badge>
                  <a
                    href="https://www.luogu.com.cn/team/112044"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-[#6366f1] hover:text-[#8b5cf6] transition-colors"
                  >
                    查看详情
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
