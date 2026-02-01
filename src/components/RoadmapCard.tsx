import React from "react";
import { Link } from "react-router-dom";
import { Clock, BookOpen, ChevronRight } from "lucide-react";
import { getDifficultyColor } from "@/utils/helpers";
import type { Roadmap } from "@/services/mockData";

interface RoadmapCardProps {
  roadmap: Roadmap;
}

const RoadmapCard: React.FC<RoadmapCardProps> = ({ roadmap }) => {
  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 border border-base-200 group">
      <div className="card-body">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="badge badge-outline badge-sm">{roadmap.category}</span>
              <span className={`badge badge-sm ${getDifficultyColor(roadmap.difficulty)}`}>
                {roadmap.difficulty}
              </span>
            </div>
            <h3 className="card-title text-lg font-heading group-hover:text-primary transition-colors">
              {roadmap.title}
            </h3>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-base-content/70 mt-2 line-clamp-2">
          {roadmap.description}
        </p>

        {/* Milestones Preview */}
        <div className="mt-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {roadmap.milestones.map((milestone, index) => (
              <React.Fragment key={milestone}>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      roadmap.progress && (index + 1) / roadmap.milestones.length * 100 <= roadmap.progress
                        ? "bg-success"
                        : "bg-base-300"
                    }`}
                  />
                  <span className="text-xs text-base-content/60 whitespace-nowrap">
                    {milestone}
                  </span>
                </div>
                {index < roadmap.milestones.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-base-content/30 flex-shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Progress Bar (if enrolled) */}
        {roadmap.progress !== undefined && (
          <div className="mt-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-base-content/60">Progress</span>
              <span className="text-xs font-medium">{roadmap.progress}%</span>
            </div>
            <progress
              className="progress progress-success w-full"
              value={roadmap.progress}
              max="100"
            />
          </div>
        )}

        {/* Meta Info */}
        <div className="flex items-center gap-4 mt-4 text-sm text-base-content/60">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{roadmap.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            <span>{roadmap.skillCount} skills</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="card-actions justify-end mt-4">
          <Link
            to={`/roadmaps/${roadmap.id}`}
            className="btn btn-primary btn-sm"
          >
            {roadmap.progress !== undefined ? "Continue" : "Start Path"}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoadmapCard;
