export type ResumePeriod = {
  /** ISO date string, e.g. "2020-01-01" */
  START_DATE: string;
  /** ISO date string — an empty string means "Present" */
  END_DATE: string;
  COMPANY?: string;
  POSITION?: string;
  SCHOOL?: string;
  DEGREE?: string;
  DESCRIPTION: string[];
};

export type ResumeProject = {
  NAME: string;
  DESCRIPTION: string;
  TAGS: string[];
};

export type ResumeSection = {
  TITLE: string;
  CONTENT?: string;
  PERIODS?: ResumePeriod[];
  PROJECTS?: ResumeProject[];
  ITEMS?: string[];
};

export const RESUME_DATA: {
  PERSONAL_INFO: {
    name: string;
    avatar: string;
    role: string;
    phone: string;
    email: string;
    linkedin: string;
    github: string;
  };
  SKILLS: string[];
  SECTIONS: ResumeSection[];
} = {
  PERSONAL_INFO: {
    name: "John Doe",
    avatar: "",
    role: "Full-Stack Software Engineer",
    phone: "+1 234 567 890",
    email: "john.doe@example.com",
    linkedin: "https://www.linkedin.com/in/john-doe",
    github: "https://github.com/john-doe",
  },
  SKILLS: ["TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS", "PostgreSQL"],
  SECTIONS: [
    {
      TITLE: "Summary",
      CONTENT:
        "Full-stack engineer with 6+ years of experience building web products end to end — from pixel-perfect interfaces to resilient backend services. I care deeply about performance, clean architecture, and thoughtful developer experience.",
    },
    {
      TITLE: "Working Experience",
      PERIODS: [
        {
          START_DATE: "2022-01-01",
          END_DATE: "",
          COMPANY: "Company 1",
          POSITION: "Senior Software Engineer",
          DESCRIPTION: [
            "Led the migration of a legacy dashboard to Next.js, cutting first-load time by 40%.",
            "Designed a component system adopted across 4 product teams.",
            "Mentored 3 junior engineers through structured code reviews.",
          ],
        },
        {
          START_DATE: "2020-01-01",
          END_DATE: "2022-01-01",
          COMPANY: "Company 2",
          POSITION: "Software Engineer",
          DESCRIPTION: [
            "Built real-time collaboration features used by 50k+ monthly users.",
            "Introduced end-to-end testing, cutting regressions by half.",
          ],
        },
      ],
    },
    {
      TITLE: "Education",
      PERIODS: [
        {
          START_DATE: "2016-09-01",
          END_DATE: "2020-06-01",
          SCHOOL: "State University",
          DEGREE: "B.S. Computer Science",
          DESCRIPTION: ["Graduated with honors · Focus on distributed systems and HCI."],
        },
      ],
    },
    {
      TITLE: "Projects",
      PROJECTS: [
        {
          NAME: "Aurora Portfolio",
          DESCRIPTION: "This site — a personal portfolio with a generative gradient design system.",
          TAGS: ["Next.js", "Tailwind CSS", "React"],
        },
        {
          NAME: "Pulse Chat",
          DESCRIPTION: "Realtime chat app with rooms, typing indicators, and end-to-end encryption.",
          TAGS: ["Node.js", "WebSocket", "Redis"],
        },
      ],
    },
    {
      TITLE: "Skills",
      ITEMS: [
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "Tailwind CSS",
        "PostgreSQL",
        "GraphQL",
        "Docker",
        "AWS",
        "Figma",
      ],
    },
  ],
};
