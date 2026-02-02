import { useEffect, useRef, useState } from 'react';

export default function Process() {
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

  const steps = [
    {
      id: 1,
      number: '1',
      title: 'Consultation',
      description: 'We visit your property, evaluate the scope, and provide a detailed quote.',
      image: '/assets/process-step-1.png',
    },
    {
      id: 2,
      number: '2',
      title: 'Testing',
      description: 'Professional sampling and lab analysis with complete documentation.',
      image: '/assets/process-step-2.png',
    },
    {
      id: 3,
      number: '3',
      title: 'Execution',
      description: 'Licensed crew performs work following all safety protocols.',
      image: '/assets/process-step-3.png',
    },
    {
      id: 4,
      number: '4',
      title: 'Clearance',
      description: 'Air testing, waste manifests, and certificate of completion.',
      image: '/assets/process-step-4.png',
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white py-16 sm:py-20 lg:py-[125px] px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-[1920px] mx-auto flex flex-col items-center">
        {/* Section Header */}
        <div className={`flex flex-col items-center mb-10 sm:mb-12 lg:mb-[50px] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-[#f5b301] text-[14px] sm:text-[15px] lg:text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px] text-center mb-2">
            PROCESS
          </p>
          <h2 className="text-[#0b1320] text-[40px] sm:text-[52px] lg:text-[64px] font-['Instrument_Serif',serif] text-center mb-3 sm:mb-4 leading-tight">
            How It Works
          </h2>
          <p className="text-[#0b1320] text-[16px] sm:text-[17px] lg:text-[18px] font-['Instrument_Sans',sans-serif] font-medium text-center opacity-50" style={{ fontVariationSettings: "'wdth' 100" }}>
            Our proven process ensures safe, compliant, and thorough completion
          </p>
        </div>

        {/* Process Steps - Desktop Layout */}
        <div className="hidden lg:block relative w-full max-w-[1435px]">
          {/* Images Row */}
          <div className="flex justify-between items-start mb-[30px]">
            {steps.map((step, index) => (
              <div
                key={`img-${step.id}`}
                className={`relative w-[344px] h-[301px] overflow-hidden group transition-all duration-1000`}
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.95)',
                  transitionDelay: `${0.2 + index * 0.15}s`,
                }}
              >
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[rgba(245,179,1,0.1)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            ))}
          </div>

          {/* Number Badges with Arrows Row */}
          <div
            className="flex items-center justify-center mb-[30px] transition-all duration-1000"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: '0.8s',
            }}
          >
            {/* Badge 1 */}
            <div className="process-badge bg-[rgba(245,179,1,0.05)] border border-[rgba(245,179,1,0.5)] border-solid w-[38px] h-[38px] flex items-center justify-center shrink-0">
              <span className="text-[#f5b301] text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px]">
                1
              </span>
            </div>

            {/* Line 1 */}
            <div className="h-[1px] w-[326px] shrink-0 bg-[#f5b301]"></div>

            {/* Badge 2 */}
            <div className="process-badge bg-[rgba(245,179,1,0.05)] border border-[rgba(245,179,1,0.5)] border-solid w-[38px] h-[38px] flex items-center justify-center shrink-0">
              <span className="text-[#f5b301] text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px]">
                2
              </span>
            </div>

            {/* Line 2 */}
            <div className="h-[1px] w-[325px] shrink-0 bg-[#f5b301]"></div>

            {/* Badge 3 */}
            <div className="process-badge bg-[rgba(245,179,1,0.05)] border border-[rgba(245,179,1,0.5)] border-solid w-[38px] h-[38px] flex items-center justify-center shrink-0">
              <span className="text-[#f5b301] text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px]">
                3
              </span>
            </div>

            {/* Line 3 */}
            <div className="h-[1px] w-[326px] shrink-0 bg-[#f5b301]"></div>

            {/* Badge 4 */}
            <div className="process-badge bg-[rgba(245,179,1,0.05)] border border-[rgba(245,179,1,0.5)] border-solid w-[38px] h-[38px] flex items-center justify-center shrink-0">
              <span className="text-[#f5b301] text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px]">
                4
              </span>
            </div>
          </div>

          {/* Text Content Row */}
          <div className="flex justify-between items-start">
            {steps.map((step, index) => (
              <div
                key={`text-${step.id}`}
                className={`flex flex-col items-center gap-[10px] text-[#0b1320] text-center w-[303px] transition-all duration-1000`}
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transitionDelay: `${1.0 + index * 0.1}s`,
                }}
              >
                <h3 className="text-[32px] font-['Instrument_Serif',serif] leading-normal">
                  {step.title}
                </h3>
                <p className="text-[16px] font-['Instrument_Sans',sans-serif] font-medium leading-[26px] opacity-60" style={{ fontVariationSettings: "'wdth' 100" }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Process Steps - Mobile/Tablet Layout */}
        <div className="lg:hidden flex flex-col gap-8 sm:gap-10 w-full max-w-[500px]">
          {steps.map((step, index) => (
            <div
              key={step.id}
              className={`flex flex-col items-center gap-6 transition-all duration-1000`}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transitionDelay: `${0.2 + index * 0.15}s`,
              }}
            >
              {/* Image */}
              <div className="relative w-full h-[240px] sm:h-[280px] overflow-hidden">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col items-center gap-5 w-full px-4">
                {/* Number Badge */}
                <div className="bg-[rgba(245,179,1,0.05)] border border-[rgba(245,179,1,0.5)] w-[36px] h-[36px] flex items-center justify-center">
                  <span className="text-[#f5b301] text-[15px] font-['NORD-Medium',sans-serif] tracking-[1.6px]">
                    {step.number}
                  </span>
                </div>

                {/* Text */}
                <div className="flex flex-col items-center gap-2 text-[#0b1320] text-center">
                  <h3 className="text-[26px] sm:text-[28px] font-['Instrument_Serif',serif]">
                    {step.title}
                  </h3>
                  <p className="text-[15px] sm:text-[16px] font-['Instrument_Sans',sans-serif] font-medium leading-relaxed opacity-60" style={{ fontVariationSettings: "'wdth' 100" }}>
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Arrow Divider (except for last step) */}
              {index < steps.length - 1 && (
                <div className="flex items-center justify-center mt-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 5L12 19M12 19L5 12M12 19L19 12" stroke="#f5b301" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
