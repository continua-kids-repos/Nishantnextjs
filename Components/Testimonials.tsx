"use client";

import { useEffect, useState } from "react";

interface Review {
  text: string;
  author: string;
  rating: number;
  avatar: string;
}

const reviews: Review[] = [
  {
    text: "My kid has been coming to continua for 2 months now and after attending sessions we have been able to see an improvement. Rhea mam is the therapist, she is very friendly and cooperative when it comes to discussing various things and patient enough to explain the same to us. My kid is happy meeting her and learning things that itself is a testimony for me that Rhea mam is doing a good job. Thanks to the team.",
    author: "shweta",
    rating: 5,
    avatar: "/google.png",
  },
  {
    text: "Wonderful experience at this center. Therapists are skillful and supportive. Highly recommended for child development needs.",
    author: "arun",
    rating: 5,
    avatar: "/google.png",
  },
  {
    text: "My child looks forward to every session. The progress is evident and the staff is very caring. Thank you Continua Kids.",
    author: "anita",
    rating: 5,
    avatar: "/google.png",
  },
  {
    text: "The explanations and therapy structure is very helpful for parents. Happy with our decision.",
    author: "rahul",
    rating: 4,
    avatar: "/google.png",
  },
  {
    text: "They are patient and address every concern with detail. We see good improvement in our child.",
    author: "puneet",
    rating: 5,
    avatar: "/google.png",
  },
  {
    text: "Supportive environment and good facilities. Our family is thankful for their expertise.",
    author: "meera",
    rating: 4,
    avatar: "/google.png",
  },
  {
    text: "Truly appreciate the staff’s friendly attitude. Sessions helped not just my kid but us parents too.",
    author: "neha",
    rating: 5,
    avatar: "/google.png",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <span className="text-yellow-300 text-xl select-none" aria-label={`${count} star rating`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i}>★</span>
      ))}
    </span>
  );
}

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % reviews.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="max-w-7xl mx-auto py-12 flex flex-col md:flex-row gap-18 items-stretch">
      {/* Left: Image and heading */}
      <div
        className="md:w-1/3 w-full rounded-2xl h-130 bg-cover  bg-center relative flex flex-col justify-end"
        style={{ backgroundImage: 'url("What our Parents Say.jpg")' }}
      >
        <div className="absolute inset-0 bg-black/40 rounded-2xl" />
        <div className="relative z-10 p-6 text-white">
          <p className="text-sm mb-2 uppercase tracking-widest">Testimonials</p>
          <h2 className="text-3xl font-bold">What our Parents Say?</h2>
        </div>
      </div>

      {/* Right: Review slider */}
      <div className="md:w-1/2 w-full bg-gray-50 rounded-2xl p-8 flex flex-col justify-between min-h-[320px] shadow-md">
        <div className="flex flex-col items-center pb-4">
          <p className="text-center text-gray-700 mb-6 px-2" aria-live="polite">
            {reviews[currentIndex].text}
          </p>
          <img
            src={reviews[currentIndex].avatar}
            alt={`${reviews[currentIndex].author}'s avatar`}
            className="w-12 h-12 rounded-full mb-2 border border-gray-300"
          />
          <p className="font-semibold">{reviews[currentIndex].author}</p>
          <Stars count={reviews[currentIndex].rating} />
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center gap-2" role="tablist" aria-label="Testimonial navigation dots">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to review ${idx + 1}`}
              aria-selected={currentIndex === idx}
              role="tab"
              className={`h-3 w-3 rounded-full border-2 transition-colors ${
                currentIndex === idx ? "bg-gray-600 border-gray-600" : "bg-gray-300 border-gray-400"
              }`}
              type="button"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
