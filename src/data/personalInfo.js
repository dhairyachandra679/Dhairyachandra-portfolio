/**
 * PERSONAL INFORMATION CONFIGURATION
 * Authoritative source: Dhairya Chandra's uploaded PDF Resume
 */

export const personalInfo = {
  name: "Dhairya Chandra",
  initials: "DC",
  title: "Information Technology Student | Software Development & IT Internship Applicant",
  shortTitle: "Information Technology Student",
  academicStatus: "Third Year",
  degree: "Diploma in Information Technology",
  college: "Government Polytechnic, Rajkot",
  cgpa: "7.50",
  graduationYear: "2027",
  location: "Jamnagar, Gujarat, India",
  phone: "7984827627",
  languages: ["English", "Hindi", "Gujarati"],

  // Hero section messaging
  headline: "Building digital experiences that move ideas forward.",
  subheadline:
    "Information Technology diploma student at Government Polytechnic, Rajkot, seeking Software Developer and IT internship opportunities. Interested in building practical digital solutions and gaining industry experience through individual and team-based projects.",

  // About Me section text
  aboutHeading: "Curious Mind. Builder's Mindset.",
  aboutParagraphs: [
    "I'm a third-year Information Technology diploma student at Government Polytechnic, Rajkot, seeking Software Developer and IT internship opportunities.",
    "I'm interested in building practical digital solutions and gaining industry experience through individual and team-based projects—from hyperlocal marketplaces and music streaming concepts to live web presentation and SEO.",
    "Alongside my diploma studies, I've completed Microsoft Cloud Computing & Azure training (with CloudThat) and earned National-Level 2nd Rank recognition for the ServiceHub project at Gardi Vidyapith, Rajkot."
  ],

  // Key Information Cards
  infoCards: [
    {
      id: "education",
      label: "Education",
      value: "Diploma in IT",
      subtitle: "Government Polytechnic, Rajkot",
      icon: "GraduationCap",
      accent: "cyan"
    },
    {
      id: "academic-status",
      label: "Academic Status",
      value: "Third Year (CGPA: 7.50)",
      subtitle: "Expected Graduation: 2027",
      icon: "Calendar",
      accent: "purple"
    },
    {
      id: "location",
      label: "Location & Languages",
      value: "Jamnagar, Gujarat",
      subtitle: "English, Hindi, Gujarati",
      icon: "MapPin",
      accent: "pink"
    },
    {
      id: "availability",
      label: "Availability",
      value: "Available for Internships",
      subtitle: "Software Dev & IT Roles",
      icon: "Sparkles",
      accent: "emerald"
    }
  ],

  // Status & Availability badge
  availability: {
    status: "Available for Internships",
    isActivelyLooking: true,
    workPreferences: ["Remote", "Hybrid", "On-site"]
  },

  // Social & External Links (From Resume)
  socialLinks: {
    github: {
      url: "https://github.com/dhairyachandra679",
      display: "github.com/dhairyachandra679",
      isConfigured: true
    },
    linkedin: {
      url: "https://www.linkedin.com/in/dhairya-chandra-371820352/",
      display: "linkedin.com/in/dhairya-chandra-371820352",
      isConfigured: true
    },
    email: {
      address: "dhairyachandra9@gmail.com",
      isConfigured: true
    },
    phone: {
      number: "7984827627",
      display: "7984827627"
    }
  },

  // Resume configuration (Actual uploaded PDF in public/resume.pdf)
  resume: {
    fileName: "Dhairya_Chandra_Resume.pdf",
    filePath: "/resume.pdf",
    isAvailable: true
  },

  // Telemetry for Hero Profile Card
  telemetry: [
    { label: "CGPA", value: "7.50" },
    { label: "Expected Grad", value: "2027" },
    { label: "Year", value: "3rd Year" },
    { label: "Status", value: "Available" }
  ]
};
