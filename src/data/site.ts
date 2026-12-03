export const team = {
  number: "5827",
  name: "Code Purple",
  school: "Lake Washington High School",
  district: "Lake Washington School District",
  city: "Kirkland",
  state: "Washington",
  founded: 2016,
  binary: "1011011000011",
  github: "https://github.com/codepurplewebsite/codepurple",
  first: "https://www.firstinspires.org/robotics/frc",
  schoolUrl: "http://lwhs.lwsd.org",
} as const;

/** Public contact channels, carried over from the original team site. */
export const contact = {
  email: "frcteam5827@gmail.com",
  instagram: "https://instagram.com/codepurple5827",
  tiktok: "https://www.tiktok.com/@codepurple5827",
  youtube: "https://www.youtube.com/@CodePurple-pm3so/videos",
  tba: "https://www.thebluealliance.com/team/5827",
} as const;

export type NavItem = { label: string; to: string };

export const nav: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Subteams", to: "/subteams" },
  { label: "Leadership", to: "/leadership" },
  { label: "Sponsors", to: "/sponsors" },
  { label: "Contact", to: "/contact" },
];

export const stats = [
  { value: "2016", label: "Founded" },
  { value: "90+", label: "Students" },
  { value: "3", label: "Shop rooms" },
  { value: "9", label: "Subteams" },
];

export const ticker = [
  team.binary,
  "Go Code Purple",
  "FIRST Robotics Competition",
  `${team.city}, ${team.state}`,
  "Est. 2016",
];

export const whoWeAre = [
  {
    label: "Mission",
    title: "STEM for every student",
    body: "We work to make STEM opportunities available to students of all ages — introducing FIRST, teaching real engineering, and helping students carry those skills past high school.",
    to: "/about",
    link: "Our mission",
  },
  {
    label: "History",
    title: "A decade in the shop",
    body: "Since 2016, Code Purple has grown from a handful of students in a classroom to a 90+ member team with three dedicated shop rooms and a full competition season.",
    to: "/about",
    link: "Our history",
  },
  {
    label: "Subteams",
    title: "Nine ways to contribute",
    body: "Design, build, code, electronics, safety, drive, marketing, finance and strategy — every part of the robot and every part of running a team has a home here.",
    to: "/subteams",
    link: "Meet the subteams",
  },
];

export const gallery = [
  { label: "Team photo", wide: true },
  { label: "In the shop" },
  { label: "Competition day" },
  { label: "Pit crew" },
  { label: "Outreach" },
];

export type Subteam = {
  slug: string;
  name: string;
  short: string;
  body: string;
  tags: string[];
};

export const subteams: Subteam[] = [
  {
    slug: "build",
    name: "Build",
    short: "Fabrication, assembly and repair — the hands-on heart of the robot.",
    body: "Build turns a design on a screen into a machine that survives a season. You will cut, drill, machine and assemble, then learn how to fix the robot fast when something breaks between matches.",
    tags: ["Fabrication", "Assembly", "Testing"],
  },
  {
    slug: "code",
    name: "Code",
    short: "The software that makes the robot move, score and stay in control.",
    body: "Code writes the robot's software: drivetrain control, autonomous routines, sensors and the dashboards we use to tune everything. Expect real debugging, real math and a lot of test runs.",
    tags: ["Java", "Autonomous", "Controls"],
  },
  {
    slug: "design",
    name: "Design",
    short: "Computer Assisted Design — modeling every part before we cut metal.",
    body: "Design models the robot in CAD, from the chassis to the smallest bracket. You will learn to design for manufacturability, check clearances, and hand build a drawing set they can actually build from.",
    tags: ["CAD", "Prototyping", "Drawings"],
  },
  {
    slug: "electronics",
    name: "Electronics",
    short: "Motors, sensors, wiring and the power behind every mechanism.",
    body: "Electronics wires and troubleshoots the electrical system: motors, motor controllers, sensors, pneumatics and power distribution. Clean wiring is the difference between a good robot and a great one.",
    tags: ["Wiring", "Sensors", "Troubleshooting"],
  },
  {
    slug: "safety",
    name: "Safety",
    short: "Keeping the shop, the robot and every person in it safe.",
    body: "Safety runs training, inspections and shop habits that protect people and parts. The team cannot build anything if the shop is not a safe place to work, and this subteam owns that standard.",
    tags: ["Training", "Inspection", "Shop culture"],
  },
  {
    slug: "drive",
    name: "Drive",
    short: "The team on the field — practice, strategy and match execution.",
    body: "Drive is our drive team: drivers, operators and human players. You will practice together, learn the game inside out, and execute under a very loud clock.",
    tags: ["Driving", "Match play", "Practice"],
  },
  {
    slug: "marketing",
    name: "Marketing",
    short: "The team's voice — graphics, social media and outreach.",
    body: "Marketing tells the team's story: social posts, graphics, photos, outreach events and this website. If you like design, writing or film, there is work here that reaches beyond the shop.",
    tags: ["Graphics", "Social", "Outreach"],
  },
  {
    slug: "finance",
    name: "Finance",
    short: "Budget, sponsorships and the logistics that make a season possible.",
    body: "Finance keeps the season funded and on schedule: budgets, purchase orders, sponsor paperwork and travel logistics. It is real project management with real stakes.",
    tags: ["Budgeting", "Sponsors", "Logistics"],
  },
  {
    slug: "strategy",
    name: "Strategy",
    short: "Scouting, game analysis and the plan behind every match.",
    body: "Strategy studies the game, scouts other teams and builds the match plans the drive team runs. The best robot on the field still needs a good plan behind it.",
    tags: ["Scouting", "Analysis", "Match plans"],
  },
];

