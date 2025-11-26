'use client';

import { useEffect, useState, useRef } from 'react';

const logos = [
  { name: 'TechCorp', width: 120 },
  { name: 'Innovate', width: 140 },
  { name: 'StartupX', width: 110 },
  { name: 'CloudBase', width: 130 },
  { name: 'DataFlow', width: 125 },
  { name: 'NextGen', width: 115 },
];

export default function SocialProof() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">
            Trusted by industry leaders
          </p>
        </div>

        {/* Logo Grid */}
        <div
          className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {logos.map((logo, index) => (
            <div
              key={index}
              className="group relative flex items-center justify-center p-6 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300"
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {/* Mock logo - in real app, use actual logo images */}
              <div className="relative">
                <svg
                  width={logo.width}
                  height="40"
                  viewBox="0 0 120 40"
                  className="fill-current text-gray-700"
                >
                  <rect x="0" y="8" width="30" height="24" rx="4" />
                  <rect x="35" y="12" width="80" height="4" rx="2" />
                  <rect x="35" y="20" width="60" height="4" rx="2" />
                  <text
                    x="38"
                    y="30"
                    fontSize="10"
                    fontWeight="600"
                    className="fill-current"
                  >
                    {logo.name}
                  </text>
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div
          className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-2">
              50K+
            </div>
            <div className="text-gray-600 font-medium">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-2">
              99.9%
            </div>
            <div className="text-gray-600 font-medium">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-2">
              150+
            </div>
            <div className="text-gray-600 font-medium">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent mb-2">
              4.9★
            </div>
            <div className="text-gray-600 font-medium">User Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}
