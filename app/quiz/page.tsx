"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight, ChevronLeft, CheckCircle } from "lucide-react";

const questions = [
  {
    id: "urgent",
    question: "What best describes your situation right now?",
    options: [
      { value: "crisis", label: "I'm in crisis and need immediate help", categories: ["crisis"] },
      { value: "urgent", label: "I need help soon (today or this week)", categories: [] },
      { value: "planning", label: "I'm planning ahead / researching options", categories: [] },
    ],
  },
  {
    id: "needs",
    question: "What kind of help are you looking for? (Select all that apply)",
    multi: true,
    options: [
      { value: "food", label: "Food / Meals", categories: ["food"] },
      { value: "housing", label: "Housing / Shelter", categories: ["housing", "shelter"] },
      { value: "healthcare", label: "Healthcare / Medical", categories: ["healthcare"] },
      { value: "recovery", label: "Recovery / Substance Use Support", categories: ["recovery"] },
      { value: "legal", label: "Legal Help", categories: ["legal"] },
      { value: "employment", label: "Employment / Job Training", categories: ["employment"] },
      { value: "transportation", label: "Transportation", categories: ["transportation"] },
    ],
  },
  {
    id: "recovery",
    question: "Are you currently in recovery or seeking recovery support?",
    options: [
      { value: "yes", label: "Yes, I'm in recovery or seeking recovery", categories: ["recovery"] },
      { value: "no", label: "No", categories: [] },
      { value: "supporting", label: "I'm supporting someone in recovery", categories: ["recovery"] },
    ],
  },
];

export default function QuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [complete, setComplete] = useState(false);

  const currentQuestion = questions[currentStep];
  const isMulti = currentQuestion?.multi;

  const handleSelect = (value: string) => {
    if (isMulti) {
      const current = (answers[currentQuestion.id] as string[]) || [];
      if (current.includes(value)) {
        setAnswers({
          ...answers,
          [currentQuestion.id]: current.filter((v) => v !== value),
        });
      } else {
        setAnswers({
          ...answers,
          [currentQuestion.id]: [...current, value],
        });
      }
    } else {
      setAnswers({ ...answers, [currentQuestion.id]: value });
      // Auto-advance for single select
      if (currentStep < questions.length - 1) {
        setTimeout(() => setCurrentStep(currentStep + 1), 300);
      } else {
        setComplete(true);
      }
    }
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setComplete(true);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Calculate recommended categories
  const getRecommendedCategories = () => {
    const categories = new Set<string>();
    
    // Check for crisis
    if (answers.urgent === "crisis") {
      categories.add("crisis");
    }

    // Add categories from needs
    const needs = (answers.needs as string[]) || [];
    needs.forEach((need) => {
      const option = questions[1].options.find((o) => o.value === need);
      option?.categories.forEach((cat) => categories.add(cat));
    });

    // Add recovery if applicable
    if (answers.recovery === "yes" || answers.recovery === "supporting") {
      categories.add("recovery");
    }

    return Array.from(categories);
  };

  if (complete) {
    const recommended = getRecommendedCategories();
    const showHFF = answers.recovery === "yes" || answers.recovery === "supporting";

    return (
      <div className="min-h-screen bg-hf py-12 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass rounded-3xl p-8 sm:p-12 text-center">
            <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
            <h1 className="font-heading text-2xl sm:text-3xl text-cream mb-4">
              Here&apos;s What We Found
            </h1>
            <p className="text-[var(--hf-text-secondary)] mb-8">
              Based on your answers, we recommend these resource categories:
            </p>

            <div className="grid gap-3 mb-8">
              {recommended.length > 0 ? (
                recommended.map((cat) => (
                  <Link
                    key={cat}
                    href={`/${cat}`}
                    className="flex items-center justify-between p-4 rounded-xl bg-[var(--hf-bg-surface)] hover:bg-[var(--hf-glass)] transition-colors"
                  >
                    <span className="text-cream font-medium capitalize">{cat}</span>
                    <ChevronRight className="w-5 h-5 text-[var(--hf-text-muted)]" />
                  </Link>
                ))
              ) : (
                <Link
                  href="/"
                  className="flex items-center justify-between p-4 rounded-xl bg-[var(--hf-bg-surface)] hover:bg-[var(--hf-glass)] transition-colors"
                >
                  <span className="text-cream font-medium">Browse All Resources</span>
                  <ChevronRight className="w-5 h-5 text-[var(--hf-text-muted)]" />
                </Link>
              )}
            </div>

            {showHFF && (
              <div className="p-6 rounded-xl bg-[var(--hf-plum)]/20 border border-[var(--hf-plum)]/30 mb-8">
                <h3 className="font-semibold text-cream mb-2">
                  Recovery Living Support Available
                </h3>
                <p className="text-sm text-[var(--hf-text-secondary)] mb-4">
                  Heart Forward Foundation offers scholarships for verified recovery homes.
                </p>
                <Link
                  href="https://heartforwardfoundation.com/scholarships/eligibility?utm_source=helpnowatx&utm_medium=quiz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent text-sm"
                >
                  Check Eligibility
                </Link>
              </div>
            )}

            <button
              onClick={() => {
                setComplete(false);
                setCurrentStep(0);
                setAnswers({});
              }}
              className="text-[var(--hf-text-muted)] hover:text-cream transition-colors"
            >
              Start Over
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentAnswer = answers[currentQuestion.id];
  const isSelected = (value: string) => {
    if (isMulti) {
      return ((currentAnswer as string[]) || []).includes(value);
    }
    return currentAnswer === value;
  };

  return (
    <div className="min-h-screen bg-hf py-12 sm:py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between text-sm text-[var(--hf-text-muted)] mb-2">
            <span>Question {currentStep + 1} of {questions.length}</span>
            <span>{Math.round(((currentStep + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="h-2 bg-[var(--hf-bg-surface)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--hf-accent)] transition-all duration-300"
              style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="glass rounded-3xl p-8 sm:p-12">
          <h2 className="font-heading text-xl sm:text-2xl text-cream mb-8">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelect(option.value)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  isSelected(option.value)
                    ? "bg-[var(--hf-accent)]/20 border-[var(--hf-accent)]"
                    : "bg-[var(--hf-bg-surface)] border-transparent hover:border-[var(--hf-glass-border)]"
                }`}
              >
                <span className="text-cream">{option.label}</span>
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <button
              onClick={handleBack}
              disabled={currentStep === 0}
              className="flex items-center gap-2 text-[var(--hf-text-muted)] hover:text-cream disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </button>

            {isMulti && (
              <button
                onClick={handleNext}
                className="btn btn-accent"
              >
                Continue
                <ChevronRight className="w-4 h-4 ml-2" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
