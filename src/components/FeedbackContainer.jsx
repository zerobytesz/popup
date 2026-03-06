import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import StepRenderer from "./StepRenderer";
import { fetchWorkflow, submitFeedback } from "../services/api";

const WORKFLOW_ID = 1;
const USER_ID = 10;
const COMPANY_ID = 1;

function FeedbackContainer() {
  const [steps, setSteps] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    async function init() {
      const data = await fetchWorkflow();
      if (data.success) setSteps(data.data.steps);
      setIsLoading(false);
    }
    init();
  }, []);

  const handleNext = () => {
    const step = steps[currentIndex];
    const ans = answers[step.id];
    if (
      step.is_required &&
      (!ans ||
        (Array.isArray(ans.option_id) &&
          ans.option_id.length === 0 &&
          !ans.answer_value))
    ) {
      alert("This question is required!");
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  };

  const handleSkip = () => {
    if (currentIndex < steps.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    const finalAnswers = Object.values(answers).filter(
      (a) => a && (a.option_id || a.answer_value),
    );
    const result = await submitFeedback({
      workflow_id: WORKFLOW_ID,
      user_id: USER_ID,
      company_id: COMPANY_ID,
      answers: finalAnswers,
    });
    if (result.success) {
      setSubmitted(true);
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    }
  };

  if (isLoading || !isOpen) return null;

  const progress = Math.round(((currentIndex + 1) / steps.length) * 100);
  const isLastStep = currentIndex === steps.length - 1;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 font-sans antialiased">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
        onClick={() => setIsOpen(false)}
      />

      <div className="relative w-full max-w-[500px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/20">
        {!submitted ? (
          <>
            {/* 📋 NEW SURVEY HEADER */}
            <div className="bg-slate-50 px-8 py-6 flex items-center justify-between border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-900 rounded-xl flex items-center justify-center text-xs text-white font-black shadow-lg">
                  A
                </div>
                <div>
                  <h1 className="text-sm font-black text-slate-900 tracking-tight">
                    Recruitment Survey
                  </h1>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    AbleWorks Insights
                  </p>
                </div>
              </div>
              <button
                onClick={handleSkip}
                className="bg-white border border-slate-200 px-3 py-1.5 rounded-full text-[10px] font-bold text-slate-500 hover:text-emerald-600 hover:border-emerald-200 transition-all shadow-sm active:scale-95"
              >
                Skip Question
              </button>
            </div>

            <div className="p-8 sm:p-10">
              <div className="mb-6 flex items-center gap-2">
                <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                  Q{currentIndex + 1}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  Question {currentIndex + 1} of {steps.length}
                </span>
              </div>

              <StepRenderer
                step={steps[currentIndex]}
                answers={answers}
                setAnswers={setAnswers}
              />
            </div>

            {/* Navigation Bar */}
            <div className="px-8 sm:px-10 pb-8 flex items-center justify-between gap-6">
              <button
                onClick={() => setCurrentIndex((c) => c - 1)}
                className={`text-sm font-bold text-slate-400 hover:text-slate-900 ${currentIndex === 0 ? "invisible" : ""}`}
              >
                Back
              </button>

              <button
                onClick={isLastStep ? handleSubmit : handleNext}
                className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-bold text-sm shadow-xl hover:bg-emerald-600 transition-all active:scale-[0.98]"
              >
                {isLastStep ? "Complete Review" : "Next Question"}
              </button>
            </div>

            {/* Progress Bar */}
            <div className="h-1.5 w-full bg-slate-100">
              <div
                className="h-full bg-emerald-500 transition-all duration-700"
                style={{ width: `${progress}%` }}
              />
            </div>
          </>
        ) : (
          /* ✅ THANK YOU SCREEN */
          <div className="p-16 text-center animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-[2.5rem] flex items-center justify-center text-5xl mx-auto mb-8 shadow-inner rotate-3">
              ✓
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-3 tracking-tight">
              Thank You!
            </h2>
            <p className="text-slate-500 text-sm mb-10 leading-relaxed">
              Your feedback has been shared with <b>AbleWorks</b>. We appreciate
              your time!
            </p>
            <button
              onClick={() => setIsOpen(false)}
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:shadow-2xl transition-all"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default FeedbackContainer;
