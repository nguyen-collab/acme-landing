export default function TeamVideo() {
  return (
    <section className="relative w-full h-[600px] sm:h-[700px] lg:h-[900px] overflow-hidden">
      {/* Background Video with Overlays */}
      <div className="absolute inset-0">
        {/* Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/assets/team-bg-video.mp4" type="video/mp4" />
        </video>

        {/* Radial Gradient Overlay */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(ellipse 4000px 900px at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(0,0,0,0.6)] to-[rgba(0,0,0,0.6)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-[558px] w-full flex flex-col gap-6 sm:gap-8 lg:gap-[30px] items-center text-center animate-fade-in opacity-0 animation-delay-200">
          {/* Text Content */}
          <div className="flex flex-col gap-2 sm:gap-3 lg:gap-[5px] items-center">
            {/* Label */}
            <p className="text-[#f5b301] text-[14px] sm:text-[15px] lg:text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px]">
              OUR TEAM WORKING
            </p>

            {/* Title */}
            <h2 className="text-white text-[36px] sm:text-[52px] lg:text-[64px] font-['Instrument_Serif',serif] leading-tight">
              See Our Team in Action
            </h2>

            {/* Description */}
            <p
              className="text-white text-[16px] sm:text-[17px] lg:text-[18px] font-['Instrument_Sans',sans-serif] font-medium leading-relaxed lg:leading-[26px] opacity-80 max-w-[520px]"
              style={{ fontVariationSettings: "'wdth' 100" }}
            >
              From initial assessment to final clearance, watch how our experienced crew handles complex environmental projects with precision and care.
            </p>
          </div>

          {/* Watch Video Button */}
          <button className="video-play-button bg-[rgba(255,255,255,0.05)] backdrop-blur-sm border border-[rgba(255,255,255,0.5)] flex items-center justify-center gap-2 sm:gap-3 px-8 sm:px-10 lg:px-[40px] py-5 sm:py-6 lg:py-[24px] h-[60px] sm:h-[64px] lg:h-[66px] transition-all duration-500 group relative overflow-hidden">
            {/* Play Icon with Pulse Animation */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 bg-[#f5b301] rounded-full animate-ping opacity-75 group-hover:opacity-0 transition-opacity duration-300" />
              <div className="relative w-[14px] h-[14px] sm:w-[15px] sm:h-[15px] lg:w-[16px] lg:h-[16px] transition-transform duration-300 group-hover:scale-110">
                <img
                  src="/assets/icon-play.svg"
                  alt="Play"
                  className="w-full h-full"
                />
              </div>
            </div>

            {/* Button Text */}
            <span
              className="text-white text-[13px] sm:text-[14px] lg:text-[15px] font-['Instrument_Sans',sans-serif] font-bold tracking-[1.5px] transition-all duration-300 group-hover:tracking-[2px] group-hover:text-[#f5b301]"
              style={{ fontVariationSettings: "'wdth' 100" }}
            >
              WATCH VIDEO
            </span>

            {/* Shimmer Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -translate-x-full group-hover:translate-x-full transition-all duration-1000" />
          </button>
        </div>
      </div>
    </section>
  );
}
