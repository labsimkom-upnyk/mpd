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
    regulations: "https://drive.google.com/drive/folders/1DL260wVIFwa9GalUEEsTtk2OMoZJF3aE"
  }
};

const MODULES_LIST = [
  {
    id: "01",
    roman: "I",
    password: "1",
    cardLabel: "Module 01",
    cardKicker: "General Intro",
    kicker: "MODULE 01 · 5 APR – 10 APR · ALL SOFTWARE",
    displayTitle: "General\nIntroduction",
    title: "General Software Introduction",
    narrative:
      "5 Apr – 10 Apr · General overview of Micromine, Minescape, Spry, Deswik, and Vulcan, and how each module connects across the practicum.",
    image: "assets/modules/module-01.jpg",
    imagePosition: "center center",
    software: "Micromine, Minescape, Spry, Deswik, Vulcan",
    objectives: [
      "Understand the general role, interface, and capabilities of Micromine, Minescape, Spry, Deswik, and Vulcan.",
      "Map how data and outputs flow across Modules 02 through 06 in the practicum timeline.",
      "Verify software installation, licensing, and project folder readiness before technical sessions begin."
    ],
    resources: [
      {
        code: "P-01",
        title: "Presentation Slides",
        description: "Introduction slides covering all five software packages and practicum continuity for Module 01 (Google Drive).",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-01",
        title: "Lab Dataset",
        description: "Starter files and software setup packages required for Module 01.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-01",
        title: "Practicum Schedule",
        description: "Session timetable (5 Apr – 10 Apr), shift assignments, and submission deadlines for Module 01.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Attend the general overview session for all five software packages.",
      "Review how each assigned software track connects to subsequent practicum modules.",
      "Download starter files and verify your workstation can open your assigned software properly.",
      "Confirm your schedule before the next session."
    ]
  },
  {
    id: "02",
    roman: "II",
    password: "2",
    cardLabel: "Module 02",
    cardKicker: "Micromine & Minescape",
    kicker: "MODULE 02 · 26 APR – 1 MAY · OPEN-PIT & RESOURCE",
    displayTitle: "Micromine &\nMinescape I",
    title: "Micromine: Pit Optimization & Mine Design | Minescape: Resource Estimation",
    narrative:
      "26 Apr – 1 May · Micromine: Pit Optimization and Mine Design | Minescape: Resource Estimation.",
    image: "assets/modules/module-04.jpg",
    imagePosition: "center center",
    software: "Micromine, Minescape",
    objectives: [
      "Micromine: Perform pit optimization and translate the optimal pit shell into an operational open-pit mine design.",
      "Minescape: Build geological/resource models and calculate coal resource estimation tables.",
      "Validate input topography, block/grid parameters, and geotechnical or density assumptions."
    ],
    resources: [
      {
        code: "P-02",
        title: "Presentation Slides",
        description: "Instructional slides for Micromine pit optimization/mine design and Minescape resource estimation.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-02",
        title: "Lab Dataset",
        description: "Project datasets for Micromine and Minescape tracks required in Module 02.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-02",
        title: "Practicum Schedule",
        description: "Session timetable (26 Apr – 1 May), shift assignments, and submission deadlines for Module 02.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Open the dataset corresponding to your assigned software track (Micromine or Minescape).",
      "Follow the step-by-step workflow for Pit Optimization & Mine Design (Micromine) or Resource Estimation (Minescape).",
      "Verify model outputs, volume/tonnage summaries, and design geometry constraints.",
      "Compile screenshots, tables, and analysis following the official Lab Report Format."
    ]
  },
  {
    id: "03",
    roman: "III",
    password: "3",
    cardLabel: "Module 03",
    cardKicker: "Micromine & Minescape",
    kicker: "MODULE 03 · 3 MAY – 8 MAY · UNDERGROUND & OPEN-PIT",
    displayTitle: "Micromine &\nMinescape II",
    title: "Micromine: Stope Optimization & Underground Design | Minescape: Pit Optimization & Mine Design",
    narrative:
      "3 May – 8 May · Micromine: Stope Optimization and Underground Design | Minescape: Pit Optimization and Mine Design.",
    image: "assets/modules/module-05.jpg",
    imagePosition: "center center",
    software: "Micromine, Minescape",
    objectives: [
      "Micromine: Generate economic stope shapes and design underground development/access layouts.",
      "Minescape: Run pit optimization and build engineered open-pit benches, berms, and haul ramps.",
      "Evaluate final recoverable tonnage, grade, and practical design compliance."
    ],
    resources: [
      {
        code: "P-03",
        title: "Presentation Slides",
        description: "Instructional slides for Micromine stope optimization/underground design and Minescape pit design.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-03",
        title: "Lab Dataset",
        description: "Project datasets for Micromine and Minescape tracks required in Module 03.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-03",
        title: "Practicum Schedule",
        description: "Session timetable (3 May – 8 May), shift assignments, and submission deadlines for Module 03.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Load your assigned Module 03 project files for Micromine or Minescape.",
      "Configure economic and geometric constraints for stope optimization or pit optimization.",
      "Build detailed underground development (Micromine) or open-pit mine design (Minescape).",
      "Export final design outputs and compile your report following the official Lab Report Format."
    ]
  },
  {
    id: "04",
    roman: "IV",
    password: "4",
    cardLabel: "Module 04",
    cardKicker: "Spry Scheduling",
    kicker: "MODULE 04 · 10 MAY – 15 MAY · MANDATORY SOFTWARE",
    displayTitle: "Spry Mine\nScheduling",
    title: "Spry: Mine Scheduling",
    narrative:
      "10 May – 15 May · Spry: Mine Scheduling — production scheduling, precedence rules, and balanced period-by-period excavation plans.",
    image: "assets/modules/module-07.jpg",
    imagePosition: "center center",
    software: "Spry",
    objectives: [
      "Import mine design reserves and configure material fields and precedence dependencies in Spry.",
      "Build a realistic production schedule meeting target ore output and stripping ratio constraints.",
      "Generate scheduling charts, summary tables, and period-by-period progression outputs."
    ],
    resources: [
      {
        code: "P-04",
        title: "Presentation Slides",
        description: "Slides covering mine scheduling workflow, dependencies, and reporting in Spry.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-04",
        title: "Lab Dataset",
        description: "Spry scheduling dataset, reserves table, and production target specifications.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-04",
        title: "Practicum Schedule",
        description: "Session timetable (10 May – 15 May), shift assignments, and submission deadlines for Module 04.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Download and import the Module 04 reserve dataset into your Spry project.",
      "Define scheduling calendar, equipment/production rates, and mining precedence rules.",
      "Run and iterate the schedule to balance ore supply and waste stripping across periods.",
      "Export progression snapshots and production charts for your Module 04 report."
    ]
  },
  {
    id: "05",
    roman: "V",
    password: "5",
    cardLabel: "Module 05",
    cardKicker: "Deswik & Vulcan",
    kicker: "MODULE 05 · 24 MAY – 29 MAY · OPEN-PIT & RESOURCE",
    displayTitle: "Deswik &\nVulcan I",
    title: "Deswik: Pit Optimization & Mine Design | Vulcan: Resource Estimation",
    narrative:
      "24 May – 29 May · Deswik: Pit Optimization and Mine Design | Vulcan: Resource Estimation.",
    image: "assets/modules/module-02.jpg",
    imagePosition: "center center",
    software: "Deswik, Vulcan",
    objectives: [
      "Deswik: Run pit optimization and translate the selected shell into a practical open-pit mine design.",
      "Vulcan: Construct geological domains/block models and compute mineral resource estimation tables.",
      "Verify economic parameters, slope criteria, and estimation validation checks."
    ],
    resources: [
      {
        code: "P-05",
        title: "Presentation Slides",
        description: "Instructional slides for Deswik pit optimization/mine design and Vulcan resource estimation.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-05",
        title: "Lab Dataset",
        description: "Project datasets for Deswik and Vulcan tracks required in Module 05.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-05",
        title: "Practicum Schedule",
        description: "Session timetable (24 May – 29 May), shift assignments, and submission deadlines for Module 05.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Open the dataset matching your assigned software track (Deswik or Vulcan).",
      "Execute Pit Optimization & Mine Design (Deswik) or Resource Estimation (Vulcan).",
      "Validate design volumes, stripping ratios, or tonnage-grade estimation outputs.",
      "Compile results and figures following the official Lab Report Format."
    ]
  },
  {
    id: "06",
    roman: "VI",
    password: "6",
    cardLabel: "Module 06",
    cardKicker: "Deswik & Vulcan",
    kicker: "MODULE 06 · 31 MAY – 5 JUN · UNDERGROUND & OPEN-PIT",
    displayTitle: "Deswik &\nVulcan II",
    title: "Deswik: Stope Optimization & Underground Design | Vulcan: Pit Optimization & Mine Design",
    narrative:
      "31 May – 5 Jun · Deswik: Stope Optimization and Underground Design | Vulcan: Pit Optimization and Mine Design.",
    image: "assets/modules/module-06.jpg",
    imagePosition: "center center",
    software: "Deswik, Vulcan",
    objectives: [
      "Deswik: Perform stope optimization and design compliant underground development layouts.",
      "Vulcan: Execute pit optimization and engineer detailed open-pit benches, berms, and haul ramps.",
      "Prepare final mineable reserve summaries for report binding approval (Acc Penjilidan: 7 Jun – 12 Jun)."
    ],
    resources: [
      {
        code: "P-06",
        title: "Presentation Slides",
        description: "Instructional slides for Deswik stope optimization/underground design and Vulcan pit design.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-06",
        title: "Lab Dataset",
        description: "Project datasets for Deswik and Vulcan tracks required in Module 06.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-06",
        title: "Practicum Schedule",
        description: "Session timetable (31 May – 5 Jun), shift assignments, and submission deadlines for Module 06.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Load your assigned Module 06 project files for Deswik or Vulcan.",
      "Configure optimization and design parameters for underground stopes (Deswik) or open pit (Vulcan).",
      "Verify geometric compliance, recoverable quantities, and visual outputs.",
      "Finalize your report ahead of Acc Penjilidan (7 Jun – 12 Jun)."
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
