import { useEffect, useRef, useState } from 'react';

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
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

  const stats = [
    { number: 25, suffix: '+', label: 'YEARS OF EXCELLENCE', width: '73%' },
    { number: 1500, suffix: '+', label: 'PROJECTS COMPLETED', width: '80%' },
    { number: 100, suffix: '%', label: 'COMPLIANCE RATE', width: '84%' },
    { number: 500, suffix: '+', label: 'SATISFIED CLIENTS', width: '53%' },
  ];

  const credentials = [
    {
      icon: '/assets/icon-license.svg',
      title: 'MA LICENSED',
      description: 'Asbestos Contractor #AC-12345',
    },
    {
      icon: '/assets/icon-badge.svg',
      title: 'EPA CERTIFIED',
      description: 'Federal Environmental Protection',
    },
    {
      icon: '/assets/icon-users.svg',
      title: 'OSHA TRAINED',
      description: '40-Hour HAZWOPER Certified',
    },
    {
      icon: '/assets/icon-shield.svg',
      title: 'FULLY INSURED',
      description: '$2M Liability Coverage',
    },
  ];

  const Counter = ({ end, suffix, duration = 2000 }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!isVisible) return;

      let startTime;
      const animateCount = (currentTime) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);

        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeOutQuart * end));

        if (progress < 1) {
          requestAnimationFrame(animateCount);
        } else {
          setCount(end);
        }
      };

      requestAnimationFrame(animateCount);
    }, [isVisible, end, duration]);

    return (
      <span>
        {count.toLocaleString()}
        <span className="italic text-[#f5b301]">{suffix}</span>
      </span>
    );
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-gradient-to-b from-[#0b1320] to-[#0b1e3c] py-16 sm:py-20 lg:py-[110px] px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-[1550px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-10 sm:gap-12 lg:gap-[62px] items-start lg:items-center justify-center">
          {/* Left Column - Stats */}
          <div className="w-full lg:w-auto flex flex-col gap-6 sm:gap-7 lg:gap-[28px] animate-fade-in opacity-0 animation-delay-200">
            {/* Header */}
            <div className="flex flex-col items-start">
              <p className="text-[#f5b301] text-[14px] sm:text-[15px] lg:text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px] mb-2">
                BY THE NUMBERS
              </p>
              <h2 className="text-white text-[40px] sm:text-[52px] lg:text-[64px] font-['Instrument_Serif',serif] leading-tight">
                Proven <span className="italic text-[#f5b301]">Excellence</span>
              </h2>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-x-[20px] lg:gap-y-[24px] w-full lg:w-[626px]">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`stats-card bg-[#0c2142] border border-[rgba(255,255,255,0.1)] p-5 sm:p-6 h-[180px] sm:h-[190px] lg:h-[204px] flex flex-col justify-between group animate-fade-in opacity-0`}
                  style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                >
                  <div className="flex flex-col gap-2 lg:gap-[10px]">
                    <p className="text-white text-[40px] sm:text-[44px] lg:text-[48px] font-['Instrument_Serif',serif] leading-none">
                      {isVisible ? (
                        <Counter end={stat.number} suffix={stat.suffix} />
                      ) : (
                        <span>0{stat.suffix}</span>
                      )}
                    </p>
                    <p className="text-white text-[12px] sm:text-[13px] lg:text-[14px] font-['NORD-Regular',sans-serif] tracking-[1.4px] opacity-75">
                      {stat.label}
                    </p>
                  </div>

                  {/* Progress Bar */}
                  <div className="flex flex-col gap-0">
                    <div className="h-[2px] bg-[rgba(245,179,1,0.2)] relative overflow-hidden" style={{ width: stat.width }}>
                      <div
                        className={`h-full bg-gradient-to-r from-[#f5b301] to-[rgba(245,179,1,0.5)] transition-transform duration-1000 ease-out ${
                          isVisible ? 'translate-x-0' : '-translate-x-full'
                        }`}
                        style={{ transitionDelay: `${0.5 + index * 0.1}s` }}
                      />
                    </div>
                    <div className="h-[2px] bg-[rgba(255,255,255,0.05)] w-full" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Center Divider */}
          <div className="hidden lg:block w-[80px] h-[432px] relative shrink-0 animate-fade-in opacity-0 animation-delay-400">
            <img
              src="/assets/divider-vertical.svg"
              alt=""
              className="w-full h-full object-contain"
            />
          </div>

          {/* Right Column - Credentials */}
          <div className="w-full lg:w-auto flex flex-col gap-6 sm:gap-7 lg:gap-[28px] animate-fade-in opacity-0 animation-delay-500">
            {/* Header */}
            <div className="flex flex-col items-start">
              <p className="text-[#f5b301] text-[14px] sm:text-[15px] lg:text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px] mb-2">
                CREDENTIALS
              </p>
              <h2 className="text-white text-[40px] sm:text-[52px] lg:text-[64px] font-['Instrument_Serif',serif] leading-tight">
                Fully <span className="italic text-[#f5b301]">Certified</span>
              </h2>
            </div>

            {/* Credentials List */}
            <div className="flex flex-col gap-3 sm:gap-4 lg:gap-[16px] w-full lg:w-[627px]">
              {credentials.map((cred, index) => (
                <div
                  key={index}
                  className={`credential-card bg-[#0c2142] border border-[rgba(255,255,255,0.1)] p-5 sm:p-6 lg:p-[24px] flex items-center gap-3 sm:gap-4 lg:gap-[15px] group animate-fade-in opacity-0`}
                  style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                >
                  {/* Icon */}
                  <div className="bg-[rgba(245,179,1,0.05)] border-[1.263px] border-[rgba(245,179,1,0.5)] w-[44px] h-[44px] sm:w-[46px] sm:h-[46px] lg:w-[48px] lg:h-[48px] flex items-center justify-center shrink-0 transition-all duration-500 group-hover:bg-[rgba(245,179,1,0.15)] group-hover:scale-110">
                    <img
                      src={cred.icon}
                      alt=""
                      className="w-[22px] h-[22px] sm:w-[23px] sm:h-[23px] lg:w-[24px] lg:h-[24px]"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex items-center justify-between gap-2">
                    <div className="flex flex-col gap-1 lg:gap-[5px]">
                      <p className="text-white text-[17px] sm:text-[19px] lg:text-[20px] font-['NORD-Regular',sans-serif] tracking-[2px] transition-colors duration-300 group-hover:text-[#f5b301]">
                        {cred.title}
                      </p>
                      <p className="text-white text-[14px] sm:text-[15px] lg:text-[16px] font-['Instrument_Sans',sans-serif] font-medium opacity-75" style={{ fontVariationSettings: "'wdth' 100" }}>
                        {cred.description}
                      </p>
                    </div>

                    {/* Check Icon */}
                    <div className="w-[22px] h-[22px] sm:w-[23px] sm:h-[23px] lg:w-[24px] lg:h-[24px] shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12">
                      <img
                        src="/assets/icon-check-circle.svg"
                        alt=""
                        className="w-full h-full"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
