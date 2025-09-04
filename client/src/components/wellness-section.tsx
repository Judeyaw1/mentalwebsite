import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import WellnessTipCard from "@/components/ui/wellness-tip-card";
import RecoveryAssessment from "@/components/ui/bmi-calculator";
import { 
  Dumbbell, 
  Utensils, 
  Bed, 
  Brain, 
  Droplets, 
  CalendarCheck,
  Users
} from "lucide-react";

const wellnessTips: Array<{
  icon: any;
  title: string;
  description: string;
  color: "primary" | "blue" | "cyan" | "emerald" | "purple";
}> = [
  {
    icon: Brain,
    title: "Daily Mindfulnes Practice",
    description: "Incorporate meditation, deep breathing, or grounding exercises into your routine to manage stress and prevent relapse triggers.",
    color: "primary",
  },
  {
    icon: Users,
    title: "Build Support Networks",
    description: "Connect with peer support groups, family, and friends who understand your recovery journey and provide encouragement.",
    color: "blue",
  },
  {
    icon: Bed,
    title: "Prioritize Sleep Hygiene",
    description: "Maintain consistent sleep schedules and create a calming bedtime routine to support mental health and recovery.",
    color: "cyan",
  },
  {
    icon: Dumbbell,
    title: "Physical Activity",
    description: "Regular exercise releases endorphins, reduces stress, and provides healthy coping mechanisms for managing emotions.",
    color: "emerald",
  },
  {
    icon: Utensils,
    title: "Nutrition for Recovery",
    description: "Focus on nutrient-rich foods that support brain health and stabilize mood while avoiding substances that trigger cravings.",
    color: "blue",
  },
  {
    icon: CalendarCheck,
    title: "Structured Routine",
    description: "Establish daily routines and keep therapy appointments to maintain stability and track progress in your recovery.",
    color: "purple",
  },
];

export default function WellnessSection() {
  const ref = useRef(null);
  const calculatorRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const calculatorInView = useInView(calculatorRef, { once: true, margin: "-100px" });

  return (
    <section id="wellness" className="py-20 bg-white/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Recovery & Wellness Resources
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Evidence-based strategies and tools to support your mental health and substance use recovery journey.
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
          <RecoveryAssessment />
        </motion.div>
      </div>
    </section>
  );
}
