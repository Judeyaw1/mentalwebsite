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

const services = [
  {
    icon: Stethoscope,
    title: "General Medicine",
    description: "Comprehensive primary care services including routine check-ups, preventive care, and treatment of common illnesses.",
    color: "primary",
  },
  {
    icon: Heart,
    title: "Cardiology",
    description: "Advanced cardiac care including ECG, echocardiography, and specialized treatment for heart conditions.",
    color: "blue",
  },
  {
    icon: Brain,
    title: "Neurology",
    description: "Expert neurological care for conditions affecting the brain, spinal cord, and nervous system.",
    color: "cyan",
  },
  {
    icon: Scan,
    title: "Diagnostic Imaging",
    description: "State-of-the-art imaging services including MRI, CT scans, ultrasound, and X-ray diagnostics.",
    color: "primary",
  },
  {
    icon: Users,
    title: "Family Medicine",
    description: "Comprehensive care for patients of all ages, from newborns to seniors, with a focus on preventive medicine.",
    color: "blue",
  },
  {
    icon: Ambulance,
    title: "Emergency Care",
    description: "24/7 emergency medical services with rapid response times and life-saving interventions.",
    color: "cyan",
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
            Our Medical Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Comprehensive healthcare solutions tailored to your needs with state-of-the-art facilities and expert medical professionals.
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
