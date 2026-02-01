import React, { useState } from "react";
import { mockInterviewQuestions } from "@/services/mockData";
import { getDifficultyColor } from "@/utils/helpers";
import { ChevronLeft, ChevronRight, Clock, Send, CheckCircle, Lightbulb } from "lucide-react";

const Interview: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ submitted: boolean; message: string } | null>(null);

  const categories = ["All", "Behavioral", "Technical", "System Design"];

  const filteredQuestions = mockInterviewQuestions.filter(
    (q) => selectedCategory === "All" || q.category === selectedCategory
  );

  const currentQuestion = filteredQuestions[currentIndex];

  const handleSubmit = () => {
    if (!answer.trim()) return;
    setFeedback({
      submitted: true,
      message: "Great response! Your answer demonstrates good understanding. Consider adding more specific examples from your experience to make it even stronger.",
    });
  };

  const handleNext = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setAnswer("");
      setFeedback(null);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setAnswer("");
      setFeedback(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-heading font-bold">Interview Practice</h1>
        <p className="text-base-content/60 mt-1">Practice with AI-powered mock interviews</p>
      </div>

      <div className="flex gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => { setSelectedCategory(cat); setCurrentIndex(0); setAnswer(""); setFeedback(null); }}
            className={`btn btn-sm ${selectedCategory === cat ? "btn-primary" : "btn-ghost"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {currentQuestion && (
        <div className="card bg-base-100 border border-base-200 shadow-sm">
          <div className="card-body">
            <div className="flex items-center gap-2 mb-4">
              <span className="badge badge-outline">{currentQuestion.category}</span>
              <span className={`badge ${getDifficultyColor(currentQuestion.difficulty)}`}>{currentQuestion.difficulty}</span>
              <span className="flex items-center gap-1 text-sm text-base-content/60 ml-auto">
                <Clock className="w-4 h-4" />{currentQuestion.estimatedTime}
              </span>
            </div>
            <h3 className="text-lg font-heading font-semibold mb-4">{currentQuestion.question}</h3>
            <textarea
              className="textarea textarea-bordered w-full h-32"
              placeholder="Type your answer here..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={feedback?.submitted}
            />
            {!feedback?.submitted ? (
              <button onClick={handleSubmit} disabled={!answer.trim()} className="btn btn-primary mt-4 gap-2">
                <Send className="w-4 h-4" />Submit Answer
              </button>
            ) : (
              <div className="alert alert-success mt-4">
                <Lightbulb className="w-5 h-5" />
                <div><p className="font-medium">AI Feedback</p><p className="text-sm">{feedback.message}</p></div>
              </div>
            )}
            <div className="flex items-center justify-between mt-6 pt-4 border-t border-base-200">
              <button onClick={handlePrev} disabled={currentIndex === 0} className="btn btn-ghost btn-sm gap-1">
                <ChevronLeft className="w-4 h-4" />Previous
              </button>
              <span className="text-sm text-base-content/60">{currentIndex + 1} of {filteredQuestions.length}</span>
              <button onClick={handleNext} disabled={currentIndex === filteredQuestions.length - 1} className="btn btn-ghost btn-sm gap-1">
                Next<ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Interview;
