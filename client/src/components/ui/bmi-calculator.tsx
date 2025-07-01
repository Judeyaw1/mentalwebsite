import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

const questions = [
  {
    id: "support",
    question: "Do you have a strong support system in your recovery?",
    options: [
      { value: "yes", label: "Yes, I have strong support" },
      { value: "some", label: "I have some support" },
      { value: "limited", label: "Limited support available" },
      { value: "none", label: "No support system" }
    ]
  },
  {
    id: "coping",
    question: "How confident are you in your coping strategies?",
    options: [
      { value: "very", label: "Very confident" },
      { value: "somewhat", label: "Somewhat confident" },
      { value: "unsure", label: "Unsure about strategies" },
      { value: "struggling", label: "Struggling with coping" }
    ]
  },
  {
    id: "triggers",
    question: "How well do you recognize your triggers?",
    options: [
      { value: "excellent", label: "I know all my triggers" },
      { value: "good", label: "I know most triggers" },
      { value: "some", label: "I know some triggers" },
      { value: "unaware", label: "I'm unsure about triggers" }
    ]
  }
];

interface AssessmentResult {
  score: number;
  level: string;
  color: string;
  message: string;
}

export default function RecoveryAssessment() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const calculateAssessment = () => {
    if (Object.keys(answers).length < questions.length) {
      alert("Please answer all questions to complete the assessment.");
      return;
    }

    let score = 0;
    Object.values(answers).forEach(answer => {
      switch(answer) {
        case "yes": case "very": case "excellent": score += 3; break;
        case "some": case "somewhat": case "good": score += 2; break;
        case "limited": case "unsure": score += 1; break;
        case "none": case "struggling": case "unaware": score += 0; break;
      }
    });

    let level = "";
    let color = "";
    let message = "";

    if (score >= 7) {
      level = "Strong Recovery Foundation";
      color = "text-primary";
      message = "You have excellent tools and support for your recovery journey.";
    } else if (score >= 4) {
      level = "Building Recovery Skills";
      color = "text-blue-600";
      message = "You're on the right track. Consider strengthening your support network.";
    } else {
      level = "Need Additional Support";
      color = "text-amber-600";
      message = "Consider reaching out for professional help to build your recovery foundation.";
    }

    setResult({ score, level, color, message });
  };

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  return (
    <div className="bg-slate-50 p-8 rounded-2xl">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Heart className="h-8 w-8 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-4">Recovery Wellness Check</h3>
        <p className="text-slate-600">A brief assessment to help understand your recovery journey and wellness.</p>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="space-y-6">
          {questions.map((question, index) => (
            <div key={question.id} className="bg-white p-6 rounded-lg">
              <h4 className="text-lg font-medium text-slate-800 mb-4">
                {index + 1}. {question.question}
              </h4>
              <RadioGroup
                value={answers[question.id] || ""}
                onValueChange={(value) => handleAnswerChange(question.id, value)}
              >
                {question.options.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <RadioGroupItem value={option.value} id={`${question.id}-${option.value}`} />
                    <Label htmlFor={`${question.id}-${option.value}`} className="text-slate-700">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          ))}
          
          <Button
            onClick={calculateAssessment}
            className="w-full bg-primary hover:bg-emerald-600 text-white py-3 rounded-lg font-medium"
          >
            Complete Assessment
          </Button>
          
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="bg-white">
                <CardContent className="pt-6 text-center">
                  <CheckCircle className={`h-12 w-12 mx-auto mb-4 ${result.color}`} />
                  <div className={`text-2xl font-bold mb-2 ${result.color}`}>
                    {result.level}
                  </div>
                  <p className="text-slate-600 mb-4">{result.message}</p>
                  <div className="text-sm text-slate-500">
                    Assessment Score: {result.score}/9
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
