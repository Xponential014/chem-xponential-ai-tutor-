import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { CHEMISTRY_TOPICS, MOCK_QUIZ } from '@/lib/mock-data';
import { GraduationCap, Timer, Trophy } from 'lucide-react';
import { toast } from 'sonner';

export const QuizSystem = () => {
  const [selectedTopics, setSelectedTopics] = React.useState<string[]>([]);
  const [quizStarted, setQuizStarted] = React.useState(false);
  const [answers, setAnswers] = React.useState<Record<number, string>>({});
  const [submitted, setSubmitted] = React.useState(false);

  const toggleTopic = (topicId: string) => {
    setSelectedTopics(prev => 
      prev.includes(topicId) 
        ? prev.filter(t => t !== topicId) 
        : [...prev, topicId]
    );
  };

  const startQuiz = () => {
    if (selectedTopics.length === 0) {
      toast.error('Please select at least one topic.');
      return;
    }
    setQuizStarted(true);
    setSubmitted(false);
    setAnswers({});
  };

  const handleSubmit = () => {
    setSubmitted(true);
    toast.success('Quiz submitted! Review your results.');
  };

  if (!quizStarted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <GraduationCap className="text-primary" />
            <CardTitle>Quiz Generator</CardTitle>
          </div>
          <CardDescription>
            Select the topics you want to practice and we'll generate a custom quiz for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CHEMISTRY_TOPICS.map((topic) => (
              <div key={topic.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer" onClick={() => toggleTopic(topic.id)}>
                <Checkbox 
                  id={topic.id} 
                  checked={selectedTopics.includes(topic.id)}
                  onCheckedChange={() => toggleTopic(topic.id)}
                />
                <Label htmlFor={topic.id} className="cursor-pointer font-medium">{topic.label}</Label>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full py-6 text-lg" onClick={startQuiz}>
            Generate Quiz
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto pb-20">
      <div className="flex items-center justify-between sticky top-4 z-10 bg-background/80 backdrop-blur-md p-4 border rounded-xl shadow-sm">
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="px-3 py-1 flex gap-2">
            <Timer size={14} /> Practice Mode
          </Badge>
          <h2 className="text-xl font-bold">Chemistry Quiz</h2>
        </div>
        <Button variant="ghost" onClick={() => setQuizStarted(false)}>Exit Quiz</Button>
      </div>

      <div className="space-y-8">
        {MOCK_QUIZ.map((q, idx) => (
          <Card key={q.id} className={submitted ? (answers[q.id] === q.correct ? 'border-green-500 bg-green-50/10' : 'border-destructive/50 bg-destructive/5') : ''}>
            <CardHeader>
              <CardTitle className="text-lg flex gap-3">
                <span className="text-primary font-mono">{idx + 1}.</span>
                {q.question}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {q.options ? (
                <div className="grid grid-cols-1 gap-2">
                  {q.options.map((opt) => (
                    <div 
                      key={opt} 
                      className={`p-3 border rounded-lg cursor-pointer transition-colors flex items-center gap-3 ${
                        answers[q.id] === opt ? 'bg-primary/10 border-primary' : 'hover:bg-muted'
                      } ${submitted && opt === q.correct ? 'border-green-500 bg-green-500/10' : ''}`}
                      onClick={() => !submitted && setAnswers(prev => ({ ...prev, [q.id]: opt }))}
                    >
                      <div className={`w-4 h-4 rounded-full border ${answers[q.id] === opt ? 'bg-primary border-primary' : ''}`} />
                      {opt}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2">
                  <Input 
                    placeholder="Enter balanced equation..." 
                    value={answers[q.id] || ''}
                    onChange={(e) => !submitted && setAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                    className={submitted && answers[q.id] !== q.correct ? 'border-destructive' : ''}
                  />
                  {submitted && (
                    <p className="text-xs text-green-600 font-medium">Correct answer: {q.correct}</p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-md px-4">
        {!submitted ? (
          <Button className="w-full shadow-lg h-12" onClick={handleSubmit}>
            Submit Quiz
          </Button>
        ) : (
          <Button className="w-full shadow-lg h-12" variant="outline" onClick={() => setQuizStarted(false)}>
            <Trophy className="mr-2 h-4 w-4 text-yellow-500" /> Back to Dashboard
          </Button>
        )}
      </div>
    </div>
  );
};
