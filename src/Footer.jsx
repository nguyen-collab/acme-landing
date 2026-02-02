import { useEffect, useRef, useState } from 'react';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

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

  const services = [
    { name: 'Asbestos Testing', link: '#' },
    { name: 'Asbestos Removal', link: '#' },
    { name: 'Demolition', link: '#' },
  ];

  const company = [
    { name: 'About Us', link: '#' },
    { name: 'Projects', link: '#' },
    { name: 'Contact', link: '#' },
  ];

  const social = [
    { name: 'LinkedIn', icon: '/assets/icon-linkedin.svg', link: '#' },
    { name: 'Facebook', icon: '/assets/icon-facebook.svg', link: '#' },
    { name: 'Twitter/X', icon: '/assets/icon-twitter.svg', link: '#' },
    { name: 'YouTube', icon: '/assets/icon-youtube.svg', link: '#' },
  ];

  return (
    <footer ref={sectionRef} className="relative w-full">
      {/* Main Footer Content */}
      <div className="bg-[#0b1320] px-4 sm:px-6 lg:px-[242px] py-16 sm:py-20 lg:py-[125px]">
        <div className="max-w-[1920px] mx-auto">
          <div className="max-w-[1435px] flex flex-col gap-12 sm:gap-16 lg:gap-[73px]">
            {/* Top Section */}
            <div className="flex flex-col lg:flex-row gap-10 sm:gap-12 lg:gap-[272px]">
              {/* Company Info */}
              <div
                className={`flex flex-col gap-6 sm:gap-7 lg:gap-[30px] w-full lg:w-[433px] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                {/* Logo and Company Name */}
                <div className="flex flex-col gap-3 sm:gap-4 lg:gap-[15px]">
                  <div className="h-[30px] sm:h-[32px] lg:h-[34px] w-auto">
                    <img src="/assets/logo-navbar.svg" alt="ACME" className="h-full w-auto" />
                  </div>
                  <p className="text-white text-[14px] sm:text-[15px] lg:text-[16px] font-['NORD-Regular',sans-serif] leading-normal">
                    AMALGAMATED CONSTRUCTION SERVICES CORP.
                  </p>
                </div>

                {/* Description */}
                <p className="text-white text-[15px] sm:text-[15.5px] lg:text-[16px] font-['Instrument_Sans',sans-serif] font-medium leading-[22px] sm:leading-[23px] lg:leading-[24px] opacity-75" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Professional asbestos testing, removal, & demolition services. Licensed, insured, and committed to safety since 1998.
                </p>

                {/* Contact Info */}
                <div className="flex flex-col gap-2 sm:gap-2.5 lg:gap-[12px] text-white text-[15px] sm:text-[15.5px] lg:text-[16px] leading-[22px] sm:leading-[23px] lg:leading-[24px]">
                  <div className="flex gap-2 sm:gap-2.5 lg:gap-[10px] items-center flex-wrap">
                    <span className="font-['Instrument_Sans',sans-serif] font-semibold" style={{ fontVariationSettings: "'wdth' 100" }}>Phone:</span>
                    <span className="font-['Instrument_Sans',sans-serif] font-medium opacity-75" style={{ fontVariationSettings: "'wdth' 100" }}>(555) 123-4567</span>
                  </div>
                  <div className="flex gap-2 sm:gap-2.5 lg:gap-[10px] items-center flex-wrap">
                    <span className="font-['Instrument_Sans',sans-serif] font-semibold" style={{ fontVariationSettings: "'wdth' 100" }}>Email:</span>
                    <span className="font-['Instrument_Sans',sans-serif] font-medium opacity-75" style={{ fontVariationSettings: "'wdth' 100" }}>info@acme-environmental.com</span>
                  </div>
                  <div className="flex gap-2 sm:gap-2.5 lg:gap-[10px] items-start">
                    <span className="font-['Instrument_Sans',sans-serif] font-semibold shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>Address:</span>
                    <span className="font-['Instrument_Sans',sans-serif] font-medium opacity-75" style={{ fontVariationSettings: "'wdth' 100" }}>123 Industrial Way, Boston, MA 02101</span>
                  </div>
                </div>
              </div>

              {/* Links Section */}
              <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 lg:gap-[125px]">
                {/* Contact Us / Services */}
                <div
                  className={`flex flex-col gap-4 sm:gap-4.5 lg:gap-[18px] w-full sm:w-[160px] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: isVisible ? '0.2s' : '0s' }}
                >
                  <h3 className="text-[#f5b301] text-[14px] sm:text-[15px] lg:text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px] leading-normal">
                    CONTACT US
                  </h3>
                  <div className="flex flex-col gap-4 sm:gap-4.5 lg:gap-[18px]">
                    {services.map((service, index) => (
                      <a
                        key={service.name}
                        href={service.link}
                        className="footer-link text-white text-[15px] sm:text-[15.5px] lg:text-[16px] font-['Instrument_Sans',sans-serif] font-medium leading-[22px] sm:leading-[23px] lg:leading-[24px] opacity-75 hover:opacity-100 hover:text-[#f5b301] transition-all duration-300"
                        style={{ fontVariationSettings: "'wdth' 100" }}
                      >
                        {service.name}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Company */}
                <div
                  className={`flex flex-col gap-4 sm:gap-4.5 lg:gap-[18px] w-full sm:w-[160px] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: isVisible ? '0.3s' : '0s' }}
                >
                  <h3 className="text-[#f5b301] text-[14px] sm:text-[15px] lg:text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px] leading-normal">
                    COMPANY
                  </h3>
                  <div className="flex flex-col gap-4 sm:gap-4.5 lg:gap-[18px]">
                    {company.map((item, index) => (
                      <a
                        key={item.name}
                        href={item.link}
                        className="footer-link text-white text-[15px] sm:text-[15.5px] lg:text-[16px] font-['Instrument_Sans',sans-serif] font-medium leading-[22px] sm:leading-[23px] lg:leading-[24px] opacity-75 hover:opacity-100 hover:text-[#f5b301] transition-all duration-300"
                        style={{ fontVariationSettings: "'wdth' 100" }}
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Social Media */}
                <div
                  className={`flex flex-col gap-4 sm:gap-4.5 lg:gap-[18px] w-full sm:w-[160px] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                  style={{ transitionDelay: isVisible ? '0.4s' : '0s' }}
                >
                  <h3 className="text-[#f5b301] text-[14px] sm:text-[15px] lg:text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px] leading-normal">
                    SOCIAL MEDIA
                  </h3>
                  <div className="flex flex-col gap-4 sm:gap-4.5 lg:gap-[18px]">
                    {social.map((item, index) => (
                      <a
                        key={item.name}
                        href={item.link}
                        className="footer-social-link flex items-center gap-2 sm:gap-2.5 lg:gap-[12px] text-white text-[15px] sm:text-[15.5px] lg:text-[16px] font-['Instrument_Sans',sans-serif] font-medium leading-[22px] sm:leading-[23px] lg:leading-[24px] opacity-75 hover:opacity-100 transition-all duration-300 group"
                        style={{ fontVariationSettings: "'wdth' 100" }}
                      >
                        <img src={item.icon} alt="" className="w-[14px] h-[14px] sm:w-[15px] sm:h-[15px] lg:w-[16px] lg:h-[16px] transition-transform duration-300 group-hover:scale-110 group-hover:brightness-125" />
                        <span className="group-hover:text-[#f5b301]">{item.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section */}
            <div
              className={`flex flex-col gap-5 sm:gap-6 lg:gap-[25px] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: isVisible ? '0.5s' : '0s' }}
            >
              {/* Divider */}
              <div className="h-0 w-full relative">
                <img src="/assets/divider-footer.svg" alt="" className="w-full" />
              </div>

              {/* Copyright and License */}
              <div className="flex flex-col md:flex-row gap-4 sm:gap-5 md:gap-8 lg:gap-[390px] items-start md:items-center text-white text-[13px] sm:text-[13.5px] lg:text-[14px] font-['Instrument_Sans',sans-serif] font-medium leading-[18px] sm:leading-[19px] lg:leading-[20px] opacity-75">
                <p style={{ fontVariationSettings: "'wdth' 100" }}>
                  © 2026 ACME Amalgamated Construction Services Corp . All rights reserved.
                </p>
                <p style={{ fontVariationSettings: "'wdth' 100" }}>
                  MA Asbestos Contractor License #AC-12345 | EPA Certified | Fully Insured & Bonded
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Italian Flag Stripes */}
      <div className="relative w-full h-[39px]">
        <div className="absolute inset-0 flex flex-col">
          <div className="bg-[#008641] h-[13px] w-full" />
          <div className="bg-white h-[13px] w-full" />
          <div className="bg-[#d20c00] h-[13px] w-full" />
        </div>
      </div>
    </footer>
  );
}
