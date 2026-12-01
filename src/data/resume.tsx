import { Icons } from "@/components/icons";
import {
  FolderKanban,
  HomeIcon,
  Laptop2Icon,
  NotebookIcon,
} from "lucide-react";

export const DATA = {
  name: "Panashe Mapika",
  initials: "PM",
  url: "https://panashemapika.co.zw",
  description:
    "I'm a software developer with a passion for building products that solve real-world problems and I like to have fun while doing it.",
  summary:
    "Innovative Software Developer with 7 years of experience, adept at thriving in dynamic and challenging environments to deliver cutting-edge software solutions. Skilled in designing, building, and developing software across various industries, with a strong focus on efficiency and precision. A collaborative team player dedicated to driving projects to successful completion, ensuring both speed and accuracy in achieving objectives.",
  avatarUrl: "/me.webp",
  skills: [
    "React",
    "React Native",
    "Next.js",
    "Typescript",
    "Python",
    "PHP",
    "Javascript",
    "Postgres",
    "MySQL",
    "MongoDB",
    "Convex",
    "Redis",
    "Docker",
    "Laravel",
    "FastAPI",
    "NestJS",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/projects", icon: FolderKanban, label: "Projects" },
  ],
  contact: {
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/panda-zw",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/panashe-mapika/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/panashemapika?s=21",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:hello@panashemapika.co.zw",
        icon: Icons.email,

        navbar: true,
      },
    },
  },

  work: [
    {
      company: "ICL Digital",
      href: "https://icldigital.com",
      badges: [],
      location: "Remote",
      title: "Software Developer",
      logoUrl: "/icldigital.svg",
      start: "April 2025",
      end: "Present",
      description:
        "Developed and maintained internal and client-facing software systems, contributing to backend services and user interfaces. Implemented features, fixed defects, and improved performance and reliability while working closely with other developers and stakeholders to meet functional requirements.",
    },
    {
      company: "Staxo Group",
      href: "https://staxo.com",
      badges: [],
      location: "Remote",
      title: "Software Engineer",
      logoUrl: "/staxo-logo.webp",
      start: "October 2021",
      end: "March 2025",
      description:
        "Led the end-to-end development of enterprise web applications, ensuring successful deployment and seamless user experience across platforms. Collaborated with cross-functional teams to implement features like investment management tools and document manipulation, driving innovation and teamwork. Streamlined workflows and automated processes, reducing development time by 20% and boosting team productivity.",
    },
    {
      company: "Digitalkrapht",
      badges: [],
      href: "https://digitalkrapht.com",
      location: "Harare, Zimbabwe",
      title: "Software Engineer",
      logoUrl: "/digitalkrapht-logo.webp",
      start: "January 2020",
      end: "September 2021",
      description:
        "Orchestrated large-scale software deployments from design to feature implementation, ensuring seamless integration. Led prototyping and testing efforts, delivering high-quality code on time. Enhanced system performance by optimizing and refactoring code, resulting in a 25% increase in processing speed.",
    },
    {
      company: "African Century Limited",
      href: "https://www.africancentury.co.zw/",
      badges: [],
      location: "Harare, Zimbabwe",
      title: "Systems Developer",
      logoUrl: "/acl-logo.webp",
      start: "April 2019",
      end: "January 2020",
      description:
        "Coordinated the development and deployment of software updates and bug fixes, achieving timely and successful releases. Implemented automation systems that boosted process efficiency by 70% and reduced manual workload. Collaborated with stakeholders to align development with business goals, ensuring project success and high stakeholder satisfaction.",
    },
    {
      company: "23rd Century Limited",
      href: "https://ttcsglobal.com/",
      badges: [],
      location: "Harare, Zimbabwe",
      title: "Software Developer",
      logoUrl: "/ttcs-logo.webp",
      start: "September 2018",
      end: "March 2019",
      description:
        "Designed and maintained reusable code for distributed cloud environments, ensuring system reliability and scalability. Collaborated with a diverse team to implement effective solutions while integrating new technologies to enhance project outcomes. Optimized code to improve system stability, achieving a 15% increase in uptime by refactoring legacy code and reducing downtime incidents.",
    },
    {
      company: "Ministry of Information Communication Technology",
      href: "https://www.ictministry.gov.zw/",
      badges: [],
      location: "Harare, Zimbabwe",
      title: "Junior Software Developer",
      logoUrl: "/ministry-ict-logo.webp",
      start: "January 2018",
      end: "April 2018",
      description:
        "Contributed to business acquisition by designing customized solutions for proposals, enhancing client engagement. Gained hands-on experience across the software development life cycle, building a solid foundation in development practices. Collaborated with senior developers to troubleshoot technical issues, reducing resolution time by 30% through efficient debugging and continuous learning.",
    },
  ],
  education: [
    {
      school: "University of Zimbabwe",
      href: "https://uz.ac.zw",
      degree: "Bachelor's Degree of Computer Science (BSc)",
      logoUrl: "/uz-logo.webp",
      start: "2014",
      end: "2018",
    },
    {
      school: "Treehouse",
      href: "https://teamtreehouse.com",
      degree: "Python Development",
      logoUrl: "/team-treehouse-logo.webp",
      start: "2017",
      end: "2017",
    },
    {
      school: "Treehouse",
      href: "https://teamtreehouse.com",
      degree: "PHP Development",
      logoUrl: "/team-treehouse-logo.webp",
      start: "2017",
      end: "2017",
    },
  ],
  certifications: [
    {
      name: "GitHub Foundations",
      issuer: "GitHub",
      href: "https://resources.github.com/learn/certifications/",
      logoUrl: "/github-logo.svg",
      date: "October 2024",
    },
  ],
  projects: [
    {
      title: "263Claims",
      href: "https://263claims.co.zw",
      dates: "November 2026 - Present",
      active: true,
      description:
        "A motor claims platform for Zimbabwean insurers. Claims are lodged on WhatsApp, checked with AI, and repairers are paid from one place, with every step on record.",
      technologies: [
        "Next.js",
        "Typescript",
        "NestJS",
        "MySQL",
        "Redis",
        "Claude AI",
      ],
      links: [
        {
          type: "Website",
          href: "https://263claims.co.zw",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/263claims.jpg",
      video: "",
    },
    {
      title: "Herdman",
      href: "https://herdman.co.zw",
      dates: "September 2026 - Present",
      active: true,
      description:
        "Livestock records for Southern African farms. Capture data at the crush pen with no signal, keep a tamper-proof history, and report from the office.",
      technologies: [
        "Next.js",
        "Typescript",
        "NestJS",
        "Postgres",
        "Redis",
        "React Native",
      ],
      links: [
        {
          type: "Website",
          href: "https://herdman.co.zw",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/herdman.jpg",
      video: "",
    },
    {
      title: "OonoBox",
      href: "https://oonobox.co.zw",
      dates: "May 2026 - Present",
      active: true,
      description:
        "A shared inbox for growing teams. WhatsApp, Instagram, Messenger, email and website live chat, all in one place.",
      technologies: [
        "Next.js",
        "Typescript",
        "NestJS",
        "Postgres",
        "Redis",
        "Websockets",
        "React Native",
      ],
      links: [
        {
          type: "Website",
          href: "https://oonobox.co.zw",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Docs",
          href: "https://docs.oonobox.co.zw",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "iOS",
          href: "https://apps.apple.com/zw/app/oonobox/id6773485947",
          icon: <Icons.apple className="size-3" />,
        },
      ],
      image: "/projects/oonobox.jpg",
      video: "",
    },
    {
      title: "Koonda",
      href: "https://koonda.co.zw",
      dates: "November 2025 - Present",
      active: true,
      description:
        "A tender response platform for bid teams. Discover public-sector and corporate tenders, draft responses with AI, and manage compliance and submissions in one place.",
      technologies: [
        "Next.js",
        "Typescript",
        "NestJS",
        "Postgres",
        "Redis",
        "OpenAI",
      ],
      links: [
        {
          type: "Website",
          href: "https://koonda.co.zw",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/koonda.jpg",
      video: "",
    },
    {
      title: "Yosub App",
      href: "https://yosub.app",
      dates: "November 2025 - Present",
      active: true,
      description:
        "A subscription management mobile app that simplifies tracking and managing all your subscriptions in one place, helping you stay organized and avoid unexpected charges.",
      technologies: [
        "React",
        "Typescript",
        "Supabase",
        "React Native",
      ],
      links: [
        {
          type: "Website",
          href: "https://yosub.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Android",
          href: "https://play.google.com/store/apps/details?id=app.yosub",
          icon: <Icons.android className="size-3" />,
        },
        {
          type: "iOS",
          href: "https://apps.apple.com/us/app/yosub/id6756374410",
          icon: <Icons.apple className="size-3" />,
        }
      ],
      image: "",
      video: "https://oono.eu-central-1.linodeobjects.com/portfolio/yosub-video.mp4",
    },
    {
      title: "Soko Market",
      href: "https://soko.co.zw",
      dates: "September 2025 - Present",
      active: true,
      description: 
        "Zimbabwe's premier online marketplace where communities come together to buy, sell, and discover unique items through auctions and free listings",
      technologies: [
        "Next.js",
        "Typescript",
        "MySQL",
        "NestJS",
        "React Native",
      ],
      links: [
        {
          type: "Website",
          href: "https://soko.co.zw",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Android",
          href: "https://play.google.com/store/apps/details?id=com.panashemapika.soko",
          icon: <Icons.android className="size-3" />,
        },
        {
          type: "iOS",
          href: "https://apps.apple.com/us/app/soko-auctions-free-finds/id6752624441",
          icon: <Icons.apple className="size-3" />,
        }
      ],
      image: "",
      video: "https://oono.eu-central-1.linodeobjects.com/portfolio%2Fsoko-video.mp4",
    },
    // {
    //   title: "FixMyCV",
    //   href: "https://fixmycv.app",
    //   dates: "January 2025",
    //   active: true,
    //   description:
    //     "Ai-Powered CV and Cover letter tailoring platform that helps job seekers create a professional CV and Cover letter in minutes. The platform uses AI to analyze job descriptions and tailor CVs to match the job requirements.",
    //   technologies: [
    //     "Next.js",
    //     "Typescript",
    //     "Postgres",
    //     "Websockets",
    //     "TailwindCSS",
    //     "Stripe",
    //     "Shadcn UI",
    //     "FastAPI",
    //     "Python",
    //   ],
    //   links: [
    //     {
    //       type: "Website",
    //       href: "https://fixmycv.app",
    //       icon: <Icons.globe className="size-3" />,
    //     },
    //   ],
    //   image: "",
    //   video:
    //     "https://oono.eu-central-1.linodeobjects.com/fixmycv.app/FixMyCV - AI-Powered CV and Cover Letter Tailoring.mp4",
    // },
    // {
    //   title: "Oono Events",
    //   href: "https://oono.co.zw",
    //   dates: "January 2024 - June 2024",
    //   active: true,
    //   description:
    //     "Developed an event management solution to streamline event organization with features like offline ticketing, addressing payment gateway limitations in regions with infrastructure challenges.",
    //   technologies: [
    //     "Next.js",
    //     "Typescript",
    //     "MongoDB",
    //     "FastAPI",
    //     "Python",
    //     "Redis",
    //     "TailwindCSS",
    //     "Stripe",
    //     "Shadcn UI",
    //   ],
    //   links: [
    //     {
    //       type: "Website",
    //       href: "https://oono.co.zw",
    //       icon: <Icons.globe className="size-3" />,
    //     },
    //   ],
    //   image: "",
    //   video:
    //     "https://oono.eu-central-1.linodeobjects.com/portfolio/oono-events-video.mp4",
    // },
    // {
    //   title: "Oono Cloud",
    //   href: "https://app.oono.cloud",
    //   dates: "May 2024 - March 2025",
    //   active: true,
    //   description:
    //     "A platform designed for easy file organization and access, featuring real-time updates and secure access from anywhere. Simplifies digital workflows for users across various environments.",
    //   technologies: [
    //     "Next.js",
    //     "Typescript",
    //     "Convex",
    //     "TailwindCSS",
    //     "Stripe",
    //     "Shadcn UI",
    //   ],
    //   links: [
    //     {
    //       type: "Website",
    //       href: "https://app.oono.cloud",
    //       icon: <Icons.globe className="size-3" />,
    //     },
    //   ],
    //   image: "",
    //   video: "https://oono.eu-central-1.linodeobjects.com/portfolio/oono-cloud-video.mp4",
    // },
    // {
    //   title: "Kidsalert",
    //   href: "https://kidsalert.co.zw",
    //   dates: "April 2023 - March 2024",
    //   active: true,
    //   description:
    //     "A platform that empowers communities to monitor and protect children using facial recognition and rapid response to risks involving missing or vulnerable kids, ensuring their safety through collaborative efforts",
    //   technologies: [
    //     "React",
    //     "React Native",
    //     "Typescript",
    //     "MySQL",
    //     "FastAPI",
    //     "Python",
    //     "Docker",
    //     "Bootstrap",
    //   ],
    //   links: [
    //     {
    //       type: "Website",
    //       href: "https://kidsalert.co.zw",
    //       icon: <Icons.globe className="size-3" />,
    //     },
    //     {
    //       type: "Android",
    //       href: "https://play.google.com/store/apps/details?id=com.digitalkrapht.kidsalert&pcampaignid=web_share",
    //       icon: <Icons.android className="size-3" />,
    //     },
    //     {
    //       type: "iOS",
    //       href: "https://apps.apple.com/zw/app/kidsalert/id6742197544",
    //       icon: <Icons.apple className="size-3" />,
    //     },
    //   ],
    //   image: "",
    //   video:
    //     "https://oono.eu-central-1.linodeobjects.com/portfolio/kidsalert-video.mp4",
    // },
  ],
  other_projects: [
    {
      title: "263Claims",
      dates: "November 2026",
      location: "",
      description:
        "A motor claims platform for Zimbabwean insurers. Claims are lodged on WhatsApp, checked with AI, and repairers are paid from one place, with every step on record.",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://263claims.co.zw",
        },
      ],
    },
    {
      title: "Herdman",
      dates: "September 2026",
      location: "",
      description:
        "Livestock records for Southern African farms. Capture data at the crush pen with no signal, keep a tamper-proof history, and report from the office.",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://herdman.co.zw",
        },
      ],
    },
    {
      title: "FireAlert",
      dates: "July 2026",
      location: "",
      description:
        "An early warning system for fires near plantation sites. It ingests satellite fire detections, matches them against registered sites, and alerts the right people.",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://firealert.co.zw",
        },
      ],
    },
    {
      title: "OonoBox",
      dates: "May 2026",
      location: "",
      description:
        "A shared inbox for growing teams. WhatsApp, Instagram, Messenger, email and website live chat, all in one place.",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://oonobox.co.zw",
        },
        {
          title: "Docs",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://docs.oonobox.co.zw",
        },
        {
          title: "iOS",
          icon: <Icons.apple className="h-4 w-4" />,
          href: "https://apps.apple.com/zw/app/oonobox/id6773485947",
        },
      ],
    },
    {
      title: "Koonda",
      dates: "November 2025",
      location: "",
      description:
        "A tender response platform for bid teams. Discover public-sector and corporate tenders, draft responses with AI, and manage compliance and submissions in one place.",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://koonda.co.zw",
        },
      ],
    },
    {
      title: "Yosub App",
      dates: "November 2025",
      location: "",
      description:
        "A subscription management mobile app that simplifies tracking and managing all your subscriptions in one place, helping you stay organized and avoid unexpected charges.",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://yosub.app",
        },
        {
          title: "Android",
          icon: <Icons.android className="h-4 w-4" />,
          href: "https://play.google.com/store/apps/details?id=app.yosub",
        },
        {
          title: "iOS",
          icon: <Icons.apple className="h-4 w-4" />,
          href: "https://apps.apple.com/us/app/yosub/id6756374410",
        }
      ],
    },
    {
      title: "Soko Market",
      dates: "September 2025",
      location: "",
      description:
        "Zimbabwe's premier online marketplace where communities come together to buy, sell, and discover unique items through auctions and free listings",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://soko.co.zw",
        },
        {
          title: "Android",
          icon: <Icons.android className="h-4 w-4" />,
          href: "https://play.google.com/store/apps/details?id=com.panashemapika.soko",
        },
        {
          title: "iOS",
          icon: <Icons.apple className="h-4 w-4" />,
          href: "https://apps.apple.com/us/app/soko-auctions-free-finds/id6752624441",
        }
      ],
    },
    {
      title: "FixMyCV",
      dates: "January 2025",
      location: "",
      description:
        "Ai-Powered CV and Cover letter tailoring platform that helps job seekers create a professional CV and Cover letter in minutes. The platform uses AI to analyze job descriptions and tailor CVs to match the job requirements.",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://fixmycv.app",
        },
      ],
    },
    {
      title: "Oono Events",
      dates: "January 2024 - Present",
      location: "",
      description:
        "Developed an event management solution to streamline event organization with features like offline ticketing, addressing payment gateway limitations in regions with infrastructure challenges.",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://oono.co.zw",
        },
      ],
    },
    {
      title: "Oono Cloud",
      dates: "May 2024 - Present",
      location: "",
      description:
        "A platform designed for easy file organization and access, featuring real-time updates and secure access from anywhere. Simplifies digital workflows for users across various environments.",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://app.oono.cloud",
        },
      ],
    },
    {
      title: "Oono Chat",
      dates: "July 2024 - July 2024",
      location: "",
      description:
        "A secure chat application with end-to-end encryption, real-time updates, and support for audio and video calls, enabling efficient and protected communication",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://oono-chat.vercel.app/chats",
        },
      ],
    },
    {
      title: "URL Shortener",
      dates: "July 2024 - July 2024",
      location: "",
      description:
        "Developed a URL shortener that allows users to create custom short links for easy sharing and tracking of links. This was mostly for personal use and for my own projects. This only took a few hours to build and deploy.",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://shortie-six.vercel.app/",
        },
      ],
    },
    {
      title: "Kidsalert",
      dates: "April 2023 - March 2024",
      location: "",
      description:
        "A platform that empowers communities to monitor and protect children using facial recognition and rapid response to risks involving missing or vulnerable kids, ensuring their safety through collaborative efforts",
      links: [
        {
          title: "Website",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://kidsalert.co.zw",
        },
        {
          title: "Android",
          icon: <Icons.android className="h-4 w-4" />,
          href: "https://play.google.com/store/apps/details?id=com.digitalkrapht.kidsalert&pcampaignid=web_share",
        },
        {
          title: "iOS",
          icon: <Icons.apple className="h-4 w-4" />,
          href: "https://apps.apple.com/zw/app/kidsalert/id6742197544",
        }
      ],
    },
  ],
} as const;
