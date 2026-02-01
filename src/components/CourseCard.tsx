import React from "react";
import { Link } from "react-router-dom";
import { Clock, Users, Star } from "lucide-react";
import { getDifficultyColor } from "@/utils/helpers";
import type { Course } from "@/services/mockData";

interface CourseCardProps {
  course: Course;
  showProgress?: boolean;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, showProgress = true }) => {
  return (
    <div className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 border border-base-200 group">
      {/* Thumbnail */}
      <figure className="relative overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <span className={`badge ${getDifficultyColor(course.difficulty)}`}>
            {course.difficulty}
          </span>
        </div>
        {course.enrolled && (
          <div className="absolute top-3 left-3">
            <span className="badge badge-primary">Enrolled</span>
          </div>
        )}
      </figure>

      <div className="card-body">
        {/* Category Badge */}
        <div className="flex items-center gap-2 mb-1">
          <span className="badge badge-outline badge-sm">{course.category}</span>
        </div>

        {/* Title */}
        <h3 className="card-title text-lg font-heading line-clamp-2 group-hover:text-primary transition-colors">
          {course.title}
        </h3>

        {/* Instructor */}
        <p className="text-sm text-base-content/60">by {course.instructor}</p>

        {/* Description */}
        <p className="text-sm text-base-content/70 line-clamp-2 mt-1">
          {course.description}
        </p>

        {/* Meta Info */}
        <div className="flex items-center gap-4 mt-3 text-sm text-base-content/60">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{(course.students / 1000).toFixed(1)}k</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-warning fill-warning" />
            <span>{course.rating}</span>
          </div>
        </div>

        {/* Progress Bar */}
        {showProgress && course.enrolled && course.progress !== undefined && (
          <div className="mt-4">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-base-content/60">Progress</span>
              <span className="text-xs font-medium">{course.progress}%</span>
            </div>
            <progress
              className="progress progress-primary w-full"
              value={course.progress}
              max="100"
            />
          </div>
        )}

        {/* Action Button */}
        <div className="card-actions justify-end mt-4">
          <Link
            to={`/skill-paths/${course.id}`}
            className="btn btn-primary btn-sm"
          >
            {course.enrolled ? "Continue" : "View Course"}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
