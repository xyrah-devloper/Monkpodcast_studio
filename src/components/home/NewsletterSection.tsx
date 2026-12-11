"use client";

import { useState } from "react";
import Image from "next/image";
import { Loader2, CheckCircle2 } from "lucide-react";

export default function NewsletterSection() {
  const [name, setName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isLoading) return;

    setIsLoading(true);
    setStatus("idle");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, contactNumber, email, notes }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setMessage(data.message || "Successfully subscribed to the newsletter.");
        setName("");
        setContactNumber("");
        setEmail("");
        setNotes("");
      } else {
        setStatus("error");
        setMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="newsletter" className="bg-[#f5f5f5] py-20 md:py-28">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          {/* Left Image Side */}
          <div className="flex flex-col gap-6 h-full">
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:flex-1 rounded-[32px] overflow-hidden shadow-sm border border-gray-100">
              <Image
                src="/images/reserve-spot.jpg"
                alt="Guest recording at Monk Podcast Studio"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:flex-1 rounded-[32px] overflow-hidden shadow-sm border border-gray-100">
              <Image
                src="/images/reserve-spot-2.jpg"
                alt="Monk Podcast Studio set with accent lighting"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Right Content Side */}
          <div className="text-center lg:text-left">
          {/* Main Title */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0d141a] leading-tight mb-4 tracking-tight">
            Reserve Your Spot at Monk Podcast Studio
          </h2>
          {/* Subtitle */}
          <p className="text-[#727586] text-base md:text-lg mb-10 leading-relaxed font-normal max-w-xl mx-auto lg:mx-0">
            Bring your story to life with professional podcast, photo, and video production — at Coimbatore’s best podcast studio.
          </p>

          {status === "success" ? (
            <div className="flex flex-col items-center gap-3 py-6 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 max-w-md mx-auto lg:mx-0">
              <CheckCircle2 className="w-10 h-10 text-green-500" />
              <p className="text-[#0d141a] font-semibold text-base">{message}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 max-w-md mx-auto lg:mx-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="text-left">
                  <label
                    htmlFor="newsletter-name"
                    className="block text-sm font-semibold text-[#0d141a] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="newsletter-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    disabled={isLoading}
                    className="w-full bg-white border border-[#dadce0] rounded-xl px-4 py-3.5 text-sm text-[#0d141a] placeholder:text-gray-400 focus:outline-none focus:border-[#0d141a] focus:ring-1 focus:ring-[#0d141a] transition-all"
                  />
                </div>

                <div className="text-left">
                  <label
                    htmlFor="newsletter-contact"
                    className="block text-sm font-semibold text-[#0d141a] mb-2"
                  >
                    Your Contact Number
                  </label>
                  <input
                    id="newsletter-contact"
                    type="tel"
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="Enter your contact number"
                    required
                    disabled={isLoading}
                    className="w-full bg-white border border-[#dadce0] rounded-xl px-4 py-3.5 text-sm text-[#0d141a] placeholder:text-gray-400 focus:outline-none focus:border-[#0d141a] focus:ring-1 focus:ring-[#0d141a] transition-all"
                  />
                </div>
              </div>

              <div className="text-left">
                <label
                  htmlFor="newsletter-email"
                  className="block text-sm font-semibold text-[#0d141a] mb-2"
                >
                  Your Email Address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email here"
                  required
                  disabled={isLoading}
                  className="w-full bg-white border border-[#dadce0] rounded-xl px-4 py-3.5 text-sm text-[#0d141a] placeholder:text-gray-400 focus:outline-none focus:border-[#0d141a] focus:ring-1 focus:ring-[#0d141a] transition-all"
                />
              </div>

              <div className="text-left">
                <label
                  htmlFor="newsletter-notes"
                  className="block text-sm font-semibold text-[#0d141a] mb-2"
                >
                  Notes
                </label>
                <textarea
                  id="newsletter-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your requirements"
                  disabled={isLoading}
                  className="w-full bg-white border border-[#dadce0] rounded-xl px-4 py-3.5 text-sm text-[#0d141a] placeholder:text-gray-400 focus:outline-none focus:border-[#0d141a] focus:ring-1 focus:ring-[#0d141a] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !email || !name || !contactNumber}
                className="w-full bg-[#0d141a] hover:bg-black text-white font-medium py-3.5 px-8 rounded-full text-sm shadow-sm transition-all duration-300 disabled:opacity-60 cursor-pointer min-h-[48px]"
                id="newsletter-submit-btn"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </span>
                ) : (
                  "Submit the Enquiry"
                )}
              </button>
            </form>
          )}

          {status === "error" && (
            <p className="mt-3 text-red-500 text-xs font-medium">{message}</p>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
