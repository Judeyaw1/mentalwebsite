import { motion } from "framer-motion";
import { Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TeamMemberCardProps {
  name: string;
  role: string;
  description: string;
  image: string;
  color: "primary" | "blue" | "cyan";
}

export default function TeamMemberCard({ name, role, description, image, color }: TeamMemberCardProps) {
  const colorClasses = {
    primary: "text-primary",
    blue: "text-blue-600",
    cyan: "text-cyan-600",
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 text-center"
    >
      <img
        src={image}
        alt={name}
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
      />
      
      <h4 className="text-xl font-semibold text-slate-800 mb-2">{name}</h4>
      
      <p className={`${colorClasses[color]} font-medium mb-2`}>{role}</p>
      
      <p className="text-sm text-slate-600 mb-4 leading-relaxed">{description}</p>
      
      <div className="flex justify-center space-x-3">
        <Button
          variant="ghost"
          size="icon"
          className="text-slate-400 hover:text-primary transition-colors"
        >
          <Linkedin className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-slate-400 hover:text-primary transition-colors"
        >
          <Twitter className="h-4 w-4" />
        </Button>
      </div>
    </motion.div>
  );
}
