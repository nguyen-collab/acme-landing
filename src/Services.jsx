export default function Services() {
  const services = [
    {
      id: 1,
      image: '/assets/service-card-1.png',
      icon: '/assets/icon-note.svg',
      title: 'Asbestos Testing',
      description: 'Professional inspection and laboratory analysis to identify asbestos-containing materials in your property.',
    },
    {
      id: 2,
      image: '/assets/service-card-2.png',
      icon: '/assets/icon-truck.svg',
      title: 'Asbestos Removal',
      description: 'Safe, compliant abatement by licensed professionals with full documentation and clearance testing.',
    },
    {
      id: 3,
      image: '/assets/service-card-3.png',
      icon: '/assets/icon-demolition.svg',
      title: 'Demolition',
      description: 'Controlled demolition for residential and commercial projects, with environmental hazards handled in-house.',
      iconRotate: true,
    },
  ];

  return (
    <section id="services" className="relative w-full bg-white py-20 sm:py-24 lg:py-[125px] px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1920px] mx-auto flex flex-col items-center justify-center">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-10 sm:mb-12 lg:mb-[50px] animate-fade-in opacity-0 animation-delay-200">
          <p className="text-[#f5b301] text-[14px] sm:text-[15px] lg:text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px] text-center mb-2">
            SERVICES
          </p>
          <h2 className="text-[#0b1320] text-[40px] sm:text-[52px] lg:text-[64px] font-['Instrument_Serif',serif] text-center mb-3 sm:mb-4 leading-tight">
            Our Services
          </h2>
          <p className="text-[#0b1320] text-[16px] sm:text-[17px] lg:text-[18px] font-['Instrument_Sans',sans-serif] font-medium text-center opacity-50 max-w-[600px]" style={{ fontVariationSettings: "'wdth' 100" }}>
            We professionalize in Asbestos Testing/Removal & Demolition
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-[20px] w-full max-w-[1450px]">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`service-card group relative h-[450px] sm:h-[520px] lg:h-[618px] flex flex-col items-center justify-end px-8 sm:px-10 lg:px-[42px] py-6 sm:py-7 lg:py-[25px] overflow-hidden animate-fade-in opacity-0`}
              style={{ animationDelay: `${0.4 + index * 0.15}s` }}
            >
              {/* Background Image */}
              <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-110">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[rgba(0,0,0,0.6)] to-[53.56%] transition-opacity duration-500 group-hover:opacity-90" />
              </div>

              {/* Card Content */}
              <div className="relative z-10 flex flex-col items-center gap-3 sm:gap-4 lg:gap-[15px] w-full max-w-[381px] transform transition-transform duration-500 group-hover:-translate-y-3">
                {/* Icon */}
                <div className={`w-[30px] h-[30px] sm:w-[32px] sm:h-[32px] lg:w-[34px] lg:h-[34px] transition-all duration-500 group-hover:scale-110 group-hover:brightness-125 ${service.iconRotate ? 'rotate-180' : ''}`}>
                  <img
                    src={service.icon}
                    alt=""
                    className="w-full h-full"
                  />
                </div>

                {/* Title */}
                <h3 className="text-white text-[28px] sm:text-[34px] lg:text-[40px] font-['Instrument_Serif',serif] text-center leading-tight transition-all duration-500 group-hover:text-[#f5b301]">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-white text-[15px] sm:text-[16px] lg:text-[18px] font-['Instrument_Sans',sans-serif] font-medium text-center leading-relaxed lg:leading-[26px] opacity-80 transition-opacity duration-500 group-hover:opacity-100" style={{ fontVariationSettings: "'wdth' 100" }}>
                  {service.description}
                </p>

                {/* Learn More Link */}
                <div className="flex items-center gap-[5px] mt-1 sm:mt-2 cursor-pointer group/link">
                  <span className="text-[#f5b301] text-[14px] sm:text-[15px] lg:text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px] transition-all duration-300 group-hover/link:tracking-[2px]">
                    LEARN MORE
                  </span>
                  <div className="w-[12px] h-[12px] sm:w-[13px] sm:h-[13px] lg:w-[14px] lg:h-[14px] transition-transform duration-300 group-hover/link:translate-x-2">
                    <img
                      src="/assets/icon-arrow.svg"
                      alt=""
                      className="w-full h-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
