export default function Projects() {
  const projects = [
    {
      id: 1,
      image: '/assets/project-1.png',
      category: 'DEMOLITION',
      location: 'Boston, MA',
      title: 'Commercial Building Demolition',
      description: 'Complete demolition of a 15,000 sq ft commercial structure with full environmental remediation.',
      size: 'large',
    },
    {
      id: 2,
      image: '/assets/project-2.png',
      category: 'ASBESTOS REMOVAL',
      location: 'Cambridge, MA',
      title: 'School Asbestos Abatement',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do.',
      size: 'small',
    },
    {
      id: 3,
      image: '/assets/project-3.png',
      category: 'ASBESTOS TESTING',
      location: 'Newton, MA',
      title: 'Historic Home Inspection',
      description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco.',
      size: 'small',
    },
  ];

  return (
    <section id="projects" className="relative w-full bg-white py-20 sm:py-24 lg:py-[125px] px-4 sm:px-6 lg:px-10">
      <div className="max-w-[1920px] mx-auto flex flex-col items-center">
        {/* Section Header */}
        <div className="flex flex-col items-center mb-10 sm:mb-12 lg:mb-[50px] animate-fade-in opacity-0 animation-delay-200">
          <p className="text-[#f5b301] text-[14px] sm:text-[15px] lg:text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px] text-center mb-2">
            PROJECTS
          </p>
          <h2 className="text-[#0b1320] text-[40px] sm:text-[52px] lg:text-[64px] font-['Instrument_Serif',serif] text-center mb-3 sm:mb-4 leading-tight">
            Featured Projects
          </h2>
          <p className="text-[#0b1320] text-[16px] sm:text-[17px] lg:text-[18px] font-['Instrument_Sans',sans-serif] font-medium text-center opacity-50" style={{ fontVariationSettings: "'wdth' 100" }}>
            A selection of our recent work across Massachusetts
          </p>
        </div>

        {/* Projects Grid */}
        <div className="w-full max-w-[1435px]">
          {/* Desktop Layout - Asymmetric Grid */}
          <div className="hidden lg:flex gap-[20px]">
            {/* Left Column - Large Card */}
            <div
              className="project-card project-card-large group relative w-[707px] h-[810px] overflow-hidden animate-fade-in opacity-0 animation-delay-400"
            >
              {/* Background Image with Parallax */}
              <div className="absolute inset-0 overflow-hidden">
                <div className="absolute inset-0 transform transition-transform duration-700 ease-out group-hover:scale-110">
                  <img
                    src={projects[0].image}
                    alt={projects[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[rgba(0,0,0,0.6)] to-[53.56%] transition-opacity duration-500 group-hover:opacity-90" />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full p-[50px] flex flex-col justify-between">
                {/* Category Badge */}
                <div className="bg-[#f5b301] border border-[#f5b301] px-[20px] py-[12px] inline-flex self-start transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                  <span className="text-[#0b1b33] text-[14px] font-['NORD-Medium',sans-serif] leading-normal">
                    {projects[0].category}
                  </span>
                </div>

                {/* Project Info */}
                <div className="flex flex-col gap-[15px] transform transition-transform duration-500 group-hover:-translate-y-2">
                  <p className="text-[#f5b301] text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px]">
                    {projects[0].location}
                  </p>
                  <h3 className="text-white text-[40px] font-['Instrument_Serif',serif] leading-tight transition-colors duration-300 group-hover:text-[#f5b301]">
                    {projects[0].title}
                  </h3>
                  <p className="text-white text-[18px] font-['Instrument_Sans',sans-serif] font-medium leading-[26px] opacity-80 transition-opacity duration-300 group-hover:opacity-100" style={{ fontVariationSettings: "'wdth' 100" }}>
                    {projects[0].description}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column - Two Small Cards */}
            <div className="flex flex-col gap-[20px] w-[708px]">
              {projects.slice(1).map((project, index) => (
                <div
                  key={project.id}
                  className={`project-card project-card-small group relative w-full h-[395px] overflow-hidden animate-fade-in opacity-0`}
                  style={{ animationDelay: `${0.5 + index * 0.15}s` }}
                >
                  {/* Background Image with Parallax */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute inset-0 transform transition-transform duration-700 ease-out group-hover:scale-110">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[rgba(0,0,0,0.6)] to-[53.56%] transition-opacity duration-500 group-hover:opacity-90" />
                  </div>

                  {/* Content */}
                  <div className="relative z-10 h-full p-[50px] flex flex-col justify-between">
                    {/* Category Badge */}
                    <div className="bg-[#f5b301] border border-[#f5b301] px-[20px] py-[12px] inline-flex self-start transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                      <span className="text-[#0b1b33] text-[14px] font-['NORD-Medium',sans-serif] leading-normal">
                        {project.category}
                      </span>
                    </div>

                    {/* Project Info */}
                    <div className="flex flex-col gap-[15px] transform transition-transform duration-500 group-hover:-translate-y-2">
                      <p className="text-[#f5b301] text-[16px] font-['NORD-Medium',sans-serif] tracking-[1.6px]">
                        {project.location}
                      </p>
                      <h3 className="text-white text-[40px] font-['Instrument_Serif',serif] leading-tight transition-colors duration-300 group-hover:text-[#f5b301]">
                        {project.title}
                      </h3>
                      <p className="text-white text-[18px] font-['Instrument_Sans',sans-serif] font-medium leading-[26px] opacity-80 transition-opacity duration-300 group-hover:opacity-100" style={{ fontVariationSettings: "'wdth' 100" }}>
                        {project.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile/Tablet Layout - Stacked Cards */}
          <div className="lg:hidden flex flex-col gap-5 sm:gap-6">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`project-card group relative w-full h-[400px] sm:h-[450px] overflow-hidden animate-fade-in opacity-0`}
                style={{ animationDelay: `${0.3 + index * 0.15}s` }}
              >
                {/* Background Image */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute inset-0 transform transition-transform duration-700 ease-out group-hover:scale-110">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[rgba(0,0,0,0.6)] to-[53.56%] transition-opacity duration-500 group-hover:opacity-90" />
                </div>

                {/* Content */}
                <div className="relative z-10 h-full p-8 sm:p-10 flex flex-col justify-between">
                  <div className="bg-[#f5b301] border border-[#f5b301] px-[18px] py-[10px] inline-flex self-start">
                    <span className="text-[#0b1b33] text-[13px] font-['NORD-Medium',sans-serif]">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-col gap-3">
                    <p className="text-[#f5b301] text-[14px] sm:text-[15px] font-['NORD-Medium',sans-serif] tracking-[1.6px]">
                      {project.location}
                    </p>
                    <h3 className="text-white text-[28px] sm:text-[32px] font-['Instrument_Serif',serif] leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-white text-[16px] sm:text-[17px] font-['Instrument_Sans',sans-serif] font-medium leading-relaxed opacity-80" style={{ fontVariationSettings: "'wdth' 100" }}>
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All Button */}
        <button className="mt-10 sm:mt-12 lg:mt-[50px] border border-[rgba(11,27,51,0.5)] px-[35px] sm:px-[40px] py-[20px] sm:py-[24px] view-all-button transition-all duration-400 animate-fade-in opacity-0 animation-delay-800">
          <span className="text-[#0b1b33] text-[14px] sm:text-[15px] font-['Instrument_Sans',sans-serif] font-bold tracking-[1.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
            VIEW ALL PROJECTS
          </span>
        </button>
      </div>
    </section>
  );
}
