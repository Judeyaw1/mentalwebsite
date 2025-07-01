import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface BMIResult {
  value: number;
  category: string;
  color: string;
}

export default function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState<BMIResult | null>(null);

  const calculateBMI = () => {
    const heightNum = parseFloat(height);
    const weightNum = parseFloat(weight);

    if (!heightNum || !weightNum || heightNum <= 0 || weightNum <= 0) {
      alert("Please enter valid height and weight values.");
      return;
    }

    const bmi = weightNum / ((heightNum / 100) ** 2);
    let category = "";
    let color = "";

    if (bmi < 18.5) {
      category = "Underweight";
      color = "text-blue-600";
    } else if (bmi < 25) {
      category = "Normal weight";
      color = "text-primary";
    } else if (bmi < 30) {
      category = "Overweight";
      color = "text-amber-600";
    } else {
      category = "Obese";
      color = "text-red-600";
    }

    setResult({
      value: Math.round(bmi * 10) / 10,
      category,
      color,
    });
  };

  return (
    <div className="bg-slate-50 p-8 rounded-2xl">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Calculator className="h-8 w-8 text-primary" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-4">BMI Calculator</h3>
        <p className="text-slate-600">Calculate your Body Mass Index to assess your health status.</p>
      </div>

      <div className="max-w-md mx-auto">
        <div className="space-y-4">
          <div>
            <Label htmlFor="height" className="block text-sm font-medium text-slate-700 mb-2">
              Height (cm)
            </Label>
            <Input
              id="height"
              type="number"
              placeholder="170"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              className="w-full"
            />
          </div>
          
          <div>
            <Label htmlFor="weight" className="block text-sm font-medium text-slate-700 mb-2">
              Weight (kg)
            </Label>
            <Input
              id="weight"
              type="number"
              placeholder="70"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full"
            />
          </div>
          
          <Button
            onClick={calculateBMI}
            className="w-full bg-primary hover:bg-emerald-600 text-white py-3 rounded-lg font-medium"
          >
            Calculate BMI
          </Button>
          
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="bg-white">
                <CardContent className="pt-4 text-center">
                  <div className={`text-2xl font-bold mb-2 ${result.color}`}>
                    {result.value}
                  </div>
                  <div className="text-slate-600">{result.category}</div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
