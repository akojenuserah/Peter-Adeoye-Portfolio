// Real content extracted from the existing static site (public/index.html).
// Image `url` values point at the current local /assets paths from that file.
// `publicId` is left as an empty string as a placeholder — these images have
// not been uploaded through the admin media endpoint yet, so there is no
// Cloudinary public id for them. Once an admin re-uploads each image through
// POST /api/media/upload, the resulting { url, publicId } should replace
// these placeholder entries.

module.exports = [
  {
    title:
      '236.64kWp+400kWh+250kWac PV-Hybrid Capacity at RATCON Construction Limited (Eko Pearl), Uyo, Akwa Ibom State, Nigeria.',
    company: 'Jubaili Bros',
    dateRange: 'Sep 2025 – Present',
    tag: 'Hybrid power',
    preview:
      'The project involved the installation of a 236.64 kWp Solar PV system, 400 kWh Battery Energy Storage System (BESS), and 250 kW AC PV-Hybrid System at RATCON Construction Limited (Eko Pearl) in Uyo, Akwa Ibom State, Nigeria.',
    tools: 'SketchUp, Homer Pro and Autocad',
    technologies:
      'Solar PV modules, hybrid inverters, lithium-ion battery storage systems, energy monitoring and management systems, electrical protection and distribution equipment, and PV system design and simulation tools.',
    fullDescription: [
      'The project was designed to provide a reliable, cost-effective, and sustainable alternative power solution for the facility’s daily operations.',
      'The hybrid system integrates solar photovoltaic generation, battery energy storage, and the existing utility/grid infrastructure to improve power reliability, reduce dependence on conventional power sources, and optimize energy consumption.',
      'System design and performance: The project uses PV system design and simulation tools for system sizing, energy analysis, and performance assessment to ensure reliable operation and optimized energy consumption.',
    ],
    images: [
      { url: '/assets/projects/ratcon/project-1-a.png', publicId: '', alt: 'RATCON solar PV rooftop installation' },
      { url: '/assets/projects/ratcon/project-1-b.png', publicId: '', alt: 'RATCON battery and inverter room installation' },
    ],
    order: 0,
  },
  {
    title: '272.8kWp+240kWac PV Diesel System for Medicus Industries Limited, Kano, Nigeria.',
    company: 'Jubaili Bros',
    dateRange: 'Apr 2026 – Aug 2026',
    tag: 'Grid-tie',
    preview:
      'Contributed to the design and development of a 272.8 kWp Solar PV and 240 kWac PV-Diesel hybrid power system for Medicus Industries in Kano, Nigeria.',
    tools: 'SketchUp, Homer Pro and Autocad',
    technologies:
      'Solar PV modules, hybrid inverters, lithium-ion battery storage systems, energy monitoring and management systems, electrical protection and distribution equipment, and PV system design and simulation tools.',
    fullDescription: [
      'The project focused on developing an efficient and reliable renewable energy solution to reduce dependence on diesel generation while improving the facility’s overall energy performance.',
      'Key responsibilities included solar PV system design, site and layout optimization, energy yield assessment, shading analysis, and preparation of electrical system schematics. Industry-standard tools such as SketchUp, PVWatts, and AutoCAD were utilized for 3D site modelling, solar resource and energy-generation analysis, PV layout optimization, and detailed system drawings.',
      'Collaborated with engineering, procurement, and commercial teams to develop accurate project cost estimates, equipment specifications, and procurement strategies, supporting the preparation of a competitive commercial offer.',
    ],
    images: [
      { url: '/assets/projects/medicus/medicus-1.png', publicId: '', alt: 'Medicus Industries solar rooftop installation in Kano' },
      { url: '/assets/projects/medicus/medicus-2.png', publicId: '', alt: 'Medicus Industries solar installation aerial view in Kano' },
    ],
    order: 1,
  },
  {
    title: '558 kWp + 500 kWac PV-Diesel Hybrid Solution for Ubereness Nigeria Limited, Ibadan',
    company: 'Jubaili Bros',
    dateRange: 'Dec 2025 – May 2026',
    tag: 'Grid-tie',
    preview:
      'Designed a 558 kWp Solar PV-Diesel Hybrid System aimed at reducing diesel fuel consumption and dependence on grid electricity by integrating solar energy generation into the facility’s existing power infrastructure.',
    tools:
      'PVSITS for energy generation calculation, PVWatts for solar energy yield estimation and system performance analysis, AutoCAD for electrical and system schematics, and SketchUp for site modelling, PV layout design, and visualization.',
    technologies: '',
    fullDescription: [
      'The system was designed to support daily facility operations while improving energy efficiency, reducing operational costs, and promoting the adoption of renewable energy.',
      'The proposed system is expected to generate approximately 744,924 kWh of electricity annually, providing significant potential savings in energy costs and diesel consumption while improving the facility’s overall energy sustainability.',
      'These tools supported the optimization of the system design, energy generation assessment, and development of technical project documentation.',
    ],
    images: [
      { url: '/assets/projects/ubereness/ubereness-1.png', publicId: '', alt: 'Ubereness Nigeria solar PV layout design' },
      { url: '/assets/projects/ubereness/ubereness-2.png', publicId: '', alt: 'Ubereness Nigeria solar energy generation and shading results' },
    ],
    order: 2,
  },
  {
    title: '563.1 kWp PV On-Grid Solar Power Project in Ibadan, Oyo State',
    company: 'Jubaili Bros',
    dateRange: 'January 2026',
    tag: 'Grid-tie',
    preview:
      'Contributed to the delivery of a 563.1 kWp Solar PV On-Grid Power Project in Ibadan, Oyo State, designed to increase renewable energy generation, optimize power utilization, and reduce the facility’s dependence on grid electricity and conventional fuel sources.',
    tools:
      'AutoCAD for electrical system schematics and technical drawings, SketchUp for PV system layout and site visualization, PVWatts for solar energy yield estimation and performance analysis, and remote monitoring platforms for real-time system performance tracking.',
    technologies: '',
    fullDescription: [
      'The project involved the supply, installation, testing, and commissioning of a complete solar power solution comprising 500 kW PV on-grid inverters, 563.1 kWp solar PV capacity, Fuel Save Controller panels, AC power combiner boxes, equipment installation and positioning, and a remote online monitoring system.',
      'The system was designed to intelligently coordinate solar PV generation, grid supply, and generator operation, while the Fuel Save Controller provided generation monitoring and reverse-power protection to safeguard the generator system and maximize solar energy utilization.',
      'The project contributes to improved energy efficiency, reduced fuel consumption and operating costs, increased renewable energy utilization, and lower carbon emissions.',
    ],
    images: [
      { url: '/assets/projects/ibadan/ibadan-1.png', publicId: '', alt: 'Ibadan on-grid solar installation aerial view' },
      { url: '/assets/projects/ibadan/ibadan-2.png', publicId: '', alt: 'Ibadan solar implementation and site layout' },
    ],
    order: 3,
  },
  {
    title: '1.3 MWp Solar PV System – Ongoing Installation',
    company: 'Jubaili Bros',
    dateRange: 'April 2026',
    tag: 'Grid-tie',
    preview:
      'Contributed to the ongoing installation of a 1.3 MWp Solar PV system by Jubaili Bros, designed to provide a reliable and sustainable renewable energy solution while improving energy efficiency and reducing dependence on conventional power sources.',
    tools:
      'AutoCAD for electrical drawings and system schematics, SketchUp for site modelling and PV array layout, and PVWatts for solar energy yield estimation and performance analysis.',
    technologies: '',
    fullDescription: [
      'The project utilizes JA Solar PV modules, GoodWe inverters, and DEIF controllers to deliver efficient solar power generation and intelligent energy management.',
      'These tools supported the design validation, system optimization, and technical planning of the solar PV installation.',
    ],
    images: [
      { url: '/assets/projects/ongoing-13mw/ongoing-13mw-1.png', publicId: '', alt: 'Ongoing 1.3 MWp solar PV installation in progress' },
      { url: '/assets/projects/ongoing-13mw/ongoing-13mw-2.png', publicId: '', alt: '1.3 MWp solar PV site development and array layout' },
    ],
    order: 4,
  },
  {
    title: '662 kWp Solar PV + 1.2 MWh Battery Energy Storage System (BESS) – Malik Farmland, Ibadan, Oyo State',
    company: 'Jubaili Bros',
    dateRange: 'January 2026',
    tag: 'PV-BESS',
    preview:
      'Led the engineering team in the design, modelling, and ongoing implementation of a 662 kWp Solar PV system integrated with a 1.2 MWh Battery Energy Storage System (BESS) and 500 kW AC power capacity for Malik Farmland in Ibadan, Oyo State.',
    tools:
      'AutoCAD for electrical drawings and system schematics, SketchUp for site modelling and PV layout design, and PVWatts for solar resource assessment and energy yield estimation. Additional BESS sizing and energy modelling tools were used to assess battery capacity, system performance, and overall energy optimization.',
    technologies: '',
    fullDescription: [
      'The project, which commenced in January 2026 and is currently ongoing, is focused on developing a reliable and efficient hybrid energy solution to support the facility’s power requirements while improving renewable energy utilization and reducing dependence on conventional power sources.',
      'Key responsibilities include system sizing, PV array design, battery storage configuration, energy modelling, electrical system design, equipment selection, and coordination of implementation activities.',
    ],
    images: [
      { url: '/assets/projects/malik-farmland/malik-farmland-1.png', publicId: '', alt: 'Malik Farmland solar plus BESS design and site installation' },
      { url: '/assets/projects/malik-farmland/malik-farmland-2.png', publicId: '', alt: 'Malik Farmland battery storage and PV array model' },
    ],
    order: 5,
  },
  {
    title: '74kW Solar Hybrid System Solution for GONZAGA JESUIT COLLEGE, Okija, Anambra State, Nigeria',
    company: 'Auxano Solar Nig. Ltd',
    dateRange: 'Feb 2024 – Apr 2024',
    tag: 'Hybrid',
    preview:
      'Led the design, costing, and project initiation of a 74 kW Solar Hybrid System incorporating an estimated 82 kWp Solar PV array and 225 kWh lithium-based Battery Energy Storage System (BESS).',
    tools:
      'AutoCAD for system drawings and electrical schematics, SketchUp for PV layout and site modelling, and PVWatts for solar resource assessment and energy yield estimation.',
    technologies: '',
    fullDescription: [
      'The project was designed to provide a reliable and efficient renewable energy solution while reducing dependence on diesel-powered generators.',
      'As the technical lead, I was responsible for system sizing and design, PV and battery configuration, energy assessment, equipment selection, technical costing, and project planning. I also prepared key project and commercial documentation, including the Bill of Quantities (BoQ), Proforma Invoice (PI), Purchase Requests (PR), Service Level Agreements (SLA), and Statements of Work (SOW).',
      'The system is strategically designed to reduce generator runtime, diesel consumption, maintenance costs, and carbon emissions, while improving overall energy efficiency and sustainability.',
    ],
    images: [
      { url: '/assets/projects/gonzaga/gonzaga-1.png', publicId: '', alt: 'Gonzaga Jesuit College solar PV project layout' },
      { url: '/assets/projects/gonzaga/gonzaga-2.png', publicId: '', alt: 'Gonzaga Jesuit College solar PV assessment map' },
    ],
    order: 6,
  },
  {
    title:
      'Solar Streetlight Project of 3000+ kilometers of Area Coverage for ASSA North-ANOH Security Enhancement, Imo State, Nigeria',
    company: 'Auxano Solar Nig. Ltd',
    dateRange: 'May 2023 – Jun 2023',
    tag: 'Hybrid',
    preview:
      'Led the design, planning, and implementation supervision of a large-scale solar streetlight installation project covering over 3,000 km of area under the Assa North-Ohaji South (ANOH) Security Enhancement Project in Imo State, Nigeria.',
    tools: 'AutoCAD for technical drawings and streetlight layout design.',
    technologies: '',
    fullDescription: [
      'As the project lead, I was responsible for solar streetlight system design, site assessment, technical planning, equipment selection, layout development, and coordination of installation activities to ensure effective lighting coverage across the facility and surrounding onshore areas.',
      'The project was designed to strengthen security infrastructure and improve visibility and safety around the greenfield gas condensate development area. I coordinated with Shell and Oilserv personnel to ensure compliance with project requirements, technical specifications, safety standards, and installation schedules.',
    ],
    images: [
      { url: '/assets/projects/assa-north/assa-north-1.png', publicId: '', alt: 'ASSA North streetlight installation packaging and site preparation' },
      { url: '/assets/projects/assa-north/assa-north-2.png', publicId: '', alt: 'ASSA North streetlight pole installation in Imo State' },
    ],
    order: 7,
  },
];
