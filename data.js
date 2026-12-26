/* =====================================================================
   MINE PLAN DESIGN LABORATORY
   Centralized English Data File (Design v2)
   Edit links, passwords, module narratives, or assistant contacts here.
   ===================================================================== */

const LAB_CONFIG = {
  labShort: "MINE PLAN DESIGN LAB",
  labName: "Mine Plan Design Laboratory",
  course: "Mine Planning Practicum",
  docs: {
    reportFormat: "https://drive.google.com/drive/folders/1F_GwGfQdwwK6QBRptel_AIBLvNMVPJJE",
    labManual: "https://drive.google.com/drive/folders/1-zMuTLhX_UpdDlID4rgXIJeVytRyeJQW",
    regulations: "https://drive.google.com/drive/folders/1DL260wVIFwa9GalUEEsTtk2OMoZJF3aE",
    schedule: "https://labsimkom-upnyk.github.io/Pemilihan-Jadwal/"
  }
};

const MODULES_LIST = [
  {
    id: "01",
    roman: "I",
    password: "1",
    cardLabel: "Module 01",
    cardKicker: "Micromine · Mandatory",
    kicker: "MODULE 01 · 29 MAR – 3 APR · MANDATORY SOFTWARE",
    displayTitle: "Micromine\nPit Design",
    title: "Micromine: Pit Optimization and Mine Design",
    titleLines: [
      "Micromine: Pit Optimization and Mine Design"
    ],
    image: "assets/modules/module-01.jpg",
    imagePosition: "68% center",
    software: "Micromine",
    objectives: [
      "Perform pit optimization in Micromine using geological block model, economic, and slope parameters.",
      "Translate the selected optimal pit shell into a practical open-pit mine design with benches, berms, and haul ramps.",
      "Validate pit volume, recoverable ore tonnage, waste volume, and stripping ratio outputs."
    ],
    resources: [
      {
        code: "P-01",
        title: "Presentation Slides",
        description: "Instructional slides covering Micromine pit optimization and open-pit mine design workflow (Google Drive).",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-01",
        title: "Lab Dataset",
        description: "Surface dataset, topography, and block model files required for Module 01 in Micromine.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-01",
        title: "Practicum Schedule",
        description: "Session timetable (29 Mar – 3 Apr), shift assignments, and submission deadlines for Module 01.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Load the Module 01 surface topography and resource block model dataset into Micromine.",
      "Configure economic assumptions, revenue factors, and overall slope angles to generate nested pit shells.",
      "Design detailed benches, catch berms, and haulage ramps conforming to the selected optimal pit shell.",
      "Export final pit solids, tonnage-grade tables, and maps following the official Lab Report Format."
    ]
  },
  {
    id: "02",
    roman: "II",
    password: "2",
    cardLabel: "Module 02",
    cardKicker: "Micromine · Mandatory",
    kicker: "MODULE 02 · 5 APR – 10 APR · MANDATORY SOFTWARE",
    displayTitle: "Micromine\nUnderground",
    title: "Micromine: Stope Optimization and Underground Design",
    titleLines: [
      "Micromine: Stope Optimization and Underground Design"
    ],
    image: "assets/modules/module-02.jpg",
    imagePosition: "66% center",
    software: "Micromine",
    objectives: [
      "Configure cut-off grade, minimum mining width, and dilution parameters to run stope optimization in Micromine.",
      "Generate economic stope shapes and design compliant underground access declines, drives, and crosscuts.",
      "Evaluate final mineable underground tonnage, average grade, and practical development geometry."
    ],
    resources: [
      {
        code: "P-02",
        title: "Presentation Slides",
        description: "Instructional slides covering stope optimization and underground mine design in Micromine.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-02",
        title: "Lab Dataset",
        description: "Underground orebody dataset and block model files required for Module 02 in Micromine.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-02",
        title: "Practicum Schedule",
        description: "Session timetable (5 Apr – 10 Apr), shift assignments, and submission deadlines for Module 02.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Open the Module 02 underground block model and wireframe dataset in Micromine.",
      "Run stope optimization with the assigned cut-off grade, stope dimensions, and dilution constraints.",
      "Design underground decline access, level drives, and crosscuts connecting the optimized stopes.",
      "Validate stope reserves, export 3D figures, and compile your report following the official Lab Report Format."
    ]
  },
  {
    id: "03",
    roman: "III",
    password: "3",
    cardLabel: "Module 03",
    cardKicker: "Minescape · Mandatory",
    kicker: "MODULE 03 · 26 APR – 1 MAY · MANDATORY SOFTWARE",
    displayTitle: "Minescape\nResources",
    title: "Minescape: Resource Estimation",
    titleLines: [
      "Minescape: Resource Estimation"
    ],
    image: "assets/modules/module-03.jpg",
    imagePosition: "center center",
    software: "Minescape",
    objectives: [
      "Import drillhole data, validate stratigraphic correlations, and build coal seam geological models in Minescape.",
      "Generate gridded surface topography, seam structure contours, and thickness/quality grids.",
      "Compute coal resource estimation tables classified by radius of influence and geotechnical/density assumptions."
    ],
    resources: [
      {
        code: "P-03",
        title: "Presentation Slides",
        description: "Instructional slides covering stratigraphic modeling and coal resource estimation in Minescape.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-03",
        title: "Lab Dataset",
        description: "Drillhole collars, lithology logs, topography, and project datasets for Module 03 in Minescape.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-03",
        title: "Practicum Schedule",
        description: "Session timetable (26 Apr – 1 May), shift assignments, and submission deadlines for Module 03.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Set up the Minescape project and import the Module 03 drillhole and topographic survey files.",
      "Validate drillhole intervals, define the stratigraphic schema, and build the seam geological model.",
      "Generate isopach/structure maps and execute coal resource volume and tonnage estimation.",
      "Export estimation summaries, cross-sections, and maps following the official Lab Report Format."
    ]
  },
  {
    id: "04",
    roman: "IV",
    password: "4",
    cardLabel: "Module 04",
    cardKicker: "Minescape · Mandatory",
    kicker: "MODULE 04 · 3 MAY – 8 MAY · MANDATORY SOFTWARE",
    displayTitle: "Minescape\nPit Design",
    title: "Minescape: Pit Optimization and Mine Design",
    titleLines: [
      "Minescape: Pit Optimization and Mine Design"
    ],
    image: "assets/modules/module-04.jpg",
    imagePosition: "center center",
    software: "Minescape",
    objectives: [
      "Run pit shell optimization based on stripping ratio limits and economic boundaries in Minescape.",
      "Engineer open-pit benches, catch berms, highwall/lowwall slopes, and haul roads.",
      "Calculate final recoverable coal reserves, overburden volume, and stripping ratio compliance."
    ],
    resources: [
      {
        code: "P-04",
        title: "Presentation Slides",
        description: "Instructional slides covering pit optimization and open-pit design workflow in Minescape.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-04",
        title: "Lab Dataset",
        description: "Minescape stratigraphic model and pit design starter dataset required for Module 04.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-04",
        title: "Practicum Schedule",
        description: "Session timetable (3 May – 8 May), shift assignments, and submission deadlines for Module 04.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Open the Module 04 Minescape project and verify the stratigraphic seam model and topography.",
      "Determine the economic pit boundary and stripping ratio target for pit optimization.",
      "Construct open-pit benches, batter angles, berms, and access haul ramps inside Minescape.",
      "Compute final mineable reserves and compile figures following the official Lab Report Format."
    ]
  },
  {
    id: "05",
    roman: "V",
    password: "5",
    cardLabel: "Module 05",
    cardKicker: "Spry · Mandatory",
    kicker: "MODULE 05 · 10 MAY – 15 MAY · MANDATORY SOFTWARE",
    displayTitle: "Spry Mine\nScheduling",
    title: "Spry: Mine Scheduling",
    titleLines: [
      "Spry: Mine Scheduling"
    ],
    image: "assets/modules/module-05.jpg",
    imagePosition: "center center",
    software: "Spry",
    objectives: [
      "Import mine design reserves and configure material fields and precedence dependencies in Spry.",
      "Build a realistic production schedule meeting target ore/coal output and stripping ratio constraints.",
      "Generate scheduling charts, summary tables, and period-by-period progression outputs."
    ],
    resources: [
      {
        code: "P-05",
        title: "Presentation Slides",
        description: "Slides covering mine scheduling workflow, dependencies, and reporting in Spry.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-05",
        title: "Lab Dataset",
        description: "Spry scheduling dataset, reserves table, and production target specifications for Module 05.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-05",
        title: "Practicum Schedule",
        description: "Session timetable (10 May – 15 May), shift assignments, and submission deadlines for Module 05.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Download and import the Module 05 reserve dataset into your Spry project.",
      "Define scheduling calendar, equipment/production rates, and mining precedence rules.",
      "Run and iterate the schedule to balance production targets and waste stripping across periods.",
      "Export progression snapshots and production charts for your Module 05 report."
    ]
  },
  {
    id: "06",
    roman: "VI",
    password: "6",
    cardLabel: "Module 06",
    cardKicker: "Deswik / Vulcan · Elective",
    kicker: "MODULE 06 · 24 MAY – 29 MAY · ELECTIVE TRACK",
    displayTitle: "Deswik &\nVulcan I",
    title: "Deswik: Pit Optimization and Mine Design / Vulcan: Resource Estimation",
    titleLines: [
      "Deswik: Pit Optimization and Mine Design",
      "Vulcan: Resource Estimation"
    ],
    image: "assets/modules/module-06.jpg",
    imagePosition: "68% center",
    software: "Deswik, Vulcan",
    objectives: [
      "Deswik: Run pit optimization and translate the selected shell into a practical open-pit mine design.",
      "Vulcan: Construct geological domains/block models and compute mineral resource estimation tables.",
      "Verify economic parameters, slope criteria, and estimation validation checks for your chosen track."
    ],
    resources: [
      {
        code: "P-06",
        title: "Presentation Slides",
        description: "Instructional slides for Deswik pit optimization/mine design and Vulcan resource estimation.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-06",
        title: "Lab Dataset",
        description: "Project datasets for Deswik and Vulcan elective tracks required in Module 06.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-06",
        title: "Practicum Schedule",
        description: "Session timetable (24 May – 29 May), shift assignments, and submission deadlines for Module 06.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Open the dataset matching your chosen elective track (Deswik or Vulcan).",
      "Execute Pit Optimization & Mine Design (Deswik) or Resource Estimation (Vulcan).",
      "Validate design volumes, stripping ratios, or tonnage-grade estimation outputs.",
      "Compile results and figures following the official Lab Report Format."
    ]
  },
  {
    id: "07",
    roman: "VII",
    password: "7",
    cardLabel: "Module 07",
    cardKicker: "Deswik / Vulcan · Elective",
    kicker: "MODULE 07 · 31 MAY – 5 JUN · ELECTIVE TRACK",
    displayTitle: "Deswik &\nVulcan II",
    title: "Deswik: Stope Optimization and Underground Design / Vulcan: Pit Optimization and Mine Design",
    titleLines: [
      "Deswik: Stope Optimization and Underground Design",
      "Vulcan: Pit Optimization and Mine Design"
    ],
    image: "assets/modules/module-07.jpg",
    imagePosition: "66% center",
    software: "Deswik, Vulcan",
    objectives: [
      "Deswik: Perform stope optimization and design compliant underground development layouts.",
      "Vulcan: Execute pit optimization and engineer detailed open-pit benches, berms, and haul ramps.",
      "Prepare final mineable reserve summaries ahead of report binding approval (Acc Penjilidan: 7 Jun – 13 Jun)."
    ],
    resources: [
      {
        code: "P-07",
        title: "Presentation Slides",
        description: "Instructional slides for Deswik stope optimization/underground design and Vulcan pit design.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-07",
        title: "Lab Dataset",
        description: "Project datasets for Deswik and Vulcan elective tracks required in Module 07.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-07",
        title: "Practicum Schedule",
        description: "Session timetable (31 May – 5 Jun), shift assignments, and submission deadlines for Module 07.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Load your chosen Module 07 elective project files for Deswik or Vulcan.",
      "Configure optimization and design parameters for underground stopes (Deswik) or open pit (Vulcan).",
      "Verify geometric compliance, recoverable quantities, and visual outputs.",
      "Finalize your report ahead of Acc Penjilidan (7 Jun – 13 Jun)."
    ]
  }
];

const ASSISTANTS_LIST = [
  {
    name: "Assistant 1",
    role: "Head Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-1.jpg"
  },
  {
    name: "Assistant 2",
    role: "Mine Planning Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-2.jpg"
  },
  {
    name: "Assistant 3",
    role: "Resource Modeling Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-3.jpg"
  },
  {
    name: "Assistant 4",
    role: "Pit Design Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-4.jpg"
  },
  {
    name: "Assistant 5",
    role: "Mine Scheduling Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-5.jpg"
  },
  {
    name: "Assistant 6",
    role: "Laboratory Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-1.jpg"
  },
  {
    name: "Assistant 7",
    role: "Laboratory Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-2.jpg"
  },
  {
    name: "Assistant 8",
    role: "Laboratory Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-3.jpg"
  },
  {
    name: "Assistant 9",
    role: "Laboratory Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-4.jpg"
  },
  {
    name: "Assistant 10",
    role: "Laboratory Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-5.jpg"
  },
  {
    name: "Assistant 11",
    role: "Laboratory Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-1.jpg"
  },
  {
    name: "Assistant 12",
    role: "Laboratory Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-2.jpg"
  },
  {
    name: "Assistant 13",
    role: "Laboratory Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-3.jpg"
  },
  {
    name: "Assistant 14",
    role: "Laboratory Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-4.jpg"
  },
  {
    name: "Assistant 15",
    role: "Laboratory Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-5.jpg"
  },
  {
    name: "Assistant 16",
    role: "Laboratory Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-1.jpg"
  },
  {
    name: "Assistant 17",
    role: "Laboratory Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-2.jpg"
  },
  {
    name: "Assistant 18",
    role: "Laboratory Assistant",
    wa: "6281280970439",
    ig: "zzethaf_",
    photo: "assets/asisten-3.jpg"
  }
];
