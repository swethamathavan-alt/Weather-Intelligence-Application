import React from 'react';
import {
  Umbrella,
  Sun,
  SunMedium,
  Shirt,
  Wind,
  Activity,
  Zap,
  Sparkles,
  CloudSun,
  Flame,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import { PlanningRecommendation } from '../types/weather';

interface RecommendationsProps {
  recommendations: PlanningRecommendation[];
}

export const RecommendationIcon: React.FC<{ iconName: string; className?: string }> = ({
  iconName,
  className = 'w-5 h-5',
}) => {
  switch (iconName) {
    case 'Umbrella':
      return <Umbrella className={className} />;
    case 'Sun':
      return <Sun className={className} />;
    case 'SunMedium':
      return <SunMedium className={className} />;
    case 'CloudSun':
      return <CloudSun className={className} />;
    case 'Shirt':
      return <Shirt className={className} />;
    case 'Flame':
      return <Flame className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Wind':
      return <Wind className={className} />;
    case 'Activity':
      return <Activity className={className} />;
    case 'Zap':
      return <Zap className={className} />;
    default:
      return <Sparkles className={className} />;
  }
};

export const Recommendations: React.FC<RecommendationsProps> = ({ recommendations }) => {
  if (!recommendations || recommendations.length === 0) return null;

  const getSeverityStyle = (severity: PlanningRecommendation['severity']) => {
    switch (severity) {
      case 'alert':
        return {
          cardBg: 'bg-slate-950/80 border-rose-500/30',
          badgeBg: 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
          iconBg: 'bg-rose-500 text-white shadow-lg shadow-rose-500/20',
        };
      case 'warning':
        return {
          cardBg: 'bg-slate-950/80 border-amber-500/30',
          badgeBg: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
          iconBg: 'bg-amber-500 text-white shadow-lg shadow-amber-500/20',
        };
      case 'positive':
        return {
          cardBg: 'bg-slate-950/80 border-emerald-500/30',
          badgeBg: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
          iconBg: 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20',
        };
      default:
        return {
          cardBg: 'bg-slate-950/80 border-slate-800',
          badgeBg: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
          iconBg: 'bg-blue-600 text-white shadow-lg shadow-blue-500/20',
        };
    }
  };

  return (
    <div id="planning-recommendations-section" className="bg-slate-900 border border-slate-800 rounded-[2rem] p-6 sm:p-8 shadow-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white tracking-tight flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-blue-500" />
          <span>Smart Planning Recommendations</span>
        </h3>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
          AI Insights
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {recommendations.map((rec) => {
          const style = getSeverityStyle(rec.severity);

          return (
            <div
              key={rec.id}
              className={`p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${style.cardBg}`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className={`p-2.5 rounded-xl ${style.iconBg} shrink-0`}>
                    <RecommendationIcon iconName={rec.icon} className="w-5 h-5" />
                  </div>

                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${style.badgeBg}`}>
                    {rec.severity === 'positive' ? 'Favorable' : rec.severity}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-bold text-white tracking-tight">
                    {rec.title}
                  </h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {rec.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center space-x-1.5 text-[11px] text-slate-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span>Forecast-driven recommendation</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
