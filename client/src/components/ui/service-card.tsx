import { motion } from "framer-motion";
import { LucideIcon, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: "primary" | "blue" | "cyan";
}

// Helper to create a section id from the title
function getSectionId(title: string) {
  return title
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\-]/g, '')
    .replace('dual-diagnosis-treatment', 'dual-diagnosis')
    .replace('outpatient-programs', 'outpatient')
    .replace('residential-treatment', 'residential')
    .replace('medical-detox', 'detox')
    .replace('mental-health-services', 'mental-health')
    .replace('crisis-intervention', 'crisis');
}

export default function ServiceCard({ icon: Icon, title, description, color }: ServiceCardProps) {
  const colorClasses = {
    primary: {
      iconBg: "bg-primary/10 group-hover:bg-primary/20",
      iconColor: "text-primary",
      buttonColor: "text-primary hover:text-emerald-600",
    },
    blue: {
      iconBg: "bg-blue-100 group-hover:bg-blue-200",
      iconColor: "text-blue-600",
      buttonColor: "text-blue-600 hover:text-blue-700",
    },
    cyan: {
      iconBg: "bg-cyan-100 group-hover:bg-cyan-200",
      iconColor: "text-cyan-600",
      buttonColor: "text-cyan-600 hover:text-cyan-700",
    },
  };

  const colors = colorClasses[color];
  const sectionId = getSectionId(title);

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-slate-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300 group"
    >
      <div className={`w-16 h-16 ${colors.iconBg} rounded-full flex items-center justify-center mb-6 transition-colors`}>
        <Icon className={`h-8 w-8 ${colors.iconColor}`} />
      </div>
      
      <h3 className="text-xl font-semibold text-slate-800 mb-4">{title}</h3>
      
      <p className="text-slate-600 mb-6 leading-relaxed">{description}</p>
      
      <a
        href={`/services#${sectionId}`}
        className={`${colors.buttonColor} font-semibold transition-colors flex items-center space-x-2 p-0 h-auto underline`}
      >
        <span>Learn More</span>
        <ArrowRight className="h-4 w-4" />
      </a>
    </motion.div>
  );
}
