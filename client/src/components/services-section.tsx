import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import ServiceCard from "@/components/ui/service-card";
import { 
  Stethoscope, 
  Heart, 
  Brain, 
  Scan, 
  Users, 
  Ambulance 
} from "lucide-react";

const services: Array<{
  icon: any;
  title: string;
  description: string;
  color: "primary" | "blue" | "cyan";
}> = [
  {
    icon: Brain,
    title: "Dual Diagnosis Treatment",
    description: "Comprehensive treatment for co-occurring mental health and substance use disorders with integrated therapeutic approaches.",
    color: "primary",
  },
  {
    icon: Users,
    title: "Outpatient Programs",
    description: "Flexible treatment options including intensive outpatient programs (IOP) and partial hospitalization programs (PHP).",
    color: "blue",
  },
  {
    icon: Heart,
    title: "Residential Treatment",
    description: "24/7 supervised care in a structured environment with comprehensive medical and therapeutic support.",
    color: "cyan",
  },
  {
    icon: Stethoscope,
    title: "Medical Detox",
    description: "Safe, medically supervised detoxification process with 24-hour medical monitoring and comfort medications.",
    color: "primary",
  },
  {
    icon: Scan,
    title: "Mental Health Services",
    description: "Individual and group therapy for depression, anxiety, PTSD, bipolar disorder, and other mental health conditions.",
    color: "blue",
  },
  {
    icon: Ambulance,
    title: "Crisis Intervention",
    description: "24/7 crisis support and emergency response services for individuals experiencing mental health or substance use crises.",
    color: "cyan",
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-20 bg-white/90 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Our Treatment Programs
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Evidence-based treatment programs designed to address both mental health and substance use disorders for comprehensive recovery.
          </p>
        </motion.div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <ServiceCard {...service} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
