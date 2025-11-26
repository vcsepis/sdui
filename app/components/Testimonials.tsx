'use client';

import { useEffect, useRef, useState } from 'react';

const testimonials = [
  {
    quote: "monmi has completely transformed how our team collaborates. The intuitive design and powerful features make it a joy to use every day.",
    author: "Sarah Chen",
    role: "Head of Product",
    company: "TechCorp",
    avatar: "SC",
  },
  {
    quote: "The best investment we've made this year. Our productivity has increased by 40% since switching to monmi.",
    author: "Michael Rodriguez",
    role: "CEO",
    company: "StartupX",
    avatar: "MR",
  },
  {
    quote: "Beautiful, fast, and powerful. monmi strikes the perfect balance between simplicity and functionality.",
    author: "Emma Thompson",
    role: "Design Lead",
    company: "Innovate",
    avatar: "ET",
  },
  {
    quote: "The customer support is exceptional. They truly care about their users and it shows in every interaction.",
    author: "David Kim",
    role: "Engineering Manager",
    company: "CloudBase",
    avatar: "DK",
  },
  {
    quote: "We tried dozens of tools before finding monmi. Nothing else comes close to this level of polish and attention to detail.",
    author: "Lisa Anderson",
    role: "Operations Director",
    company: "DataFlow",
    avatar: "LA",
  },
  {
    quote: "monmi has become an essential part of our workflow. I can't imagine working without it now.",
    author: "James Wilson",
    role: "CTO",
    company: "NextGen",
    avatar: "JW",
  },
];

export default function Testimonials() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute('data-index'));
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set([...prev, index]));
          }
        });
      },
      { threshold: 0.1 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      cardRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 gradient-mesh">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-3">
            Testimonials
          </h2>
          <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
            Loved by teams
            <span className="block bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              around the world
            </span>
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Don't just take our word for it. Here's what our customers have to say.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              data-index={index}
              className={`group relative bg-white p-8 rounded-3xl shadow-md hover:shadow-2xl transition-all duration-500 ${
                visibleCards.has(index)
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${(index % 3) * 100}ms` }}
            >
              {/* Quote mark */}
              <div className="absolute top-6 right-6 text-6xl text-primary-100 font-serif leading-none">
                "
              </div>

              {/* Content */}
              <div className="relative z-10">
                {/* Quote */}
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {testimonial.quote}
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
                    {testimonial.avatar}
                  </div>

                  {/* Info */}
                  <div>
                    <div className="font-bold text-gray-900">
                      {testimonial.author}
                    </div>
                    <div className="text-sm text-gray-600">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover border effect */}
              <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-primary-200 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
