import React, { ReactNode } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: ReactNode;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  variant?: "default" | "primary" | "secondary" | "accent";
}

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  description,
  icon,
  trend,
  trendValue,
  variant = "default",
}) => {
  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-success" />;
      case "down":
        return <TrendingDown className="w-4 h-4 text-error" />;
      case "neutral":
        return <Minus className="w-4 h-4 text-base-content/50" />;
      default:
        return null;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case "up":
        return "text-success";
      case "down":
        return "text-error";
      default:
        return "text-base-content/50";
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
        return "bg-primary text-primary-content";
      case "secondary":
        return "bg-secondary text-secondary-content";
      case "accent":
        return "bg-accent text-accent-content";
      default:
        return "bg-base-100";
    }
  };

  return (
    <div className={`stat rounded-box shadow-sm border border-base-200 ${getVariantStyles()}`}>
      {icon && (
        <div className={`stat-figure ${variant === "default" ? "text-primary" : ""}`}>
          {icon}
        </div>
      )}
      <div className={`stat-title ${variant !== "default" ? "opacity-80" : "text-base-content/60"}`}>
        {title}
      </div>
      <div className={`stat-value ${variant !== "default" ? "" : "text-base-content"}`}>
        {value}
      </div>
      {(description || trendValue) && (
        <div className={`stat-desc flex items-center gap-1 ${variant !== "default" ? "opacity-80" : ""}`}>
          {trend && getTrendIcon()}
          {trendValue && (
            <span className={getTrendColor()}>{trendValue}</span>
          )}
          {description && (
            <span className={trendValue ? "ml-1" : ""}>{description}</span>
          )}
        </div>
      )}
    </div>
  );
};

export default StatsCard;
