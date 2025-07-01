import { motion } from "framer-motion";
import { LucideIcon, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface WellnessTipCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: "primary" | "blue" | "cyan" | "emerald" | "purple";
}

export default function WellnessTipCard({ icon: Icon, title, description, color }: WellnessTipCardProps) {
  const colorClasses = {
    primary: {
      bg: "bg-gradient-to-br from-primary/5 to-primary/10",
      iconBg: "bg-primary/20",
      iconColor: "text-primary",
      textColor: "text-primary",
    },
    blue: {
      bg: "bg-gradient-to-br from-blue-50 to-blue-100",
      iconBg: "bg-blue-200",
      iconColor: "text-blue-600",
      textColor: "text-blue-600",
    },
    cyan: {
      bg: "bg-gradient-to-br from-cyan-50 to-cyan-100",
      iconBg: "bg-cyan-200",
      iconColor: "text-cyan-600",
      textColor: "text-cyan-600",
    },
    emerald: {
      bg: "bg-gradient-to-br from-emerald-50 to-emerald-100",
      iconBg: "bg-emerald-200",
      iconColor: "text-emerald-600",
      textColor: "text-emerald-600",
    },
    purple: {
      bg: "bg-gradient-to-br from-purple-50 to-purple-100",
      iconBg: "bg-purple-200",
      iconColor: "text-purple-600",
      textColor: "text-purple-600",
    },
  };

  const colors = colorClasses[color];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className={`${colors.bg} p-6 rounded-2xl hover:shadow-lg transition-all duration-300`}
    >
      <div className={`w-12 h-12 ${colors.iconBg} rounded-full flex items-center justify-center mb-4`}>
        <Icon className={`h-6 w-6 ${colors.iconColor}`} />
      </div>
      
      <h3 className="text-xl font-semibold text-slate-800 mb-3">{title}</h3>
      
      <p className="text-slate-600 mb-4 leading-relaxed">{description}</p>
      
      <Button
        variant="ghost"
        className={`${colors.textColor} font-medium text-sm transition-colors flex items-center space-x-2 p-0 h-auto`}
      >
        <span>Read More</span>
        <ArrowRight className="h-4 w-4" />
      </Button>
    </motion.div>
  );
}
