import { useEffect, useRef, useState } from 'react';

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    description: '',
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const sectionRef = useRef(null);
  const dropdownRef = useRef(null);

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

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const projectTypes = [
    'Asbestos Testing',
    'Asbestos Removal',
    'Demolition',
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleProjectTypeSelect = (type) => {
    setFormData(prev => ({
      ...prev,
      projectType: type,
    }));
    setIsDropdownOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#f7fafc] py-16 sm:py-20 lg:py-[125px] px-4 sm:px-6 lg:px-[242px] overflow-hidden"
    >
      <div className="max-w-[1920px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-[76px] items-start">
          {/* Left Column - Info */}
          <div
            className={`flex flex-col gap-8 sm:gap-10 lg:gap-[60px] w-full lg:w-[651px] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}
          >
            {/* Header Text */}
            <div className="flex flex-col gap-4 sm:gap-5 lg:gap-[20px]">
              <p className="text-[#f5b301] text-[14px] sm:text-[15px] lg:text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px]">
                CONTACT US
              </p>
              <h2 className="text-[#0b1320] text-[36px] sm:text-[52px] lg:text-[64px] font-['Instrument_Serif',serif] leading-tight">
                Ready to Discuss Your Project?
              </h2>
              <p className="text-[#0b1320] text-[17px] sm:text-[19px] lg:text-[20px] font-['Instrument_Sans',sans-serif] font-medium leading-relaxed lg:leading-[32px] opacity-50" style={{ fontVariationSettings: "'wdth' 100" }}>
                Free consultations. No pressure. Get expert advice on your environmental or demolition project today.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-[22px] items-stretch sm:items-center">
              {/* Phone Button */}
              <button className="contact-phone-button bg-[#0b1320] flex items-center justify-center gap-[10px] px-[35px] sm:px-[40px] py-[20px] sm:py-[24px] h-[60px] sm:h-[66px] transition-all duration-400 group">
                <img src="/assets/icon-phone.svg" alt="" className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                <span className="text-white text-[14px] sm:text-[15px] font-['Instrument_Sans',sans-serif] font-bold tracking-[1.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                  (555) 123-4567
                </span>
              </button>

              {/* Schedule Button */}
              <button className="contact-schedule-button bg-[rgba(11,19,32,0.05)] border border-[rgba(11,19,32,0.5)] flex items-center justify-center gap-[10px] px-[35px] sm:px-[40px] py-[20px] sm:py-[24px] h-[60px] sm:h-[66px] transition-all duration-400 group">
                <img src="/assets/icon-calendar.svg" alt="" className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] transition-transform duration-300 group-hover:scale-110" />
                <span className="text-[#0b1320] text-[14px] sm:text-[15px] font-['Instrument_Sans',sans-serif] font-bold tracking-[1.5px] uppercase" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Schedule a Call
                </span>
              </button>
            </div>
          </div>

          {/* Right Column - Form */}
          <div
            className={`bg-white shadow-[0px_40px_80px_0px_rgba(0,0,0,0.08)] w-full lg:w-[708px] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}
            style={{ transitionDelay: isVisible ? '0.2s' : '0s' }}
          >
            {/* Gold Top Bar */}
            <div className="bg-[#f5b301] h-[8px] sm:h-[10px] w-full" />

            {/* Form Content */}
            <div className="px-6 sm:px-10 lg:px-[49.5px] pt-8 sm:pt-10 lg:pt-[40px] pb-10 sm:pb-12 lg:pb-[60px]">
              <form onSubmit={handleSubmit} className="flex flex-col gap-5 lg:gap-[19px]">
                {/* Form Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
                  <h3 className="text-[#0b1320] text-[32px] sm:text-[36px] lg:text-[40px] font-['Instrument_Serif',serif] leading-normal">
                    Reach out to us
                  </h3>
                  <div className="flex items-center gap-[7px] opacity-50 hover:opacity-100 transition-opacity duration-300 cursor-pointer">
                    <img src="/assets/icon-mail.svg" alt="" className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px]" />
                    <p className="text-[#0b1320] text-[15px] sm:text-[16px] font-['Instrument_Sans',sans-serif] font-medium leading-[32px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                      Send a mail
                    </p>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="flex flex-col gap-4 sm:gap-5 lg:gap-[20px]">
                  {/* Row 1: Name & Email */}
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 lg:gap-[20px]">
                    {/* Name Input */}
                    <div className="form-input-wrapper flex-1 bg-[#f7fafc] border border-[#e2e8f0] border-solid px-[18px] sm:px-[21px] py-[16px] sm:py-[18px] transition-all duration-300">
                      <div className="flex items-center gap-[15px] sm:gap-[17px]">
                        <img src="/assets/icon-user.svg" alt="" className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px]" />
                        <div className="h-[18px] sm:h-[20px] w-0 relative">
                          <img src="/assets/icon-divider-vertical.svg" alt="" className="absolute inset-[0_-0.5px] w-0 h-full" />
                        </div>
                        <input
                          type="text"
                          name="name"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="flex-1 bg-transparent text-[#0b1320] text-[16px] sm:text-[18px] font-['Instrument_Sans',sans-serif] font-medium leading-[32px] placeholder:opacity-25 focus:outline-none"
                          style={{ fontVariationSettings: "'wdth' 100" }}
                        />
                      </div>
                    </div>

                    {/* Email Input */}
                    <div className="form-input-wrapper flex-1 bg-[#f7fafc] border border-[#e2e8f0] border-solid px-[18px] sm:px-[21px] py-[16px] sm:py-[18px] transition-all duration-300">
                      <div className="flex items-center gap-[15px] sm:gap-[17px]">
                        <img src="/assets/icon-mail.svg" alt="" className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px]" />
                        <div className="h-[18px] sm:h-[20px] w-0 relative">
                          <img src="/assets/icon-divider-vertical.svg" alt="" className="absolute inset-[0_-0.5px] w-0 h-full" />
                        </div>
                        <input
                          type="email"
                          name="email"
                          placeholder="Your Email Address"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="flex-1 bg-transparent text-[#0b1320] text-[16px] sm:text-[18px] font-['Instrument_Sans',sans-serif] font-medium leading-[32px] placeholder:opacity-25 focus:outline-none"
                          style={{ fontVariationSettings: "'wdth' 100" }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Phone & Project Type */}
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 lg:gap-[20px]">
                    {/* Phone Input */}
                    <div className="form-input-wrapper flex-1 bg-[#f7fafc] border border-[#e2e8f0] border-solid px-[18px] sm:px-[21px] py-[16px] sm:py-[18px] transition-all duration-300">
                      <div className="flex items-center gap-[15px] sm:gap-[17px]">
                        <img src="/assets/icon-phone.svg" alt="" className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px]" />
                        <div className="h-[18px] sm:h-[20px] w-0 relative">
                          <img src="/assets/icon-divider-vertical.svg" alt="" className="absolute inset-[0_-0.5px] w-0 h-full" />
                        </div>
                        <span className="text-[#0b1320] text-[16px] sm:text-[18px] font-['Instrument_Sans',sans-serif] font-medium leading-[32px] opacity-25" style={{ fontVariationSettings: "'wdth' 100" }}>
                          +1&nbsp;
                        </span>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="000 000 0000"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="flex-1 bg-transparent text-[#0b1320] text-[16px] sm:text-[18px] font-['Instrument_Sans',sans-serif] font-medium leading-[32px] placeholder:opacity-25 focus:outline-none"
                          style={{ fontVariationSettings: "'wdth' 100" }}
                        />
                      </div>
                    </div>

                    {/* Project Type Dropdown */}
                    <div ref={dropdownRef} className="form-input-wrapper flex-1 bg-[#f7fafc] border border-[#e2e8f0] border-solid px-[18px] sm:px-[21px] py-[16px] sm:py-[18px] relative transition-all duration-300 cursor-pointer"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    >
                      <div className="flex items-center gap-[15px] sm:gap-[17px]">
                        <img src="/assets/icon-demolition.svg" alt="" className="w-[22px] h-[22px] sm:w-[24px] sm:h-[24px]" />
                        <div className="h-[18px] sm:h-[20px] w-0 relative">
                          <img src="/assets/icon-divider-vertical.svg" alt="" className="absolute inset-[0_-0.5px] w-0 h-full" />
                        </div>
                        <span className={`flex-1 text-[16px] sm:text-[18px] font-['Instrument_Sans',sans-serif] font-medium leading-[32px] ${formData.projectType ? 'text-[#0b1320] opacity-90' : 'text-[#0b1320] opacity-75'}`} style={{ fontVariationSettings: "'wdth' 100" }}>
                          {formData.projectType || 'Project Type'}
                        </span>
                        <div className="flex items-center justify-center w-[18px] sm:w-[20px] h-[18px] sm:h-[20px]">
                          <div className={`rotate-90 transition-transform duration-300 ${isDropdownOpen ? 'rotate-[270deg]' : 'rotate-90'}`}>
                            <img src="/assets/icon-chevron-down.svg" alt="" className="w-[18px] sm:w-[20px] h-[18px] sm:h-[20px]" />
                          </div>
                        </div>
                      </div>

                      {/* Dropdown Menu */}
                      {isDropdownOpen && (
                        <div className="absolute left-0 right-0 top-full mt-1 bg-white border border-[#e2e8f0] shadow-lg z-10 animate-fade-in">
                          {projectTypes.map((type, index) => (
                            <div
                              key={type}
                              className="px-[18px] sm:px-[21px] py-[14px] sm:py-[16px] text-[#0b1320] text-[16px] sm:text-[18px] font-['Instrument_Sans',sans-serif] font-medium hover:bg-[#f5b301] hover:text-white transition-all duration-200 cursor-pointer"
                              style={{
                                fontVariationSettings: "'wdth' 100",
                                animationDelay: `${index * 0.05}s`
                              }}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleProjectTypeSelect(type);
                              }}
                            >
                              {type}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Description Textarea */}
                  <div className="form-input-wrapper bg-[#f7fafc] border border-[#e2e8f0] border-solid px-[18px] sm:px-[21px] py-[16px] sm:py-[18px] h-[150px] sm:h-[160px] lg:h-[170px] transition-all duration-300">
                    <textarea
                      name="description"
                      placeholder="Brief description of your project"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      className="w-full h-full bg-transparent text-[#0b1320] text-[16px] sm:text-[18px] font-['Instrument_Sans',sans-serif] font-medium leading-[32px] placeholder:opacity-25 focus:outline-none resize-none"
                      style={{ fontVariationSettings: "'wdth' 100" }}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="contact-submit-button bg-[#f5b301] flex items-center justify-center gap-[10px] px-[35px] sm:px-[40px] py-[20px] sm:py-[24px] h-[60px] sm:h-[66px] w-full transition-all duration-400 group relative overflow-hidden"
                  >
                    <span className="text-white text-[14px] sm:text-[15px] font-['Instrument_Sans',sans-serif] font-bold tracking-[1.5px] leading-normal relative z-10" style={{ fontVariationSettings: "'wdth' 100" }}>
                      SUBMIT REQUEST
                    </span>
                    <img src="/assets/icon-arrow-right.svg" alt="" className="w-[12px] h-[12px] sm:w-[14px] sm:h-[14px] relative z-10 transition-transform duration-300 group-hover:translate-x-1" />

                    {/* Shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 transform -translate-x-full group-hover:translate-x-full transition-all duration-700" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
