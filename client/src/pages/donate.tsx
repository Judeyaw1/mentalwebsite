import Navigation from "@/components/navigation";
import { useState } from "react";

// Unsplash mental health image
const BG_IMAGE = "https://plus.unsplash.com/premium_photo-1683865775849-b958669dca26?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

export default function DonatePage() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const amount = (form.elements.namedItem("amount") as HTMLInputElement).value;
    try {
      const res = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, amount }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Unable to start payment. Please try again.");
      }
    } catch (err) {
      alert("Unable to start payment. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navigation />
      <section className="relative py-20 min-h-screen flex items-center justify-center overflow-hidden">
        {/* Blurred background image */}
        <div
          className="absolute inset-0 w-full h-full -z-10"
          style={{
            backgroundImage: `url(${BG_IMAGE})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(8px) brightness(0.7)',
          }}
        />
        {/* Overlay for extra contrast */}
        <div className="absolute inset-0 bg-slate-900/40 -z-10" />
        <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full relative z-10">
          <h1 className="text-3xl font-bold text-primary mb-6 text-center">Support Recovery – Donate Now</h1>
          <p className="text-slate-600 mb-6 text-center">
            Your donation helps us provide life-changing treatment and support for individuals and families on their recovery journey. Every gift makes a difference!
          </p>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="block text-slate-700 font-medium mb-1">Name</label>
              <input type="text" id="name" name="name" className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" required />
            </div>
            <div>
              <label htmlFor="email" className="block text-slate-700 font-medium mb-1">Email</label>
              <input type="email" id="email" name="email" className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" required />
            </div>
            <div>
              <label htmlFor="amount" className="block text-slate-700 font-medium mb-1">Donation Amount ($)</label>
              <input type="number" id="amount" name="amount" min="1" step="any" className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary" required />
            </div>
            <button type="submit" className="w-full bg-primary text-white font-semibold py-3 rounded-lg hover:bg-emerald-600 transition-all" disabled={loading}>
              {loading ? "Processing..." : "Donate"}
            </button>
          </form>
          <div className="mt-6 text-center text-green-600 font-semibold hidden" id="thankYouMessage">
            Thank you for your generous support!
          </div>
        </div>
      </section>
    </>
  );
} 