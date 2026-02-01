import React, { useMemo, useState } from "react";
import { generateHeatmapData, ActivityDay } from "@/services/mockData";

interface ProgressHeatmapProps {
  data?: ActivityDay[];
  title?: string;
}

const ProgressHeatmap: React.FC<ProgressHeatmapProps> = ({
  data,
  title = "Activity Heatmap",
}) => {
  const [tooltip, setTooltip] = useState<{
    visible: boolean;
    x: number;
    y: number;
    date: string;
    hours: number;
  }>({
    visible: false,
    x: 0,
    y: 0,
    date: "",
    hours: 0,
  });

  const heatmapData = useMemo(() => data || generateHeatmapData(), [data]);

  const getLevelColor = (level: number): string => {
    switch (level) {
      case 0:
        return "bg-base-300";
      case 1:
        return "bg-success/30";
      case 2:
        return "bg-success/50";
      case 3:
        return "bg-success/70";
      case 4:
        return "bg-success";
      default:
        return "bg-base-300";
    }
  };

  const formatDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Group data by weeks
  const weeks = useMemo(() => {
    const result: ActivityDay[][] = [];
    let currentWeek: ActivityDay[] = [];

    // Find the first Sunday to start
    const firstDate = new Date(heatmapData[0].date);
    const startDay = firstDate.getDay();

    // Add empty slots for days before the first date
    for (let i = 0; i < startDay; i++) {
      currentWeek.push({ date: "", level: 0, hours: 0 });
    }

    heatmapData.forEach((day) => {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        result.push(currentWeek);
        currentWeek = [];
      }
    });

    if (currentWeek.length > 0) {
      // Fill remaining days in the last week
      while (currentWeek.length < 7) {
        currentWeek.push({ date: "", level: 0, hours: 0 });
      }
      result.push(currentWeek);
    }

    return result;
  }, [heatmapData]);

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  // Calculate total hours
  const totalHours = useMemo(
    () => heatmapData.reduce((sum, day) => sum + day.hours, 0).toFixed(1),
    [heatmapData]
  );

  const handleMouseEnter = (
    e: React.MouseEvent<HTMLDivElement>,
    day: ActivityDay
  ) => {
    if (!day.date) return;

    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({
      visible: true,
      x: rect.left + rect.width / 2,
      y: rect.top - 10,
      date: day.date,
      hours: day.hours,
    });
  };

  const handleMouseLeave = () => {
    setTooltip((prev) => ({ ...prev, visible: false }));
  };

  return (
    <div className="card bg-base-100 border border-base-200 shadow-sm">
      <div className="card-body">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h3 className="card-title text-lg font-heading">{title}</h3>
          <div className="text-sm text-base-content/60">
            <span className="font-medium text-base-content">{totalHours}</span> hours in the last year
          </div>
        </div>

        {/* Heatmap Container */}
        <div className="overflow-x-auto pb-2">
          <div className="min-w-[750px]">
            {/* Month Labels */}
            <div className="flex mb-1 ml-8">
              {months.map((month, index) => (
                <div
                  key={month}
                  className="text-xs text-base-content/50"
                  style={{ width: `${100 / 12}%` }}
                >
                  {month}
                </div>
              ))}
            </div>

            {/* Grid */}
            <div className="flex">
              {/* Day Labels */}
              <div className="flex flex-col justify-around pr-2 py-1">
                {days.map((day, index) => (
                  <span
                    key={day}
                    className={`text-xs text-base-content/50 h-3 ${
                      index % 2 === 1 ? "" : "invisible"
                    }`}
                  >
                    {day}
                  </span>
                ))}
              </div>

              {/* Heatmap Grid */}
              <div className="flex gap-[3px] flex-1">
                {weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="flex flex-col gap-[3px]">
                    {week.map((day, dayIndex) => (
                      <div
                        key={`${weekIndex}-${dayIndex}`}
                        className={`w-3 h-3 rounded-sm ${
                          day.date ? getLevelColor(day.level) : "bg-transparent"
                        } ${day.date ? "cursor-pointer hover:ring-2 hover:ring-primary/50" : ""}`}
                        onMouseEnter={(e) => handleMouseEnter(e, day)}
                        onMouseLeave={handleMouseLeave}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-end gap-2 mt-4">
              <span className="text-xs text-base-content/50">Less</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <div
                  key={level}
                  className={`w-3 h-3 rounded-sm ${getLevelColor(level)}`}
                />
              ))}
              <span className="text-xs text-base-content/50">More</span>
            </div>
          </div>
        </div>

        {/* Tooltip */}
        {tooltip.visible && (
          <div
            className="fixed z-50 bg-base-100 border border-base-300 rounded-lg shadow-lg p-2 pointer-events-none transform -translate-x-1/2 -translate-y-full"
            style={{ left: tooltip.x, top: tooltip.y }}
          >
            <p className="text-xs font-medium">{formatDate(tooltip.date)}</p>
            <p className="text-xs text-primary">
              {tooltip.hours.toFixed(1)} hours
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProgressHeatmap;
