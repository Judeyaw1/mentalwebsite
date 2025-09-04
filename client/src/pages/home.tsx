import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ServicesSection from "@/components/services-section";
import AboutSection from "@/components/about-section";
import WellnessSection from "@/components/wellness-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Calendar } from "@/components/ui/calendar";

const testimonials = [
  {
    name: "Sarah M.",
    quote:
      "Renewal Recovery gave me hope when I thought I had none left. The staff truly cared about my journey, and today I am living a life I never thought possible.",
    photo:
      "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "James T.",
    quote:
      "The dual diagnosis program changed everything for me. I finally felt understood and supported. I'm grateful for the tools and community I found here.",
    photo:
      "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Alicia R.",
    quote:
      "From the first day, I felt welcomed and safe. The therapists and group sessions helped me heal in ways I never expected. Thank you for giving me my life back!",
    photo:
      "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const calendarEvents = [
  {
    date: new Date(2025, 6, 20),
    title: "Group Therapy Session",
    description: "Join our supportive group therapy session at 5:00 PM in Room 2.",
  },
  {
    date: new Date(2025, 6, 14),
    title: "Wellness Workshop",
    description: "Mindfulness and stress reduction workshop at 3:00 PM in the Wellness Center.",
  },
  {
    date: new Date(2025, 6, 18),
    title: "Family Support Night",
    description: "Family and friends are welcome for an evening of support and education at 6:30 PM.",
  },
];

const galleryPreviewItems = [
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0",
    title: "Wellness Workshop 2024",
  },
  {
    type: "video",
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    title: "Mindfulness Session Video",
  },
  {
    type: "youtube",
    src: "https://www.youtube.com/embed/2OEL4P1Rz04",
    title: "Recovery Success Story (YouTube)",
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1464983953574-0892a716854b?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0",
    title: "Family Support Night",
  },
];

function TestimonialsSection() {
  return (
    <section className="py-20 bg-white/90 backdrop-blur-sm">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-primary mb-10">What Our Clients Say</h2>
        <Carousel
          opts={{ loop: true }}
          plugins={[
            Autoplay({ delay: 6000, stopOnInteraction: false }),
          ]}
          className="w-full"
        >
          <CarouselContent>
            {testimonials.map((t, idx) => (
              <CarouselItem key={idx}>
                <div className="flex flex-col items-center text-center px-6 py-10 bg-slate-50 rounded-2xl shadow-lg mx-2">
                  <img
                    src={t.photo}
                    alt={t.name}
                    className="w-20 h-20 rounded-full object-cover mb-4 border-4 border-primary shadow"
                  />
                  <p className="text-lg italic text-slate-700 mb-4">"{t.quote}"</p>
                  <div className="font-semibold text-primary">{t.name}</div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}

function CalendarSection() {
  const [selected, setSelected] = useState<Date | undefined>();
  const eventsForSelected = selected
    ? calendarEvents.filter(e =>
        e.date.getFullYear() === selected.getFullYear() &&
        e.date.getMonth() === selected.getMonth() &&
        e.date.getDate() === selected.getDate()
      )
    : [];
  return (
    <section className="py-20 bg-slate-100/90 backdrop-blur-sm">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-primary mb-10">Upcoming Events</h2>
        <div className="flex flex-col md:flex-row items-start md:items-stretch gap-8">
          <div className="flex-1 flex justify-center">
            <Calendar
              mode="single"
              selected={selected}
              onSelect={setSelected}
              modifiers={{
                event: calendarEvents.map(e => e.date),
              }}
              modifiersClassNames={{
                event: "bg-primary/20 border-primary border-2 text-primary font-bold",
              }}
            />
          </div>
          <div className="flex-1 w-full">
            {selected && eventsForSelected.length > 0 ? (
              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-xl font-semibold mb-2">Events on {selected.toLocaleDateString()}</h3>
                <ul className="space-y-2">
                  {eventsForSelected.map((event, idx) => (
                    <li key={idx}>
                      <div className="font-bold text-primary">{event.title}</div>
                      <div className="text-slate-700">{event.description}</div>
                    </li>
                  ))}
                </ul>
              </div>
            ) : selected ? (
              <div className="text-slate-500 text-center">No events for this day.</div>
            ) : (
              <div className="text-slate-500 text-center">Select a date to see events.</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function GalleryHighlights() {
  return (
    <section className="py-16 bg-white/90 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-primary mb-8">Gallery Highlights</h2>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {galleryPreviewItems.map((item, idx) => (
            <div key={idx} className="bg-slate-50 rounded-xl shadow p-4 flex flex-col items-center">
              {item.type === "image" && (
                <img src={item.src} alt={item.title} className="rounded-lg w-full h-40 object-cover mb-3" />
              )}
              {item.type === "video" && (
                <video controls className="rounded-lg w-full h-40 object-cover mb-3">
                  <source src={item.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
              {item.type === "youtube" && (
                <div className="w-full aspect-video mb-3">
                  <iframe
                    src={item.src}
                    title={item.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full rounded-lg border-none"
                  />
                </div>
              )}
              <div className="font-semibold text-slate-700 text-center text-sm">{item.title}</div>
            </div>
          ))}
        </div>
        <div className="flex justify-center">
          <a
            href="/gallery"
            className="bg-primary hover:bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold shadow transition-all"
          >
            View All
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative min-h-screen">
      {/* Background Image */}
      <div 
        className="fixed inset-0 w-full h-full -z-10"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />
      {/* Overlay for better text readability */}
      <div className="fixed inset-0 bg-black/30 -z-10" />
      
      <Navigation />
      <HeroSection />
      <TestimonialsSection />
      <ServicesSection />
      <AboutSection />
      <WellnessSection />
      <ContactSection />
      <GalleryHighlights />
      <CalendarSection />
      <Footer />
      
      {/* Back to Top Button */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: showBackToTop ? 1 : 0,
          scale: showBackToTop ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Button
          onClick={scrollToTop}
          size="icon"
          className="w-12 h-12 rounded-full bg-primary hover:bg-emerald-600 shadow-lg"
        >
          <ArrowUp className="h-5 w-5" />
        </Button>
      </motion.div>
    </div>
  );
}
