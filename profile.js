// Only put information intended for the public portfolio in this file.
const profile = {
  name: "Dhairya Gupta",
  intro: [
    "I hold the Science and Technology Undergraduate Scholarship at Singapore Management University, where I’m pursuing a double degree in Computer Science and Business Management.",
    "I combine analytical thinking with creativity, whether I’m testing how AI models reason or designing a budgeting app for students."
  ],
  github: "https://github.com/gdhairya007-cloud",
  linkedin: "https://www.linkedin.com/in/dhairya-gupta-765121338/",
  email: "gdhairya@hotmail.com",
  phone: "+65 9352 9732",
  highlights: [
    { value: "1st", label: "Team win · SMUAI × Alibaba Cloud MuleRun Hackathon" },
    { value: "4.00", suffix: " / 4.00", label: "First-semester CGPA at SMU" },
    { value: "1570", suffix: " / 1600", label: "SAT score · December 2024" }
  ],
  achievements: [
    {
      date: "Applied AI", title: "One hour to build for Singapore’s hawkers",
      details: "In August 2026, my team won first place at the SMUAI × Alibaba Cloud MuleRun Hackathon. We had just an hour to prototype an app that used AI agents to take routine work off hawker stall owners’ hands.",
      target: "hawkers"
    },
    {
      date: "Academics", title: "Scholarship and academic honours",
      items: [
        ["SMU Science & Technology Undergraduate Scholarship", "2026 recipient"],
        ["SMU first semester", "4.06 uncapped average"],
        ["GCE A-Level H3 Physics", "Distinction · 2025"],
        ["Temasek Junior College", "Dean’s List"]
      ]
    },
    {
      date: "STEM", title: "Science and mathematics competitions",
      items: [
        ["Singapore Physics League", "Team silver"],
        ["Australian Mathematics Competition", "Distinction"],
        ["Singapore Chemistry Olympiad", "Bronze"],
        ["Singapore Mathematical Olympiad", "Bronze"]
      ]
    },
    {
      date: "Chess", title: "Competitive chess",
      items: [
        ["Singapore Chess Festival", "Under-18 silver"],
        ["Victorian Cup International Chess", "Silver"],
        ["National School Teams Chess Championship", "Bronze twice"]
      ]
    }
  ],
  experience: [
    {
      date: "2026 – Present", title: "SMU FinTech Club", role: "Developer Track · Subcommittee member",
      details: "I’m exploring how AI and alternative data can help test investment ideas. One question keeps coming up for me. When is a model’s answer reliable enough to inform a financial decision?"
    },
    {
      date: "June 2024", title: "Singapore Association for the Deaf", role: "IT Assistant Intern · Two weeks",
      details: "I tested software against expected behaviour and documented discrepancies for the IT team. I also analysed client database records, summarised my findings and helped troubleshoot day-to-day IT problems."
    },
    {
      date: "2024 – 2025", title: "Temasek Junior College", role: "Class Chairperson",
      details: "I served as Class Chairperson in both JC1 and JC2 while participating in the Talent Development Programme."
    },
    {
      date: "2022 – 2023", title: "Ngee Ann Secondary School", role: "Chess Club President",
      details: "I organised training, coordinated school tournaments and helped committee members work through disagreements. Playing in competitions gave me plenty of practice making decisions under time pressure."
    },
    {
      date: "Volunteering", title: "Community service",
      details: "I distributed Chinese New Year hampers to households in need and collected feedback from older residents on how to improve neighbourhood facilities."
    }
  ],
  education: [
    {
      date: "Aug 2026 – Present", title: "Singapore Management University", role: "BSc Computer Science and BBM Business Management · Double degree",
      details: "I’m interested in specialising in AI and finance. My coursework includes programming in C, discrete mathematics, game theory, and technology and world change. In design classes I’ve practised interviewing users, prototyping and running usability tests."
    },
    {
      date: "2024 – 2025", title: "Temasek Junior College", role: "Singapore-Cambridge GCE A-Levels",
      details: "I earned a distinction in H3 Physics, made the Dean’s List and participated in the Talent Development Programme."
    },
    {
      date: "2020 – 2023", title: "Ngee Ann Secondary School", role: "Singapore-Cambridge GCE O-Levels",
      details: "I attended the Advanced Leadership Training Camp in 2022 and led the Chess Club from 2022 to 2023."
    }
  ],
  projects: [
    {
      id: "hawkers", title: "AI for hawker stalls", category: "Applied AI", date: "August 2026",
      description: "My team had one hour to build an app for hawker stall owners in Singapore. We won first place.",
      details: [
        "The time limit made our first decision the most important one. Which routine tasks could we take off a stall owner’s plate in an hour of prototyping?",
        "I helped choose what to prioritise, then worked with my teammates to build the prototype using MuleRun AI agents. We took first place at the SMUAI × Alibaba Cloud MuleRun Hackathon."
      ],
      tags: ["MuleRun", "AI agents", "Prototyping"]
    },
    {
      id: "savenow", title: "SaveNow", category: "UI/UX design", date: "November 2026",
      description: "My team designed and built a mobile budgeting app that shows students how much they can still spend today.",
      url: "https://gregarious-taffy-eea441.netlify.app/",
      details: [
        "Small purchases add up. Students told us they sometimes noticed they’d overspent too late to change course. We put the answer to “How much can I still spend today?” at the centre of the home screen.",
        "After each purchase, SaveNow updates the day’s remaining budget. Students can log cash expenses, set reminders and follow a recovery plan if they go over budget.",
        "We interviewed nine students from four universities. Later, I helped analyse a usability test with 40 students from six universities. Half tried tapping an expense to edit it and half tried swiping. We compared task times, misclicks, ease of use and the reasons behind their choices."
      ],
      tags: ["UI/UX design", "App development", "Prototyping", "Usability testing"]
    },
    {
      id: "proof", title: "A flaw in an AI proof", category: "Discrete maths", date: "November 2026",
      description: "An AI model tried to prove a false claim about equivalence relations. Four elements were enough to disprove it.",
      details: [
        "For CS104, I designed two problems to see how language models handle false claims. One model argued that two equivalence relations can only form another equivalence relation by union if one contains the other.",
        "Take the set {1, 2, 3, 4}. The first relation pairs 1 with 2 and leaves 3 and 4 separate. The second pairs 3 with 4 and leaves 1 and 2 separate. Their union has two valid groups, even though neither relation contains the other.",
        "The model assumed the two distinct pairs had to overlap. I suggested asking models to search for counterexamples first and check each inference against the assumptions."
      ],
      tags: ["CS104", "AI evaluation", "Logic"]
    }
  ],
  cases: [
    {
      date: "Programming in C", title: "Bursary eligibility screening", role: "November 2026",
      details: "I wrote a C function to screen applicants against household and per capita income criteria. It returned qualifying records in their original order using a dynamically allocated array. Other exercises included vote counting and masking names with irregular spacing and punctuation."
    },
    {
      date: "Game theory", title: "Unity’s Runtime Fee", role: "SMU team project · November 2026",
      details: "Our team modelled Unity’s 2023 pricing announcement as a sequential game. I studied how per-install fees could affect paid and free-to-play games differently. The Unity Ads boycott showed how studios could keep using the engine while taking their advertising business elsewhere. That made developer retention an incomplete measure of Unity’s financial risk."
    },
    {
      date: "Finance", title: "Duolingo equity valuation", role: "Case competition · August 2026",
      details: "I explored how daily active users, retention and paid subscriptions could affect revenue in a 2026–2030 forecast. I compared a discounted cash flow valuation with peer estimates, tested different discount rates and long-term growth assumptions, and looked at dilution’s effect on value per share."
    },
    {
      date: "Strategy", title: "Diamond resale at De Beers", role: "Case competition · July 2026",
      details: "In a five-slide strategy case, I explored how certified resale could reduce reliance on newly mined diamonds while protecting profitability and mining livelihoods in Botswana. I also considered the longer-term potential of carbon capture through CarbonVault."
    },
    {
      date: "Ethics", title: "The limits of the duty to give", role: "Class debate · October 2026",
      details: "I prepared three arguments against an open-ended duty to give. I looked at where the obligation to prevent suffering might end, what we owe to family and friends, and how much discretion people should have over their own choices."
    }
  ],
  skills: [
    ["Programming", ["C", "Pointers & structures", "Dynamic memory", "File I/O", "VS Code", "Ubuntu on WSL"]],
    ["AI & testing", ["MuleRun agents", "LLM reasoning", "Black-box testing", "Defect reporting"]],
    ["UI/UX & data", ["UI design", "Interviews", "Personas", "Prototyping", "Heuristic evaluation", "Usability tests", "A/B analysis", "Database analysis"]],
    ["Finance & strategy", ["Excel forecasting", "DCF valuation", "Comparable companies", "Sensitivity analysis", "Game theory"]],
    ["Cognitive skills", ["Analytical thinking", "Creativity", "Critical thinking", "Problem-solving", "Leadership", "Decision-making"]]
  ],
};
