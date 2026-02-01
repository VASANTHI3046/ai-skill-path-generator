import React, { useState } from "react";
import { mockSkillsGap, mockCourses } from "@/services/mockData";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { Target, AlertCircle, CheckCircle, BookOpen, ArrowRight } from "lucide-react";
import { getDifficultyColor } from "@/utils/helpers";

const SkillGap: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState("Full Stack Developer");

  const roles = [
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Data Scientist",
    "DevOps Engineer",
    "Mobile Developer",
  ];

  // Prepare radar chart data
  const radarData = mockSkillsGap.slice(0, 6).map((skill) => ({
    skill: skill.name,
    current: skill.currentLevel,
    required: skill.requiredLevel,
  }));

  // Separate skills by gap status
  const masteredSkills = mockSkillsGap.filter(
    (s) => s.currentLevel >= s.requiredLevel
  );
  const gapSkills = mockSkillsGap.filter(
    (s) => s.currentLevel < s.requiredLevel
  );

  // Sort gap skills by priority (largest gap first)
  const prioritizedGapSkills = [...gapSkills].sort(
    (a, b) => (b.requiredLevel - b.currentLevel) - (a.requiredLevel - a.currentLevel)
  );

  // Get recommended courses based on gap skills
  const recommendedCourses = mockCourses.filter((course) =>
    gapSkills.some(
      (skill) =>
        course.title.toLowerCase().includes(skill.name.toLowerCase()) ||
        course.category.toLowerCase().includes(skill.category.toLowerCase())
    )
  ).slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-base-content">
            Skill Gap Analysis
          </h1>
          <p className="text-base-content/60 mt-1">
            Compare your current skills against your target role requirements
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          <select
            className="select select-bordered"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
          >
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat bg-base-100 rounded-box border border-base-200 shadow-sm">
          <div className="stat-figure text-success">
            <CheckCircle className="w-8 h-8" />
          </div>
          <div className="stat-title">Mastered Skills</div>
          <div className="stat-value text-success">{masteredSkills.length}</div>
          <div className="stat-desc">Meeting requirements</div>
        </div>
        <div className="stat bg-base-100 rounded-box border border-base-200 shadow-sm">
          <div className="stat-figure text-warning">
            <AlertCircle className="w-8 h-8" />
          </div>
          <div className="stat-title">Skills to Improve</div>
          <div className="stat-value text-warning">{gapSkills.length}</div>
          <div className="stat-desc">Below target level</div>
        </div>
        <div className="stat bg-base-100 rounded-box border border-base-200 shadow-sm">
          <div className="stat-figure text-primary">
            <Target className="w-8 h-8" />
          </div>
          <div className="stat-title">Overall Match</div>
          <div className="stat-value text-primary">
            {Math.round((masteredSkills.length / mockSkillsGap.length) * 100)}%
          </div>
          <div className="stat-desc">For {selectedRole}</div>
        </div>
      </div>

      {/* Radar Chart */}
      <div className="card bg-base-100 border border-base-200 shadow-sm">
        <div className="card-body">
          <h3 className="card-title text-lg font-heading mb-4">
            Skills Comparison
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid className="stroke-base-300" />
                <PolarAngleAxis dataKey="skill" className="text-xs" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar
                  name="Current"
                  dataKey="current"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.3}
                />
                <Radar
                  name="Required"
                  dataKey="required"
                  stroke="#E5E7EB"
                  fill="#E5E7EB"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span className="text-sm text-base-content/70">Your Level</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-base-300" />
              <span className="text-sm text-base-content/70">Required Level</span>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Gap Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Priority Skills to Improve */}
        <div className="card bg-base-100 border border-base-200 shadow-sm">
          <div className="card-body">
            <h3 className="card-title text-lg font-heading mb-4">
              <AlertCircle className="w-5 h-5 text-warning" />
              Priority Skills to Improve
            </h3>
            <div className="space-y-4">
              {prioritizedGapSkills.map((skill) => {
                const gap = skill.requiredLevel - skill.currentLevel;
                return (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{skill.name}</span>
                        <span className="badge badge-outline badge-sm">
                          {skill.category}
                        </span>
                      </div>
                      <span className="text-sm text-warning">
                        -{gap}% gap
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <progress
                        className="progress progress-warning flex-1"
                        value={skill.currentLevel}
                        max="100"
                      />
                      <span className="text-xs text-base-content/60 w-20 text-right">
                        {skill.currentLevel}% / {skill.requiredLevel}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mastered Skills */}
        <div className="card bg-base-100 border border-base-200 shadow-sm">
          <div className="card-body">
            <h3 className="card-title text-lg font-heading mb-4">
              <CheckCircle className="w-5 h-5 text-success" />
              Mastered Skills
            </h3>
            <div className="space-y-4">
              {masteredSkills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{skill.name}</span>
                      <span className="badge badge-outline badge-sm">
                        {skill.category}
                      </span>
                    </div>
                    <span className="text-sm text-success">✓ Complete</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <progress
                      className="progress progress-success flex-1"
                      value={skill.currentLevel}
                      max="100"
                    />
                    <span className="text-xs text-base-content/60 w-20 text-right">
                      {skill.currentLevel}%
                    </span>
                  </div>
                </div>
              ))}
              {masteredSkills.length === 0 && (
                <p className="text-base-content/60 text-center py-4">
                  Keep learning to master skills!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Courses */}
      <div className="card bg-base-100 border border-base-200 shadow-sm">
        <div className="card-body">
          <h3 className="card-title text-lg font-heading mb-4">
            <BookOpen className="w-5 h-5 text-primary" />
            Recommended Courses to Fill Gaps
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendedCourses.map((course) => (
              <div
                key={course.id}
                className="p-4 rounded-lg border border-base-200 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="badge badge-outline badge-sm">{course.category}</span>
                  <span className={`badge badge-sm ${getDifficultyColor(course.difficulty)}`}>
                    {course.difficulty}
                  </span>
                </div>
                <h4 className="font-medium line-clamp-2 mb-2">{course.title}</h4>
                <p className="text-sm text-base-content/60 mb-3">{course.duration}</p>
                <button className="btn btn-primary btn-sm w-full gap-1">
                  Start Learning
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillGap;
