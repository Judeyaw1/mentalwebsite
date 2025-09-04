import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import Navigation from "@/components/navigation";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";


const treatmentPrograms = [
  {
    name: "Dual Diagnosis Treatment",
    description:
      "Comprehensive care for individuals facing both substance use and mental health disorders. Our integrated approach addresses both conditions simultaneously for lasting recovery.",
    image: "https://www.discoverynj.org/wp-content/uploads/2022/11/dual-diagnosis.jpeg",
    features: [
      "Integrated mental health and addiction care",
      "Personalized treatment plans",
      "Evidence-based therapies (CBT, DBT, trauma-informed care)",
      "Medication-assisted treatment options",
      "Family and peer support integration",
    ],
    for: "Individuals with co-occurring mental health and substance use disorders."
  },
  {
    name: "Outpatient Programs",
    description:
      "Flexible treatment options including Intensive Outpatient Programs (IOP) and Partial Hospitalization Programs (PHP) for those who need structured support while maintaining daily responsibilities.",
    image: "https://lighthousehealingcenterms.com/wp-content/uploads/2024/03/intensive-outpatient-program-near-me.jpg",
    features: [
      "Day and evening sessions",
      "Group and individual therapy",
      "Relapse prevention and life skills training",
      "Ongoing psychiatric and medical support",
      "Step-down and aftercare planning",
    ],
    for: "Clients who need support but do not require 24/7 supervision."
  },
  {
    name: "Residential Treatment",
    description:
      "24/7 supervised care in a safe, structured environment. Our residential program provides intensive therapy, medical monitoring, and holistic wellness activities.",
    image: "https://www.constellationbehavioralhealth.com/wp-content/uploads/2019/06/What-Happens-After-Residential-Treatment-The-Importance-of-a-Strong-Support-System.jpg",
    features: [
      "Round-the-clock clinical and medical support",
      "Daily group and individual therapy",
      "Holistic therapies (yoga, mindfulness, fitness)",
      "Nutritional counseling and wellness planning",
      "Family involvement and education",
    ],
    for: "Individuals needing immersive, supportive care for stabilization and recovery."
  },
  {
    name: "Medical Detox",
    description:
      "Safe, medically supervised detoxification to manage withdrawal symptoms and prepare for ongoing treatment. Comfort and safety are our top priorities.",
    image: "https://b3054358.smushcdn.com/3054358/wp-content/uploads/2020/08/shutterstock_490471501-1.jpg?lossy=2&strip=1&webp=1",
    features: [
      "24-hour medical monitoring",
      "Comfort medications as needed",
      "Emotional and psychological support",
      "Transition planning to next level of care",
      "Private, supportive environment",
    ],
    for: "Clients beginning their recovery journey who need to safely withdraw from substances."
  },
  {
    name: "Mental Health Services",
    description:
      "Comprehensive mental health care for depression, anxiety, PTSD, bipolar disorder, and more. We offer therapy, medication management, and support groups.",
    image: "https://pacifichealthsystems.com/wp-content/uploads/2021/05/mental-health-image.jpg",
    features: [
      "Individual and group therapy",
      "Medication management",
      "Trauma-informed care",
      "Coping skills and stress management",
      "Peer and family support",
    ],
    for: "Anyone seeking help for mental health challenges, with or without substance use issues."
  },
  {
    name: "Crisis Intervention",
    description:
      "24/7 crisis support and emergency response for individuals experiencing acute mental health or substance use crises. Immediate help when you need it most.",
    image: "https://evokewellnessfl.com/wp-content/uploads/2022/08/What-Happens-During-a-Crisis-Intervention.jpg",
    features: [
      "Immediate assessment and stabilization",
      "Access to emergency medical and psychiatric care",
      "Safety planning and follow-up",
      "Family and community resource connection",
      "Confidential, compassionate support",
    ],
    for: "Anyone in crisis or needing urgent support for themselves or a loved one."
  },
];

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

export default function ServicesPage() {
  return (
    <>
      <Navigation />
      <section className="py-20 bg-slate-50 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-left text-primary mb-10">Our Treatment Programs</h1>
          <div className="space-y-10">
            {treatmentPrograms.map((program, idx) => {
              const sectionId = getSectionId(program.name);
              return (
                <motion.div
                  key={program.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <Card className="p-8 rounded-2xl shadow-lg bg-white" id={sectionId}>
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                      <div>
                        <h2 className="text-2xl font-semibold text-slate-800 mb-2">{program.name}</h2>
                        <p className="text-slate-600 mb-4">{program.description}</p>
                        <ul className="list-disc pl-6 mb-4 text-slate-700">
                          {program.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                          ))}
                        </ul>
                        <div className="mb-4 text-slate-500 italic">{program.for}</div>
                        <a
                          href="#contact"
                          className="inline-block bg-primary text-white hover:bg-emerald-600 rounded-full px-6 py-2 font-semibold shadow-md transition-colors"
                        >
                          Start Your Recovery
                        </a>
                      </div>
                      <div className="relative">
                        <img
                          src={program.image}
                          alt={program.name}
                          className="w-full h-64 object-cover rounded-xl shadow-lg"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      <ContactSection />
      <Footer />
    </>
  );
} 