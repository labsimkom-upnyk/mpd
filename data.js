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
    cardKicker: "Drilling Database",
    kicker: "MODULE 01 · SOFTWARE & DRILLHOLE DATA",
    displayTitle: "Drilling\nDatabase",
    title: "Software Introduction & Drilling Database",
    narrative:
      "Import and validate exploration drillhole tables—collar, survey, assay, and lithology—to construct a verified 3D borehole foundation in mine planning software.",
    image: "assets/modules/module-01.jpg",
    imagePosition: "center center",
    software: "Mine Planning Software",
    objectives: [
      "Understand the relational structure of exploration drilling tables (collar, survey, assay, and lithology).",
      "Import and validate drillhole datasets to eliminate overlapping intervals, missing depths, and coordinate anomalies.",
      "Visualize 3D borehole distribution and downhole grade traces as the basis for geological modeling."
    ],
    resources: [
      {
        code: "P-01",
        title: "Presentation Slides",
        description: "Lecture slides covering core concepts and step-by-step workflow for Module 01 (Google Drive).",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-01",
        title: "Lab Dataset",
        description: "CSV/Excel collar, survey, assay, and lithology datasets required for Module 01 exercises.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-01",
        title: "Practicum Schedule",
        description: "Session timetable, shift assignments, and submission deadlines for Module 01.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Download all exercise files from the Lab Dataset card above.",
      "Verify column headers, coordinate systems, and measurement units prior to software import.",
      "Run database validation until zero critical errors remain, then save the verified project.",
      "Capture 3D drillhole visualization outputs and compile your report following the official Lab Report Format."
    ],
    note:
      "Ensure your system decimal separator (period vs. comma) matches the CSV format before importing so drillhole coordinates are not misread."
  },
  {
    id: "02",
    roman: "II",
    password: "2",
    cardLabel: "Module 02",
    cardKicker: "Block Model",
    kicker: "MODULE 02 · GEOLOGICAL & RESOURCE MODELING",
    displayTitle: "Geological\nBlock Model",
    title: "Geological & Resource Modeling (Block Model)",
    narrative:
      "Construct 3D orebody solids, composite downhole assay samples into uniform lengths, and interpolate spatial grade and tonnage across a volumetric block model.",
    image: "assets/modules/module-02.jpg",
    imagePosition: "center center",
    software: "Mine Planning Software",
    objectives: [
      "Interpret geological domains and construct validated 3D solid wireframes from drillhole cross-sections.",
      "Generate equal-length assay composites to normalize sample support prior to estimation.",
      "Build a 3D parent/sub-block model and estimate mineral resource tonnage and average grade."
    ],
    resources: [
      {
        code: "P-02",
        title: "Presentation Slides",
        description: "Slides covering geological wireframing, compositing, and block model estimation parameters.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-02",
        title: "Lab Dataset",
        description: "Validated drillhole project files and surface topography for block model construction.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-02",
        title: "Practicum Schedule",
        description: "Session timetable, shift assignments, and submission deadlines for Module 02.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Open the validated drillhole project from Module 01 or load the Module 02 continuation dataset.",
      "Construct the deposit solid wireframe and confirm closed-volume integrity.",
      "Configure parent block and sub-block dimensions suited to deposit geometry.",
      "Run grade estimation and export the summarized mineral resource tonnage-grade table."
    ],
    note:
      "Double-check rock and ore specific gravity (density) assignments before computing total resource tonnage."
  },
  {
    id: "03",
    roman: "III",
    password: "3",
    cardLabel: "Module 03",
    cardKicker: "Cut-Off Grade",
    kicker: "MODULE 03 · ECONOMIC THRESHOLDS",
    displayTitle: "Cut-Off Grade &\nStripping Ratio",
    title: "Cut-Off Grade & Stripping Ratio Analysis",
    narrative:
      "Perform preliminary mine economics to establish the Break-Even Cut-Off Grade (BECOG), Break-Even Stripping Ratio (BESR), and grade-tonnage curves.",
    image: "assets/modules/module-03.jpg",
    imagePosition: "center center",
    software: "Spreadsheet & Mine Planning Software",
    objectives: [
      "Calculate Break-Even Cut-Off Grade (BECOG) from commodity prices, metallurgical recovery, and operating costs.",
      "Determine Break-Even Stripping Ratio (BESR) defining the economic boundary between ore and waste.",
      "Plot and interpret Grade-Tonnage curves to evaluate reserve scenarios."
    ],
    resources: [
      {
        code: "P-03",
        title: "Presentation Slides",
        description: "Economic formulation slides for BECOG, BESR, and grade-tonnage curve methodology.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-03",
        title: "Lab Dataset",
        description: "Commodity price assumptions, recovery rates, unit cost tables, and calculation templates.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-03",
        title: "Practicum Schedule",
        description: "Session timetable, shift assignments, and submission deadlines for Module 03.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Review all economic parameters (metal price, mining cost, processing cost, and recovery).",
      "Compute BECOG and BESR values using the provided spreadsheet template.",
      "Extract tonnage-grade increments from the block model to build the Grade-Tonnage curve.",
      "Conduct commodity price sensitivity analysis on recoverable reserves."
    ],
    note:
      "Maintain strictly consistent units (USD/t, g/t, or %) across every calculation sheet and summary table."
  },
  {
    id: "04",
    roman: "IV",
    password: "4",
    cardLabel: "Module 04",
    cardKicker: "Pit Optimization",
    kicker: "MODULE 04 · ULTIMATE PIT LIMIT",
    displayTitle: "Ultimate Pit\nOptimization",
    title: "Pit Optimization (Ultimate Pit Limit)",
    narrative:
      "Generate nested economic pit shells across revenue factors using geotechnical slope constraints to determine the optimal Ultimate Pit Limit (UPL).",
    image: "assets/modules/module-04.jpg",
    imagePosition: "center center",
    software: "Mine Planning Software",
    objectives: [
      "Configure geotechnical overall slope angles and economic block values for pit optimization.",
      "Generate nested pit shells across a series of revenue factors.",
      "Select the optimal Ultimate Pit Limit (UPL) through pit-by-pit cashflow and NPV analysis."
    ],
    resources: [
      {
        code: "P-04",
        title: "Presentation Slides",
        description: "Theory and workflow of Lerchs-Grossmann / Pseudoflow optimization, revenue factors, and pit-by-pit graphs.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-04",
        title: "Lab Dataset",
        description: "Economic block model and geotechnical slope sector parameters.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-04",
        title: "Practicum Schedule",
        description: "Session timetable, shift assignments, and submission deadlines for Module 04.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Import the economic block model and verify grade, density, and rock-type attributes.",
      "Define overall slope angles per geotechnical sector together with cost and price parameters.",
      "Execute pit optimization over the revenue factor range and analyze the pit-by-pit NPV curve.",
      "Export the selected pit shell surface as the design guide for Module 05."
    ],
    note:
      "Optimized pit shells do not yet include haul ramps; detailed ramp integration is performed in Module 05."
  },
  {
    id: "05",
    roman: "V",
    password: "5",
    cardLabel: "Module 05",
    cardKicker: "Pit Design",
    kicker: "MODULE 05 · PIT & HAUL ROAD ENGINEERING",
    displayTitle: "Pit Design &\nHaul Roads",
    title: "Pit Design & Mine Haul Road Engineering",
    narrative:
      "Translate the optimal pit shell into an operational open-pit geometry featuring engineered benches, safety berms, switchback haul ramps, and mineable reserves.",
    image: "assets/modules/module-05.jpg",
    imagePosition: "center center",
    software: "Mine Planning Software",
    objectives: [
      "Apply geotechnical bench parameters including bench height, berm width, and single-bench face angle.",
      "Design safe haul ramps with compliant road widths and maximum longitudinal grades for haul trucks.",
      "Compute final mineable ore, waste volumes, and practical stripping ratio from the engineered pit."
    ],
    resources: [
      {
        code: "P-05",
        title: "Presentation Slides",
        description: "Slides covering bench geometry standards, haul road width calculation, and ramp design.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-05",
        title: "Lab Dataset",
        description: "Topography surface, reference pit shell, and haul truck dimension specifications.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-05",
        title: "Practicum Schedule",
        description: "Session timetable, shift assignments, and submission deadlines for Module 05.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Calculate minimum haul road width (typically 3.5× widest haul truck) and maximum allowable ramp grade.",
      "Construct bench toes and crests across elevations adhering closely to the optimal pit shell.",
      "Integrate the haul ramp from the pit bottom cleanly up to the topographic exit point.",
      "Intersect the final pit design with surface topography to quantify ore, waste, and stripping ratio."
    ],
    note:
      "Avoid overly sharp switchback radii along ramp turns to guarantee safe maneuvering for loaded haul trucks."
  },
  {
    id: "06",
    roman: "VI",
    password: "6",
    cardLabel: "Module 06",
    cardKicker: "Waste Dump",
    kicker: "MODULE 06 · OVERBURDEN DISPOSAL",
    displayTitle: "Waste Dump\nDesign",
    title: "Waste Dump (Disposal) Engineering",
    narrative:
      "Engineer a stable terraced overburden disposal facility accounting for rock swell factors, lease boundaries, haulage distance, and slope stability criteria.",
    image: "assets/modules/module-06.jpg",
    imagePosition: "center center",
    software: "Mine Planning Software",
    objectives: [
      "Convert bank cubic meters (BCM) of overburden into loose cubic meters (LCM) using rock swell factors.",
      "Select a stable disposal footprint outside potential mineral reserves and close to the pit exit.",
      "Design terraced dump lifts, safety berms, and haul access ramps meeting volumetric capacity."
    ],
    resources: [
      {
        code: "P-06",
        title: "Presentation Slides",
        description: "Site selection criteria, swell factor calculations, and terraced waste dump geometry.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-06",
        title: "Lab Dataset",
        description: "Mining lease topography, permit boundaries (IUP), and overburden volume summary.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-06",
        title: "Practicum Schedule",
        description: "Session timetable, shift assignments, and submission deadlines for Module 06.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Convert total bank waste volume (BCM) to loose volume (LCM) applying the specified swell factor.",
      "Delineate the dump toe perimeter on stable terrain clear of mineral resources.",
      "Build disposal benches bottom-up complete with access ramps and drainage berms.",
      "Verify that final disposal storage capacity equals or exceeds total required overburden volume."
    ],
    note:
      "Maintain mandatory safety buffer distances from mining lease limits, natural waterways, and mine infrastructure."
  },
  {
    id: "07",
    roman: "VII",
    password: "7",
    cardLabel: "Module 07",
    cardKicker: "Scheduling",
    kicker: "MODULE 07 · PRODUCTION SEQUENCING",
    displayTitle: "Mine Production\nScheduling",
    title: "Mine Production Scheduling",
    narrative:
      "Structure long- and short-term excavation sequences into balanced pushbacks to sustain consistent ore delivery, smoothed stripping ratios, and progression maps.",
    image: "assets/modules/module-07.jpg",
    imagePosition: "center center",
    software: "Mine Planning Software",
    objectives: [
      "Subdivide the ultimate pit into practical mining phases (pushbacks).",
      "Develop quarterly or annual production schedules balancing ore feed targets and stripping ratio.",
      "Produce period-by-period mine progression (sequence) maps."
    ],
    resources: [
      {
        code: "P-07",
        title: "Presentation Slides",
        description: "Pushback design concepts, stripping ratio smoothing, and production scheduling methods.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-07",
        title: "Lab Dataset",
        description: "Phase pit designs, production targets, and production chart templates.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-07",
        title: "Practicum Schedule",
        description: "Session timetable, shift assignments, and submission deadlines for Module 07.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Tabulate bench-by-bench ore and waste availability within each designed pushback.",
      "Sequence top-down excavation across periods to satisfy periodic ore production targets.",
      "Smooth the stripping ratio profile to avoid extreme fluctuations in fleet requirements.",
      "Generate periodic progression maps and production charts for the scheduling report."
    ],
    note:
      "Enforce strict vertical and lateral precedence rules: lower benches cannot be mined until overlying blocks are cleared."
  },
  {
    id: "08",
    roman: "VIII",
    password: "8",
    cardLabel: "Module 08",
    cardKicker: "Fleet & Economics",
    kicker: "MODULE 08 · FLEET & CASHFLOW ANALYSIS",
    displayTitle: "Fleet Sizing &\nEconomics",
    title: "Fleet Requirement & Economic Evaluation",
    narrative:
      "Compute excavator-truck cycle times, fleet match factors, and capital/operating cashflows to evaluate full project feasibility via NPV, IRR, and Payback Period.",
    image: "assets/modules/module-08.jpg",
    imagePosition: "center center",
    software: "Spreadsheet & Mine Planning Software",
    objectives: [
      "Calculate cycle times and hourly productivities for loading and hauling equipment.",
      "Determine fleet match factor and optimal unit counts required per production period.",
      "Construct a project cashflow model to compute Net Present Value (NPV), IRR, and Payback Period."
    ],
    resources: [
      {
        code: "P-08",
        title: "Presentation Slides",
        description: "Fleet productivity, match factor optimization, CAPEX/OPEX estimation, and NPV/IRR evaluation.",
        cta: "Open Slides",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "D-08",
        title: "Lab Dataset",
        description: "Heavy equipment specification catalog, haulage profiles per period, and cashflow template.",
        cta: "Download Data",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      },
      {
        code: "S-08",
        title: "Practicum Schedule",
        description: "Session timetable, shift assignments, and submission deadlines for Module 08.",
        cta: "View Schedule",
        link: "https://drive.google.com/drive/folders/1LZ-KvaWSaIXtkgxIkfYhPLugTO2tZI-8"
      }
    ],
    steps: [
      "Measure average haulage distances from active faces to ROM/crusher and waste dump per period.",
      "Compute excavator and dump truck productivity, required unit counts, and fleet match factor.",
      "Estimate total capital expenditure (CAPEX) and operating expenditure (OPEX) from the production schedule.",
      "Assemble the discounted cashflow table to determine NPV, IRR, and Payback Period."
    ],
    note:
      "An ideal match factor approaches 1.0; document the operational trade-off whenever excavator or truck queuing occurs."
  }
];

const CASE_STUDY_ITEM = {
  id: "09",
  cardLabel: "Case Study",
  cardKicker: "Capstone Project",
  kicker: "CAPSTONE · INTEGRATED MINE PLANNING",
  displayTitle: "Mine Planning\nCase Study",
  title: "Integrated Mine Planning Case Study",
  narrative:
    "An end-to-end capstone project uniting geological block modeling, ultimate pit and disposal engineering, production scheduling, and financial feasibility.",
  image: "assets/modules/module-09.jpg",
  imagePosition: "center center",
  link: "https://drive.google.com/drive/folders/1CHvD43W4ufRIKo8if_z380y1b6Oiq6qE",
  external: true
};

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
