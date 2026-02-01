import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import StatsCard from "@/components/StatsCard";
import ProgressLineChart from "@/components/ProgressLineChart";
import ProgressHeatmap from "@/components/ProgressHeatmap";
import CourseCard from "@/components/CourseCard";
import { mockWeeklyProgress, mockCourses } from "@/services/mockData";
import {
  Flame,
  CheckCircle,
  Clock,
  TrendingUp,
  ArrowRight,
  BookOpen,
  Target,
  Calendar,
  Sparkles,
} from "lucide-react";

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  // Check if user is new (no progress)
  const isNewUser = user && user.totalHours === 0;

  const enrolledCourses = mockCourses.filter((course) => course.enrolled);

  if (isNewUser) {
    return (
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="card bg-gradient-to-r from-primary to-secondary text-primary-content">
          <div className="card-body text-center py-12">
            <Sparkles className="w-12 h-12 mx-auto mb-4" />
            <h1 className="text-3xl font-heading font-bold mb-2">
              Welcome to AI-Skill-Path-Generator! 🎉
            </h1>
            <p className="text-primary-content/80 max-w-lg mx-auto mb-6">
              You're about to embark on an exciting learning journey. Let's get you started!
            </p>
          </div>
        </div>

        {/* Getting Started Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card bg-base-100 border border-base-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="card-body text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold mb-2">1. Set Your Goals</h3>
              <p className="text-base-content/60 text-sm mb-4">
                Complete a quick skill assessment to help us create your personalized path.
              </p>
              <Link to="/skill-gap" className="btn btn-primary btn-sm">
                Take Assessment
              </Link>
            </div>
          </div>

          <div className="card bg-base-100 border border-base-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="card-body text-center">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-heading font-semibold mb-2">2. Explore Paths</h3>
              <p className="text-base-content/60 text-sm mb-4">
                Browse our curated skill paths and find the perfect one for your goals.
              </p>
              <Link to="/skill-paths" className="btn btn-secondary btn-sm">
                Browse Paths
              </Link>
            </div>
          </div>

          <div className="card bg-base-100 border border-base-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="card-body text-center">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-heading font-semibold mb-2">3. Start Learning</h3>
              <p className="text-base-content/60 text-sm mb-4">
                Get your daily plan and begin making progress toward your goals.
              </p>
              <Link to="/daily-plan" className="btn btn-accent btn-sm">
                View Plan
              </Link>
            </div>
          </div>
        </div>

        {/* Recommended Courses */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-heading font-bold">Recommended For You</h2>
            <Link to="/skill-paths" className="btn btn-ghost btn-sm gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCourses.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} showProgress={false} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Learning Streak"
          value={`${user?.streak || 0} days`}
          description="Keep it up!"
          icon={<Flame className="w-8 h-8" />}
          trend="up"
          trendValue="+3"
        />
        <StatsCard
          title="Skills Completed"
          value={user?.skillsCompleted || 0}
          description="Great progress"
          icon={<CheckCircle className="w-8 h-8" />}
          trend="up"
          trendValue="+2 this week"
        />
        <StatsCard
          title="Hours Learned"
          value={`${user?.totalHours || 0}h`}
          description="Total time invested"
          icon={<Clock className="w-8 h-8" />}
          trend="up"
          trendValue="+12h this week"
        />
        <StatsCard
          title="Current Level"
          value={user?.level || "Beginner"}
          description="Keep learning!"
          icon={<TrendingUp className="w-8 h-8" />}
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ProgressLineChart
          data={mockWeeklyProgress}
          xKey="day"
          yKey="hours"
          title="Learning Hours This Week"
        />
        <div className="card bg-base-100 border border-base-200 shadow-sm">
          <div className="card-body">
            <h3 className="card-title text-lg font-heading mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 gap-3">
              <Link
                to="/skill-paths"
                className="btn btn-primary justify-start gap-3"
              >
                <BookOpen className="w-5 h-5" />
                Continue Learning
              </Link>
              <Link
                to="/roadmaps"
                className="btn btn-outline justify-start gap-3"
              >
                <Target className="w-5 h-5" />
                Explore New Paths
              </Link>
              <Link
                to="/daily-plan"
                className="btn btn-outline justify-start gap-3"
              >
                <Calendar className="w-5 h-5" />
                View Daily Plan
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Heatmap */}
      <ProgressHeatmap title="Your Activity This Year" />

      {/* Continue Learning */}
      {enrolledCourses.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-heading font-bold">Continue Learning</h2>
            <Link to="/skill-paths" className="btn btn-ghost btn-sm gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.slice(0, 3).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
