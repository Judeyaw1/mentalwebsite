import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

const galleryItems = [
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0",
    title: "Wellness Workshop 2024",
  },
  {
    type: "image",
    src: "https://images.unsplash.com/photo-1464983953574-0892a716854b?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0",
    title: "Family Support Night",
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
    src: "https://images.unsplash.com/photo-1503676382389-4809596d5290?q=80&w=600&auto=format&fit=crop&ixlib=rb-4.1.0",
    title: "Group Therapy Event",
  },
  {
    type: "youtube",
    src: "https://www.youtube.com/embed/m3W7Deq4kyo",
    title: "New Life Recovery Center",
  },
];

export default function GalleryPage() {
  return (
    <>
      <Navigation />
      <section className="py-20 bg-slate-50 min-h-screen">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-primary mb-10 text-left">Gallery</h1>
          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {galleryItems.map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl shadow p-4 flex flex-col items-center">
                {item.type === "image" && (
                  <img src={item.src} alt={item.title} className="rounded-lg w-full h-56 object-cover mb-4" />
                )}
                {item.type === "video" && (
                  <video controls className="rounded-lg w-full h-56 object-cover mb-4">
                    <source src={item.src} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                )}
                {item.type === "youtube" && (
                  <div className="w-full aspect-video mb-4">
                    <iframe
                      src={item.src}
                      title={item.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full rounded-lg border-none"
                    />
                  </div>
                )}
                <div className="font-semibold text-slate-700 text-center">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
} 