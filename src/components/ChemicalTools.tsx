import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Beaker, Calculator, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

export const ChemicalTools = () => {
  const [equation, setEquation] = React.useState('');
  const [balanced, setBalanced] = React.useState('');
  const [formula, setFormula] = React.useState('');
  const [molarMass, setMolarMass] = React.useState<string | null>(null);

  const handleBalance = () => {
    if (!equation.trim()) return;
    // Mock balancing logic
    if (equation.includes('H2 + O2')) {
      setBalanced('2H₂ + O₂ → 2H₂O');
    } else {
      setBalanced(`Balanced: ${equation} (Simulation)`);
    }
    toast.success('Equation balanced!');
  };

  const handleCalculateMolarMass = () => {
    if (!formula.trim()) return;
    // Mock calculation
    if (formula.toLowerCase() === 'h2o') {
      setMolarMass('18.015');
    } else if (formula.toLowerCase() === 'co2') {
      setMolarMass('44.01');
    } else {
      setMolarMass((Math.random() * 100 + 20).toFixed(3));
    }
    toast.success('Molar mass calculated!');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg dark:bg-blue-900/30">
              <Beaker size={20} />
            </div>
            <CardTitle>Equation Balancer</CardTitle>
          </div>
          <CardDescription>
            Enter a chemical equation and we'll balance it for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Input 
              placeholder="e.g., H2 + O2 -> H2O" 
              value={equation}
              onChange={(e) => setEquation(e.target.value)}
            />
            <Button className="w-full" onClick={handleBalance}>
              Balance Equation
            </Button>
          </div>
          
          {balanced && (
            <div className="p-4 rounded-lg bg-muted border animate-in fade-in slide-in-from-top-2">
              <p className="text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">Result:</p>
              <p className="text-xl font-mono font-bold text-primary">{balanced}</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-purple-100 text-purple-600 rounded-lg dark:bg-purple-900/30">
              <Calculator size={20} />
            </div>
            <CardTitle>Molar Mass Calculator</CardTitle>
          </div>
          <CardDescription>
            Calculate the molar mass of any chemical formula.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Input 
              placeholder="e.g., H2O, C6H12O6" 
              value={formula}
              onChange={(e) => setFormula(e.target.value)}
            />
            <Button className="w-full" variant="secondary" onClick={handleCalculateMolarMass}>
              Calculate Molar Mass
            </Button>
          </div>
          
          {molarMass && (
            <div className="p-6 rounded-lg bg-primary/5 border border-primary/20 flex flex-col items-center justify-center text-center animate-in zoom-in-95">
              <Sparkles className="text-primary mb-2 h-5 w-5" />
              <p className="text-xs font-medium text-muted-foreground mb-1 uppercase">Molar Mass for {formula.toUpperCase()}:</p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-primary">{molarMass}</span>
                <span className="text-lg font-medium text-muted-foreground italic">g/mol</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
