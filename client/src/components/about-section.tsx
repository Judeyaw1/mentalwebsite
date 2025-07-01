import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Shield, Clock } from "lucide-react";
import TeamMemberCard from "@/components/ui/team-member-card";

const features = [
  {
    icon: Award,
    title: "Expert Medical Team",
    description: "Our board-certified physicians bring decades of experience and specialized expertise to your care.",
    color: "primary",
  },
  {
    icon: Shield,
    title: "Advanced Technology", 
    description: "State-of-the-art medical equipment and innovative treatment methods for accurate diagnosis and effective care.",
    color: "blue",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Round-the-clock emergency services and telemedicine consultations for your convenience and peace of mind.",
    color: "cyan",
  },
];

const teamMembers = [
  {
    name: "Dr. Sarah Johnson",
    role: "Chief Cardiologist",
    description: "15+ years of experience in cardiovascular medicine and cardiac surgery.",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
    color: "primary",
  },
  {
    name: "Dr. Michael Chen",
    role: "Neurologist",
    description: "Specialist in neurodegenerative diseases and advanced neurological treatments.",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
    color: "blue",
  },
  {
    name: "Dr. Emily Rodriguez",
    role: "Family Medicine",
    description: "Comprehensive family care with focus on preventive medicine and patient education.",
    image: "https://images.unsplash.com/photo-1594824378871-7f45c0b5fe8c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
    color: "cyan",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const teamRef = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const teamInView = useInView(teamRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">
                Why Choose HealthCare Plus?
              </h2>
              <p className="text-xl text-slate-600">
                We're committed to providing exceptional healthcare services with a patient-centered approach that puts your well-being first.
              </p>
            </div>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="flex items-start space-x-4"
                >
                  <div className={`w-12 h-12 ${
                    feature.color === 'primary' ? 'bg-primary/10' :
                    feature.color === 'blue' ? 'bg-blue-100' : 'bg-cyan-100'
                  } rounded-full flex items-center justify-center flex-shrink-0`}>
                    <feature.icon className={`h-6 w-6 ${
                      feature.color === 'primary' ? 'text-primary' :
                      feature.color === 'blue' ? 'text-blue-600' : 'text-cyan-600'
                    }`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Modern medical facility"
              className="rounded-2xl shadow-xl w-full"
            />

            {/* Stats Overlay */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-lg">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">98%</div>
                  <div className="text-xs text-slate-600">Patient Satisfaction</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">10K+</div>
                  <div className="text-xs text-slate-600">Lives Saved</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-cyan-600">15</div>
                  <div className="text-xs text-slate-600">Awards Won</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Team Section */}
        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h3 className="text-3xl font-bold text-slate-800 mb-4">
              Meet Our Medical Team
            </h3>
            <p className="text-xl text-slate-600">
              Our dedicated professionals are here to provide you with the best possible care.
            </p>
          </motion.div>

          <div ref={teamRef} className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                animate={teamInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
              >
                <TeamMemberCard {...member} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
