import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import StatsCard from "@/components/StatsCard";
import ProgressLineChart from "@/components/ProgressLineChart";
import { mockMonthlyProgress, mockAchievements, mockSkillsGap } from "@/services/mockData";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { Trophy, Target, Clock, Flame, Award } from "lucide-react";

const Progress: React.FC = () => {
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState<"week" | "month" | "year">("month");

  // Calculate overall completion
  const totalSkills = mockSkillsGap.length;
  const completedSkills = mockSkillsGap.filter(
    (s) => s.currentLevel >= s.requiredLevel
  ).length;
  const overallCompletion = Math.round((completedSkills / totalSkills) * 100);

  // Category breakdown data
  const categoryData = [
    { name: "Languages", value: 35, color: "#3B82F6" },
    { name: "Frameworks", value: 25, color: "#8B5CF6" },
    { name: "Backend", value: 20, color: "#06B6D4" },
    { name: "DevOps", value: 12, color: "#10B981" },
    { name: "Other", value: 8, color: "#F59E0B" },
  ];

  // Bar chart data for skills
  const skillsBarData = mockSkillsGap.map((skill) => ({
    name: skill.name,
    current: skill.currentLevel,
    required: skill.requiredLevel,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-base-content">
            Progress Tracking
          </h1>
          <p className="text-base-content/60 mt-1">
            Monitor your learning journey and achievements
          </p>
        </div>
        <div className="flex gap-1 bg-base-200 rounded-lg p-1">
          {(["week", "month", "year"] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`btn btn-sm ${
                timeRange === range ? "btn-primary" : "btn-ghost"
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Overall Progress"
          value={`${overallCompletion}%`}
          description="Toward your goal"
          icon={<Target className="w-8 h-8" />}
          trend="up"
          trendValue="+5%"
        />
        <StatsCard
          title="Learning Streak"
          value={`${user?.streak || 0} days`}
          description="Personal best: 30 days"
          icon={<Flame className="w-8 h-8" />}
          trend="up"
          trendValue="+3"
        />
        <StatsCard
          title="Total Hours"
          value={`${user?.totalHours || 0}h`}
          description="This month: 28h"
          icon={<Clock className="w-8 h-8" />}
          trend="up"
          trendValue="+12h"
        />
        <StatsCard
          title="Achievements"
          value={mockAchievements.filter((a) => a.earned).length}
          description={`of ${mockAchievements.length} unlocked`}
          icon={<Trophy className="w-8 h-8" />}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Completion Radial */}
        <div className="card bg-base-100 border border-base-200 shadow-sm">
          <div className="card-body">
            <h3 className="card-title text-lg font-heading">Overall Completion</h3>
            <div className="flex items-center justify-center py-8">
              <div
                className="radial-progress text-primary"
                style={{
                  "--value": overallCompletion,
                  "--size": "12rem",
                  "--thickness": "1rem",
                } as React.CSSProperties}
                role="progressbar"
              >
                <div className="text-center">
                  <div className="text-4xl font-heading font-bold">{overallCompletion}%</div>
                  <div className="text-sm text-base-content/60">Complete</div>
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-8 text-sm">
              <div className="text-center">
                <div className="font-bold text-success">{completedSkills}</div>
                <div className="text-base-content/60">Mastered</div>
              </div>
              <div className="text-center">
                <div className="font-bold text-warning">{totalSkills - completedSkills}</div>
                <div className="text-base-content/60">In Progress</div>
              </div>
            </div>
          </div>
        </div>

        {/* Time by Category Pie Chart */}
        <div className="card bg-base-100 border border-base-200 shadow-sm">
          <div className="card-body">
            <h3 className="card-title text-lg font-heading">Time by Category</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-base-100 border border-base-300 rounded-lg shadow-lg p-2">
                            <p className="font-medium">{payload[0].name}</p>
                            <p className="text-primary">{payload[0].value}%</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-2">
              {categoryData.map((cat) => (
                <div key={cat.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="text-sm text-base-content/70">{cat.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Progress Chart */}
      <ProgressLineChart
        data={mockMonthlyProgress}
        xKey="month"
        yKey="hours"
        title="Learning Hours Over Time"
        height={250}
      />

      {/* Skills Progress */}
      <div className="card bg-base-100 border border-base-200 shadow-sm">
        <div className="card-body">
          <h3 className="card-title text-lg font-heading mb-4">Skills Progress</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillsBarData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" className="stroke-base-300" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis dataKey="name" type="category" width={80} className="text-xs" />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-base-100 border border-base-300 rounded-lg shadow-lg p-2">
                          <p className="font-medium">{label}</p>
                          <p className="text-primary">Current: {payload[0].value}%</p>
                          <p className="text-base-content/60">Required: {payload[1].value}%</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="current" fill="#3B82F6" radius={[0, 4, 4, 0]} />
                <Bar dataKey="required" fill="#E5E7EB" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="card bg-base-100 border border-base-200 shadow-sm">
        <div className="card-body">
          <h3 className="card-title text-lg font-heading mb-4">Achievements</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {mockAchievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`text-center p-4 rounded-lg border ${
                  achievement.earned
                    ? "border-primary bg-primary/5"
                    : "border-base-300 opacity-50"
                }`}
              >
                <div className="text-3xl mb-2">{achievement.icon}</div>
                <div className="font-medium text-sm">{achievement.title}</div>
                <div className="text-xs text-base-content/60 mt-1">
                  {achievement.earned ? (
                    <span className="text-success">Earned</span>
                  ) : (
                    <span>Locked</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Progress;
