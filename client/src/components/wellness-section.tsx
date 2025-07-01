import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import WellnessTipCard from "@/components/ui/wellness-tip-card";
import BMICalculator from "@/components/ui/bmi-calculator";
import { 
  Dumbbell, 
  Utensils, 
  Bed, 
  Brain, 
  Droplets, 
  CalendarCheck 
} from "lucide-react";

const wellnessTips = [
  {
    icon: Dumbbell,
    title: "Stay Active Daily",
    description: "Aim for at least 30 minutes of moderate exercise daily. Even a brisk walk can significantly improve your cardiovascular health.",
    color: "primary",
  },
  {
    icon: Utensils,
    title: "Balanced Nutrition",
    description: "Focus on whole foods, plenty of vegetables, lean proteins, and healthy fats. Limit processed foods and added sugars.",
    color: "blue",
  },
  {
    icon: Bed,
    title: "Quality Sleep",
    description: "Aim for 7-9 hours of quality sleep nightly. Establish a consistent bedtime routine and create a sleep-friendly environment.",
    color: "cyan",
  },
  {
    icon: Brain,
    title: "Mental Wellness",
    description: "Practice stress management techniques like meditation, deep breathing, or mindfulness to maintain mental health.",
    color: "emerald",
  },
  {
    icon: Droplets,
    title: "Stay Hydrated",
    description: "Drink at least 8 glasses of water daily. Proper hydration supports all bodily functions and maintains energy levels.",
    color: "blue",
  },
  {
    icon: CalendarCheck,
    title: "Regular Check-ups",
    description: "Schedule regular health screenings and preventive care appointments to catch potential issues early.",
    color: "purple",
  },
];

export default function WellnessSection() {
  const ref = useRef(null);
  const calculatorRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const calculatorInView = useInView(calculatorRef, { once: true, margin: "-100px" });

  return (
    <section id="wellness" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Health & Wellness Tips
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Expert advice and practical tips to help you maintain optimal health and well-being.
          </p>
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wellnessTips.map((tip, index) => (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <WellnessTipCard {...tip} />
            </motion.div>
          ))}
        </div>

        {/* BMI Calculator */}
        <motion.div
          ref={calculatorRef}
          initial={{ opacity: 0, y: 50 }}
          animate={calculatorInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="mt-16"
        >
          <BMICalculator />
        </motion.div>
      </div>
    </section>
  );
}
