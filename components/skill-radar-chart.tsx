"use client";

import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";

type SkillRadarChartProps = {
  data: { subject: string; score: number; fullMark: number }[];
};

export function SkillRadarChart({ data }: SkillRadarChartProps) {
  return (
    <div className="h-[280px] w-full">
      <ResponsiveContainer height="100%" width="100%">
        <RadarChart cx="50%" cy="50%" data={data} outerRadius="75%">
          <PolarGrid stroke="rgba(148, 163, 184, 0.35)" />
          <PolarAngleAxis
            dataKey="subject"
            stroke="rgba(71, 85, 105, 0.9)"
            tick={{ fontSize: 12, fill: "currentColor" }}
          />
          <Radar
            dataKey="score"
            fill="rgba(34, 211, 238, 0.35)"
            fillOpacity={1}
            name="Signal fit"
            stroke="rgba(14, 165, 233, 1)"
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
