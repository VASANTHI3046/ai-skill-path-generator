import React, { useState } from "react";
import { mockDailyTasks } from "@/services/mockData";
import { getTodayFormatted, getRandomQuote } from "@/utils/helpers";
import { Flame, BookOpen, Code, HelpCircle, CheckCircle, Clock, Quote } from "lucide-react";

interface Task {
  id: string;
  title: string;
  description: string;
  estimatedTime: string;
  completed: boolean;
  type: "course" | "practice" | "quiz";
}

const DailyPlan: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(mockDailyTasks);
  const todayDate = getTodayFormatted();
  const motivationalQuote = getRandomQuote();

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const completionPercentage = Math.round((completedCount / totalCount) * 100);

  const toggleTask = (taskId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const getTaskIcon = (type: string) => {
    switch (type) {
      case "course":
        return <BookOpen className="w-5 h-5" />;
      case "practice":
        return <Code className="w-5 h-5" />;
      case "quiz":
        return <HelpCircle className="w-5 h-5" />;
      default:
        return <CheckCircle className="w-5 h-5" />;
    }
  };

  const getTaskColor = (type: string) => {
    switch (type) {
      case "course":
        return "text-primary";
      case "practice":
        return "text-secondary";
      case "quiz":
        return "text-accent";
      default:
        return "text-base-content";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-base-content">
            Daily Plan
          </h1>
          <p className="text-base-content/60 mt-1">{todayDate}</p>
        </div>
        <div className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg">
          <Flame className="w-5 h-5" />
          <span className="font-medium">15 Day Streak! 🔥</span>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="card bg-base-100 border border-base-200 shadow-sm">
        <div className="card-body">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-heading font-semibold text-lg">Today's Progress</h3>
              <p className="text-base-content/60">
                {completedCount} of {totalCount} tasks completed
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div
                className="radial-progress text-primary"
                style={{
                  "--value": completionPercentage,
                  "--size": "4rem",
                  "--thickness": "0.5rem",
                } as React.CSSProperties}
                role="progressbar"
              >
                <span className="text-sm font-bold">{completionPercentage}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Task List */}
      <div className="card bg-base-100 border border-base-200 shadow-sm">
        <div className="card-body">
          <h3 className="card-title text-lg font-heading mb-4">Today's Tasks</h3>
          <div className="space-y-4">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`flex items-start gap-4 p-4 rounded-lg border transition-all duration-200 ${
                  task.completed
                    ? "bg-success/5 border-success/30"
                    : "bg-base-100 border-base-200 hover:border-primary/30"
                }`}
              >
                <label className="cursor-pointer mt-1">
                  <input
                    type="checkbox"
                    className="checkbox checkbox-primary"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                  />
                </label>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={getTaskColor(task.type)}>
                      {getTaskIcon(task.type)}
                    </span>
                    <span className="badge badge-sm badge-outline capitalize">
                      {task.type}
                    </span>
                  </div>
                  <h4
                    className={`font-medium ${
                      task.completed ? "line-through text-base-content/50" : ""
                    }`}
                  >
                    {task.title}
                  </h4>
                  <p
                    className={`text-sm mt-1 ${
                      task.completed
                        ? "text-base-content/40"
                        : "text-base-content/60"
                    }`}
                  >
                    {task.description}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-sm text-base-content/60 shrink-0">
                  <Clock className="w-4 h-4" />
                  <span>{task.estimatedTime}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Motivational Quote */}
      <div className="card bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
        <div className="card-body">
          <div className="flex gap-4">
            <Quote className="w-8 h-8 text-primary shrink-0" />
            <div>
              <p className="text-base-content italic">{motivationalQuote}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat bg-base-100 rounded-box border border-base-200 shadow-sm">
          <div className="stat-figure text-primary">
            <BookOpen className="w-8 h-8" />
          </div>
          <div className="stat-title">Course Tasks</div>
          <div className="stat-value text-primary">
            {tasks.filter((t) => t.type === "course").length}
          </div>
        </div>
        <div className="stat bg-base-100 rounded-box border border-base-200 shadow-sm">
          <div className="stat-figure text-secondary">
            <Code className="w-8 h-8" />
          </div>
          <div className="stat-title">Practice Tasks</div>
          <div className="stat-value text-secondary">
            {tasks.filter((t) => t.type === "practice").length}
          </div>
        </div>
        <div className="stat bg-base-100 rounded-box border border-base-200 shadow-sm">
          <div className="stat-figure text-accent">
            <HelpCircle className="w-8 h-8" />
          </div>
          <div className="stat-title">Quizzes</div>
          <div className="stat-value text-accent">
            {tasks.filter((t) => t.type === "quiz").length}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailyPlan;
