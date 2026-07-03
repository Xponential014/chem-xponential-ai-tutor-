import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChemistryChat } from "./components/ChemistryChat";
import { ChemicalTools } from "./components/ChemicalTools";
import { QuizSystem } from "./components/QuizSystem";
import { Beaker, MessageSquare, GraduationCap, Atom } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Header / Hero Section */}
      <header className="relative w-full h-[200px] flex items-center justify-center overflow-hidden border-b">
        <div 
          className="absolute inset-0 z-0 opacity-20 grayscale-[0.5]"
          style={{ 
            backgroundImage: `url('https://storage.googleapis.com/dala-prod-public-storage/generated-images/aee3b885-b01f-4c5b-93f5-dfe0bede0acb/chemistry-lab-bg-b5017f5e-1782938929056.webp')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-transparent to-background/90 z-10" />
        
        <div className="relative z-20 text-center px-4">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="p-2.5 bg-primary text-primary-foreground rounded-2xl shadow-lg animate-pulse">
              <Atom size={32} />
            </div>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl bg-clip-text text-transparent bg-linear-to-r from-primary to-primary/60">
              ChemTutor AI
            </h1>
          </div>
          <p className="text-muted-foreground max-w-md mx-auto text-sm sm:text-base font-medium">
            Your interactive laboratory for chemistry mastery, equation balancing, and molar mass calculations.
          </p>
        </div>
      </header>

      <main className="container max-w-5xl mx-auto px-4 py-8">
        <Tabs defaultValue="tutor" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="grid w-full max-w-md grid-cols-3 h-12 p-1 rounded-xl shadow-sm border bg-muted/50">
              <TabsTrigger value="tutor" className="rounded-lg data-[state=active]:shadow-sm flex gap-2 items-center">
                <MessageSquare size={16} />
                <span className="hidden sm:inline">AI Tutor</span>
              </TabsTrigger>
              <TabsTrigger value="tools" className="rounded-lg data-[state=active]:shadow-sm flex gap-2 items-center">
                <Beaker size={16} />
                <span className="hidden sm:inline">Tools</span>
              </TabsTrigger>
              <TabsTrigger value="quiz" className="rounded-lg data-[state=active]:shadow-sm flex gap-2 items-center">
                <GraduationCap size={16} />
                <span className="hidden sm:inline">Quiz</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="tutor" className="mt-0 focus-visible:outline-none animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ChemistryChat />
          </TabsContent>

          <TabsContent value="tools" className="mt-0 focus-visible:outline-none animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ChemicalTools />
          </TabsContent>

          <TabsContent value="quiz" className="mt-0 focus-visible:outline-none animate-in fade-in slide-in-from-bottom-4 duration-500">
            <QuizSystem />
          </TabsContent>
        </Tabs>
      </main>

      <footer className="py-8 border-t text-center text-xs text-muted-foreground">
        <p>&copy; 2024 ChemTutor AI. Powered by Science.</p>
      </footer>

      <Toaster position="top-center" richColors />
    </div>
  );
}
export default App;
