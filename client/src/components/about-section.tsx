import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Shield, Clock } from "lucide-react";
import TeamMemberCard from "@/components/ui/team-member-card";

const features = [
  {
    icon: Award,
    title: "Licensed Professionals",
    description: "Accreditation: We are a dually accredited program with a 72% retention rate in Baltimore City.",
  },
  {
    icon: Shield,
    title: "Evidence-Based Treatment", 
    description: "Intake : We have a 24-hour intake line as well as   weekends and holidays. Mobile COVID testing: We have mobile.  COVID-19 testing for our clients every 14 days.",
    color: "blue",
  },
  {
    icon: Clock,
    title: "24/7 Crisis Support",
    description: "We provide different levels of care Level 1 - outpatient services Level 2 - Intensive outpatient/partial hospitalization Level 3 - Residential/Inpatient services",
    color: "cyan",
  },
];

const teamMembers: Array<{
  name: string;
  role: string;
  description: string;
  image: string;
  color: "primary" | "blue" | "cyan";
}> = [
  {
    name: "Vennieth L. McCormick",
    role: "Founder/Executive Director",
    description: " For more than 2 decades I have had a front row seat to the devastation caused by substance abuse and addiction. I have witnessed the personal destruction and devastation to families, and unfortunately, the demoralization many individuals experience because of recovery programs that fail to rehabilitate.  Our \"NewLife Recovery\" program was founded because our team believe that real – permanent recovery is possible. My testimony is that recovery results in new life!",
    image: "https://www.newliferecoverycenter.org/wp-content/uploads/2024/03/Vennieth-McCormick-1.jpg",
    color: "primary",
  },
  {
    name: "Dr. Michael Chen",
    role: "Psychiatrist",
    description: "Board-certified psychiatrist specializing in addiction psychiatry and medication-assisted treatment for dual diagnosis patients.",
    image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400",
    color: "blue",
  },
  {
    name: "Dr. Emily Rodriguez",
    role: "Licensed Therapist",
    description: "Licensed clinical social worker with expertise in cognitive behavioral therapy and dialectical behavior therapy for substance use disorders.",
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
    <section id="about" className="py-20 bg-slate-50/90 backdrop-blur-sm">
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
                Why Choose Renewal Recovery?
              </h2>
              <p className="text-xl text-slate-600">
              We believe that authenticity, openness, honesty, responsibility, and the right support are key elements to building strong, long-lasting relationships and partnerships. And this is always true  in our team, with our staff or with our clients - we always go the extra mile and never give up.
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
              src="https://plus.unsplash.com/premium_photo-1663054303713-a72e35a012f6?q=80&w=1458&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
              Meet Our Clinical Team
            </h3>
            <p className="text-xl text-slate-600">
              Our compassionate professionals are dedicated to guiding you through every step of your recovery journey.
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
