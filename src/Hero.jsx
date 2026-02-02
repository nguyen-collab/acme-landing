export default function Hero() {
  return (
    <div className="bg-white relative w-full min-h-screen overflow-hidden">
      {/* Background Video Section with Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0">
          {/* Background Video */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/assets/hero-bg-video.mp4" type="video/mp4" />
          </video>
          {/* Gradient Overlays */}
          <div
            className="absolute inset-0 z-10"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.5) 100%)",
            }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 w-full flex flex-col items-center px-4 sm:px-6 lg:px-8">
        {/* Navbar */}
        <nav className="w-full max-w-[1920px] flex flex-col gap-4 lg:gap-[25px] items-center justify-center pt-6 lg:pt-[25px] animate-fade-in-down">
          <div className="w-full flex flex-col lg:flex-row gap-6 lg:gap-[450px] items-center justify-between lg:justify-center px-4">
            {/* Left Navigation - Desktop */}
            <div className="hidden lg:flex lg:w-[242px] gap-[45px] items-center text-white text-[14px] font-['NORD-Medium',sans-serif] leading-normal">
              <a href="#services" className="nav-item shrink-0">SERVICES</a>
              <a href="#projects" className="nav-item shrink-0">PROJECTS</a>
              <a href="#about" className="nav-item shrink-0">ABOUT</a>
              <a href="#contact" className="nav-item shrink-0">CONTACT</a>
            </div>

            {/* Center Logo */}
            <div className="flex flex-col gap-2 lg:gap-[10px] items-center w-full lg:w-[375px]">
              <div className="w-[120px] sm:w-[130px] lg:w-[145.126px] h-auto lg:h-[28px] relative">
                <img
                  alt="ACME Logo"
                  className="w-full h-full"
                  src="/assets/logo-navbar.svg"
                />
              </div>
              <p className="text-white text-[10px] sm:text-[11px] lg:text-[12px] font-['NORD-Regular',sans-serif] leading-normal text-center">
                AMALGAMATED CONSTRUCTION SERVICES CORP.
              </p>
            </div>

            {/* Right CTA - Desktop */}
            <button className="hidden lg:flex w-[242px] bg-[rgba(245,179,1,0.1)] border border-[rgba(245,179,1,0.5)] border-solid items-center justify-center px-[30px] py-[18px] nav-cta-button transition-all duration-300">
              <span className="text-white text-[13.5px] font-['Instrument_Sans',sans-serif] font-bold leading-normal tracking-[0.675px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                BOOK A FREE ASSESSMENT
              </span>
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex lg:hidden gap-4 sm:gap-6 items-center text-white text-[12px] sm:text-[13px] font-['NORD-Medium',sans-serif] leading-normal">
            <a href="#services" className="nav-item">SERVICES</a>
            <a href="#projects" className="nav-item">PROJECTS</a>
            <a href="#about" className="nav-item">ABOUT</a>
            <a href="#contact" className="nav-item">CONTACT</a>
          </div>

          {/* Divider Line */}
          <div className="w-full max-w-[1758px] h-0 relative">
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.3)] to-transparent" />
          </div>
        </nav>

        {/* Hero Content */}
        <div className="w-full max-w-[1200px] flex flex-col gap-6 sm:gap-8 lg:gap-[30px] items-center pt-12 sm:pt-20 lg:pt-32 pb-16 lg:pb-24">
          {/* Hero Text Section */}
          <div className="w-full flex flex-col gap-4 sm:gap-5 lg:gap-[18px] items-center px-4">
            {/* Badge */}
            <div className="bg-[rgba(245,179,1,0.1)] border border-[#f5b301] border-solid flex items-center justify-center p-3 sm:p-4 lg:p-[15px] animate-fade-in opacity-0 animation-delay-200">
              <p className="text-[#f5b301] text-[12px] sm:text-[14px] lg:text-[16px] font-['NORD-Medium',sans-serif] leading-normal text-center">
                Massachusetts' Trusted Environmental Contractor
              </p>
            </div>

            {/* Main Heading */}
            <div className="w-full flex flex-col gap-1 sm:gap-2 lg:gap-[5px] items-center text-center animate-fade-in opacity-0 animation-delay-400">
              <h1 className="w-full text-white font-['Instrument_Serif',serif] text-[32px] sm:text-[48px] md:text-[64px] lg:text-[80px] xl:text-[96px] leading-[1.1] sm:leading-[1.05] lg:leading-[96px]">
                Licensed Asbestos Removal
              </h1>
              <div className="w-full flex flex-wrap gap-2 sm:gap-3 lg:gap-[5px] items-center justify-center text-[32px] sm:text-[48px] md:text-[64px] lg:text-[80px] xl:text-[96px] leading-[1.1] sm:leading-[1.05] lg:leading-[96px]">
                <span className="text-white font-['Instrument_Serif',serif]">
                  & Demolition -
                </span>
                <span className="text-[#f5b301] font-['Instrument_Serif',serif] italic">
                  Done Right
                </span>
              </div>
            </div>

            {/* Subtitle */}
            <p className="text-white text-[14px] sm:text-[16px] lg:text-[20px] font-['Instrument_Sans',sans-serif] font-medium leading-normal text-center animate-fade-in opacity-0 animation-delay-600" style={{ fontVariationSettings: "'wdth' 100" }}>
              Years in business, project count, service area
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 lg:gap-[22px] items-center w-full sm:w-auto px-4 animate-fade-in opacity-0 animation-delay-800">
            <button className="w-full sm:w-auto bg-[#f5b301] flex items-center justify-center px-8 sm:px-10 lg:px-[40px] py-4 sm:py-5 lg:py-[24px] cta-button-primary transition-all duration-300">
              <span className="text-[#0b1320] text-[13px] sm:text-[14px] lg:text-[15px] font-['Instrument_Sans',sans-serif] font-bold leading-normal tracking-[1.5px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                BOOK A FREE ASSESSMENT
              </span>
            </button>
            <button className="w-full sm:w-auto bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.5)] border-solid flex items-center justify-center px-8 sm:px-10 lg:px-[40px] py-4 sm:py-5 lg:py-[24px] backdrop-blur-sm cta-button-secondary transition-all duration-300">
              <span className="text-white text-[13px] sm:text-[14px] lg:text-[15px] font-['Instrument_Sans',sans-serif] font-bold leading-normal tracking-[1.5px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                VIEW OUR WORK
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
