import React from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { mockTestimonials } from "@/services/mockData";
import {
  Zap,
  Map,
  Target,
  MessageSquare,
  TrendingUp,
  Calendar,
  Users,
  ArrowRight,
  CheckCircle,
  Star,
} from "lucide-react";

const Landing: React.FC = () => {
  const features = [
    {
      icon: Map,
      title: "AI-Generated Roadmaps",
      description: "Get personalized learning paths tailored to your goals and current skill level.",
    },
    {
      icon: Target,
      title: "Skill Gap Analysis",
      description: "Identify exactly what you need to learn to reach your target role.",
    },
    {
      icon: MessageSquare,
      title: "Interview Practice",
      description: "Practice with AI-powered mock interviews and get instant feedback.",
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description: "Visualize your learning journey with detailed analytics and insights.",
    },
    {
      icon: Calendar,
      title: "Daily Learning Plans",
      description: "Stay on track with personalized daily tasks and goals.",
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Connect with fellow learners, share experiences, and grow together.",
    },
  ];

  const howItWorks = [
    {
      step: "01",
      title: "Set Your Goal",
      description: "Tell us about your career aspirations and current skills.",
    },
    {
      step: "02",
      title: "Get Your Custom Path",
      description: "Our AI creates a personalized roadmap just for you.",
    },
    {
      step: "03",
      title: "Track & Achieve",
      description: "Follow your path, track progress, and reach your goals.",
    },
  ];

  return (
    <div className="min-h-screen bg-base-100">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-base-100 to-secondary/10 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Zap className="w-10 h-10 text-primary" />
              <span className="badge badge-primary badge-lg font-medium">AI-Powered Learning</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-base-content mb-6">
              Master Any Skill with{" "}
              <span className="text-primary">AI-Powered</span> Learning Paths
            </h1>
            <p className="text-lg md:text-xl text-base-content/70 mb-10 max-w-2xl mx-auto">
              Your personalized roadmap to success. Get AI-generated learning paths, 
              skill gap analysis, and interview practice — all in one platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn btn-primary btn-lg gap-2">
                Start Learning Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/login" className="btn btn-outline btn-lg">
                Explore Paths
              </Link>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-heading font-bold text-primary">50K+</div>
                <div className="text-sm text-base-content/60">Active Learners</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-heading font-bold text-primary">200+</div>
                <div className="text-sm text-base-content/60">Learning Paths</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-heading font-bold text-primary">95%</div>
                <div className="text-sm text-base-content/60">Success Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Background Decoration */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-primary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-base-200/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="badge badge-primary badge-outline mb-4">Features</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-base-content mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-base-content/70 max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools you need to accelerate your learning journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 border border-base-200"
              >
                <div className="card-body">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="card-title font-heading text-lg">{feature.title}</h3>
                  <p className="text-base-content/70">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="badge badge-secondary badge-outline mb-4">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-base-content mb-4">
              Your Path to Mastery
            </h2>
            <p className="text-base-content/70 max-w-2xl mx-auto">
              Getting started is easy. Follow these simple steps and begin your learning journey today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 rounded-full bg-primary text-primary-content flex items-center justify-center text-2xl font-heading font-bold mx-auto mb-6">
                  {step.step}
                </div>
                <h3 className="text-xl font-heading font-semibold text-base-content mb-3">
                  {step.title}
                </h3>
                <p className="text-base-content/70">{step.description}</p>
                
                {/* Connector Line */}
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary to-primary/30" />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/register" className="btn btn-primary btn-lg gap-2">
              Get Started Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-base-200/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="badge badge-accent badge-outline mb-4">Testimonials</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-base-content mb-4">
              Loved by Thousands of Learners
            </h2>
            <p className="text-base-content/70 max-w-2xl mx-auto">
              See what our community has to say about their learning experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {mockTestimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="card bg-base-100 shadow-md border border-base-200"
              >
                <div className="card-body">
                  <div className="flex items-center gap-1 mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 text-warning fill-warning"
                      />
                    ))}
                  </div>
                  <p className="text-base-content/80 italic mb-6">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-3 mt-auto">
                    <div className="avatar">
                      <div className="w-12 rounded-full">
                        <img src={testimonial.avatar} alt={testimonial.name} />
                      </div>
                    </div>
                    <div>
                      <div className="font-medium text-base-content">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-base-content/60">
                        {testimonial.role}, {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-content">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-primary-content/80 max-w-2xl mx-auto mb-10">
            Join thousands of learners who are already achieving their goals with AI-Skill-Path-Generator.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="btn btn-secondary btn-lg gap-2"
            >
              Create Free Account
              <CheckCircle className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="btn btn-outline btn-lg border-primary-content text-primary-content hover:bg-primary-content hover:text-primary"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
