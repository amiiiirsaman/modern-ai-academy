import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  CheckCircle2, XCircle, ArrowRight, RotateCcw, 
  Trophy, Target, Loader2
} from "lucide-react";
import { useSubmitAssessment } from "@/hooks/useProgress";
import { useToast } from "@/hooks/use-toast";

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
}

interface QuizProps {
  moduleId: string;
  moduleTitle: string;
  questions: QuizQuestion[];
}

export default function Quiz({ moduleId, moduleTitle, questions }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [result, setResult] = useState<any>(null);
  const submitAssessment = useSubmitAssessment();
  const { toast } = useToast();

  const q = questions[currentQuestion];
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  const handleSelectAnswer = (answer: string) => {
    setAnswers((prev) => ({ ...prev, [q.id]: answer }));
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      const res = await submitAssessment.mutateAsync({
        moduleId,
        assessmentType: "quiz",
        answers,
        questions: questions.map((q) => ({
          id: q.id,
          question: q.question,
          correctAnswer: q.correctAnswer,
        })),
      });
      setResult(res.result);
      setShowResults(true);
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setResult(null);
  };

  if (showResults && result) {
    const percentage = result.percentage;
    const passed = result.passed;

    return (
      <Card className="mt-8">
        <CardHeader className={passed ? "bg-green-50 dark:bg-green-950/20" : "bg-red-50 dark:bg-red-950/20"}>
          <CardTitle className="flex items-center gap-2">
            {passed ? (
              <Trophy className="w-6 h-6 text-green-600" />
            ) : (
              <Target className="w-6 h-6 text-red-600" />
            )}
            Quiz Results: {moduleTitle}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="text-center">
            <div className={`text-5xl font-bold ${passed ? "text-green-600" : "text-red-600"}`}>
              {percentage}%
            </div>
            <p className="text-muted-foreground mt-2">
              {result.score} / {result.maxScore} correct
            </p>
            <Badge className={`mt-3 ${passed ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
              {passed ? "PASSED ✓" : "NOT PASSED"}
            </Badge>
            <p className="text-sm text-muted-foreground mt-2">
              Passing score: {Math.ceil(result.maxScore * 0.7)}/{result.maxScore} (70%)
            </p>
          </div>

          {/* Question breakdown */}
          <div className="space-y-3">
            {questions.map((question, idx) => {
              const userAnswer = answers[question.id];
              const isCorrect = userAnswer === question.correctAnswer;
              return (
                <div key={question.id} className={`p-3 rounded-lg border ${isCorrect ? "bg-green-50 border-green-200 dark:bg-green-950/20" : "bg-red-50 border-red-200 dark:bg-red-950/20"}`}>
                  <div className="flex items-start gap-2">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
                    )}
                    <div>
                      <p className="text-sm font-medium">Q{idx + 1}: {question.question}</p>
                      {!isCorrect && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Your answer: <span className="text-red-600">{userAnswer}</span> · 
                          Correct: <span className="text-green-600">{question.correctAnswer}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <Button onClick={handleRetry} variant="outline" className="w-full">
            <RotateCcw className="w-4 h-4 mr-2" /> Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mt-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">📝 Knowledge Check: {moduleTitle}</CardTitle>
          <Badge variant="outline">
            {currentQuestion + 1} / {totalQuestions}
          </Badge>
        </div>
        <Progress value={progressPercent} className="mt-2" />
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div>
          <h3 className="text-lg font-medium mb-4">{q.question}</h3>
          <div className="space-y-3">
            {q.options.map((option) => {
              const isSelected = answers[q.id] === option;
              return (
                <button
                  key={option}
                  onClick={() => handleSelectAnswer(option)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    isSelected
                      ? "border-primary bg-primary/5"
                      : "border-muted hover:border-muted-foreground/30"
                  }`}
                >
                  <span className="text-sm">{option}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={handlePrev} disabled={currentQuestion === 0}>
            ← Previous
          </Button>

          <span className="text-sm text-muted-foreground">
            {answeredCount} of {totalQuestions} answered
          </span>

          {currentQuestion < totalQuestions - 1 ? (
            <Button onClick={handleNext} disabled={!answers[q.id]}>
              Next <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button 
              onClick={handleSubmit}
              disabled={answeredCount < totalQuestions || submitAssessment.isPending}
              className="bg-green-600 hover:bg-green-700"
            >
              {submitAssessment.isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : null}
              Submit Quiz
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