export type SeasonStep = { step: string; title: string; body: string };

export const season: SeasonStep[] = [
  {
    step: "01",
    title: "Kickoff",
    body: "FIRST reveals the season's game in January. We read the rules, work out what scores, and start choosing a robot concept.",
  },
  {
    step: "02",
    title: "Six-week build",
    body: "The shop goes into overdrive: CAD, fabrication, wiring, code and endless iteration until a robot rolls out of the lab.",
  },
  {
    step: "03",
    title: "Competition",
    body: "District and regional events follow all spring. Between matches we scout, tune, repair — and keep improving the robot.",
  },
];

export const sponsorWays = [
  {
    label: "Financial support",
    body: "Cash sponsorships cover parts, tools, registration fees, travel and the shop costs that keep a 90+ student team running.",
  },
  {
    label: "In-kind donations",
    body: "Materials, machining time, software, food for competition days — the practical things a build season burns through.",
  },
  {
    label: "Mentorship",
    body: "Engineers, programmers, machinists and project managers who can spend a few hours a week with students.",
  },
];

export const sponsorReasons = [
  {
    title: "Real engineering, not a simulation",
    body: "Your support puts tools, parts and competition fees in front of students who design, build and program a working robot every year.",
  },
  {
    title: "A pipeline you can see",
    body: "Alumni leave this team with CAD, fabrication, software and project-management experience that employers actually need.",
  },
  {
    title: "A community investment",
    body: "We are a 90+ student team from several schools in the Lake Washington School District. Sponsorship keeps the door open to every one of them.",
  },
];

export type LeadershipRole = {
  role: string;
  group: "C-Suite" | "Lead";
  blurb?: string;
};

export type Mentor = { role: string; blurb: string };

/** Mirrors the published team structure (C-Suite, subteam leads, mentors). */
export const studentLeads: LeadershipRole[] = [
  { role: "CEO", group: "C-Suite" },
  { role: "COO", group: "C-Suite" },
  { role: "CTO", group: "C-Suite" },
  { role: "CSO", group: "C-Suite" },
  { role: "Build Lead", group: "Lead", blurb: "Fabrication, assembly and the shop floor." },
  { role: "Code Lead", group: "Lead", blurb: "Robot software, controls and autonomous routines." },
  { role: "Design Lead", group: "Lead", blurb: "CAD, design reviews and the drawing set." },
  { role: "Electronics Lead", group: "Lead", blurb: "Wiring, sensors and electrical troubleshooting." },
  { role: "Marketing Lead", group: "Lead", blurb: "Outreach, social media and team media." },
  { role: "Drive Lead", group: "Lead", blurb: "Drivers, operators and match play." },
  { role: "Scouting Lead", group: "Lead", blurb: "Scouting, game analysis and match strategy." },
];

export const mentors: Mentor[] = [
  { role: "Club Director", blurb: "School staff advisor who oversees the club and its facilities." },
  { role: "Coach", blurb: "Works with student leadership through the season." },
  { role: "Mentor", blurb: "Volunteers, parents and industry professionals supporting every subteam." },
];

export type TimelineEntry = { year: string; title: string; body: string };

export const timeline: TimelineEntry[] = [
  {
    year: "2016",
    title: "A small start",
    body: "Code Purple begins as a handful of students working out of a third-floor shop space and classroom combination at Lake Washington High School.",
  },
  {
    year: "Early years",
    title: "Finding our footing",
    body: "The team grows past its first room, adding students, mentors and machines. Competition becomes a fixture of the school year.",
  },
  {
    year: "Growth",
    title: "Room to build",
    body: "Supported by local levies, the team moves into three dedicated spaces: a metal lab, a wood lab and a classroom.",
  },
  {
    year: "Today",
    title: "90+ strong",
    body: "Code Purple is now a team of more than 90 students from several schools across the Lake Washington School District, competing under FIRST Washington.",
  },
];

export const values = [
  {
    title: "Gracious Professionalism",
    body: "Competing hard, helping the teams around us, and treating everyone in the building with respect — win or lose.",
  },
  {
    title: "Equity in STEM",
    body: "Students of every age and background get a real role here, with the training and support to grow into it.",
  },
  {
    title: "Learning by building",
    body: "You do not learn engineering by watching. Students design, machine, wire and program the actual robot.",
  },
];
