/* =====================================================================
   SITE CONTENT: edit this file to update the website.
   ---------------------------------------------------------------------
   Two modes: `engineer` (Ifana as an engineer) and `teacher`
   (Ifana as a teacher). The site always opens in engineer mode;
   ?mode=teacher in a shared link opens teacher mode instead.

   Photos (optional): add to any experience or project
     photos: shots('nobu', ['Caption one', 'Caption two'])
   then put the images at assets/photos/nobu/01.jpg, 02.jpg ...
   A documentation gallery and lightbox appear automatically.
   ===================================================================== */

// eslint-disable-next-line no-unused-vars
const shots = (folder, captions) =>
  captions.map((caption, i) => ({
    src: `assets/photos/${folder}/${String(i + 1).padStart(2, '0')}.jpg`,
    caption,
  }));

window.SITE = {
  person: {
    name: 'Ifana Andriansyah',
    email: 'ifana.andri@gmail.com',
    location: 'Serang, Banten, Indonesia',
    // Fill these in; empty links are hidden.
    links: [
      { label: 'LinkedIn', href: '' },
      { label: 'GitHub', href: '' },
      { label: 'YouTube', href: '' },
      { label: 'Instagram', href: '' },
    ],
  },

  modes: {
    /* ------------------------------------------------------------- */
    engineer: {
      label: 'Engineer',
      title: 'The Engineer',
      // Hero photos for this mode (4:5). More than one crossfades automatically.
      // The browser cannot list a folder: a new photo in assets/img/ shows only once it is added here.
      portraits: [
        { src: 'assets/img/engineer-1.jpg', alt: 'Ifana presenting at a laptop during a talk' },
        { src: 'assets/img/engineer-2.jpg', alt: 'Ifana at the untukmu.ai launch event, The Future of Gifting' },
        { src: 'assets/img/engineer-3.jpg', pos: '50% 60%', alt: 'Ifana at the AI Blockchain Center Indonesia launch, 2025' },
        { src: 'assets/img/engineer-4.jpg', alt: 'Ifana pairing with a teammate on a laptop at the untukmu.ai office' },
      ],
      badge: 'Fullstack · frontend focused',
      text: {
        docTitle: 'Ifana Andriansyah · Fullstack Engineer',
        navRole: 'Fullstack Engineer',
        navWork: 'Work',
        exploreWord: 'work',
        status: 'Currently working on a project with Nobu Bank',
        role: 'Fullstack Engineer, frontend focused',
        lede: 'I design and build web products people rely on, from a Web3 identity platform used by more than 6 million people, to a crypto exchange, and now a bank.',
        tagTop: 'Currently with',
        tagMain: 'Nobu Bank',
        contactTitle: 'Have a product in mind? <em>Let’s build it, end to end.</em>',
      },
      headline: 'Interfaces people trust with <em>money, identity and data.</em>',
      intro:
        'Five years shipping production web apps across fintech, crypto, Web3 and AI, from an internal asset inventory at Tokocrypto, to a decentralized identity platform that grew past 6 million users, to my current project with Nobu Bank.',
      stats: [
        { value: 6, suffix: 'M+', label: 'users on the Web3 platform I built at Foru AI' },
        { value: 5, suffix: '+', label: 'years shipping production web applications' },
        { value: 4, suffix: '', label: 'companies: agency, crypto exchange, blockchain & AI startup, and bank' },
      ],
      labels: {
        experience: 'Experience',
        experienceNote: 'Newest first. Open any role to see the details.',
        projects: 'Selected projects',
        projectsNote: 'Builds outside the day job, or ones that deserve a closer look.',
        toolkit: 'Toolkit',
        toolkitNote: 'What I reach for, grouped by layer.',
        highlights: 'Recognition',
        highlightsNote: 'Competitions and hackathons.',
      },
      cta: {
        title: 'Meet the engineer.',
        text: 'Fintech, Web3 and AI products, built end to end over five years of shipping.',
        button: 'See Ifana as an engineer',
      },
      marquee: ['Next.js', 'React', 'TypeScript', 'Go', 'Astro', 'Tailwind CSS', 'wagmi · viem', 'PostgreSQL', 'Docker', 'Laravel'],
      experiences: [
        {
          id: 'nobu',
          org: 'Nobu Bank',
          role: 'Fullstack Engineer (Frontend Focused)',
          type: 'On-site',
          location: 'Karawaci, Banten',
          period: 'Since Nov 2026',
          current: true,
          summary: 'Working on an internal project for the bank. Details stay private, as they should at a bank.',
          points: [
            'Building the frontend with Next.js and TypeScript, together with the backend services in Go.',
            'Working closely with the bank’s internal teams to turn their requirements into product features.',
            'Building reusable, responsive components for data-heavy views.',
          ],
          stack: ['Next.js', 'React', 'TypeScript', 'Go', 'PostgreSQL', 'Redis', 'Docker'],
        },
        {
          id: 'foru',
          org: 'Foru AI',
          alias: 'Known in Indonesia as untukmu.ai, founded by Tokocrypto’s founder.',
          role: 'Frontend Engineer',
          type: 'Full-time · Remote',
          location: 'Singapore',
          period: 'Sep 2023 to Jul 2026',
          summary:
            'Three years at a Blockchain × AI startup, building a decentralized identity platform from scratch that scaled past 6 million users.',
          points: [
            'Built the platform from zero: Decentralized Identity (DID), on-chain badges and social media analysis, scaling to 6M+ users.',
            'Shipped AI-powered experiences, including LLM features, recommendation systems and social media intelligence, inside interactive interfaces.',
            'Integrated Web3 wallets and smart contracts: wallet connection flows, on-chain transactions and signature-based authentication.',
            'Developed a Telegram Mini App ecosystem, a bot plus a Web3 frontend, with gamification, social tasks and on-chain features.',
            'Owned live projects in production, covering deployment, server maintenance and monitoring.',
          ],
          stack: ['Next.js', 'React', 'Vite', 'Astro', 'TypeScript', 'Tailwind CSS', 'wagmi', 'viem', 'ethers.js', 'WalletConnect', 'Vercel'],
          photos: shots('foru', [
            'Pairing with a teammate at the untukmu.ai office',
            'Working through a build with the team',
            'Team working session',
            'Team session, The Chain Reaction',
            'untukmu.ai launch event, The Future of Gifting',
            'At the AI Blockchain Center Indonesia launch, 2025',
          ]),
        },
        {
          id: 'tokocrypto',
          org: 'Tokocrypto',
          alias: 'Joined in my 6th semester of university.',
          role: 'Frontend Engineer',
          type: 'Full-time · Remote',
          location: 'Jakarta',
          period: 'Feb 2022 to Aug 2022',
          summary:
            'Frontend work at a crypto exchange while still at university, covering internal tooling and the public face of the product.',
          points: [
            'Managed frontend development of an internal Asset Management Inventory platform for Tokocrypto’s assets.',
            'Improved the landing page and public-facing pages for performance, usability and user experience.',
            'Translated design specs into responsive, reusable interfaces with React, Next.js, SCSS, Bootstrap and Material UI.',
            'Collaborated with product, design, backend and QA to ship features on schedule.',
          ],
          stack: ['React', 'Next.js', 'TypeScript', 'SCSS', 'Bootstrap', 'Material UI', 'Swagger'],
          photos: shots('tokocrypto', ['With the frontend engineering team at the Tokocrypto office']),
        },
        {
          id: 'citiasia',
          org: 'PT Citiasia Internasional',
          alias: 'My first industry role, in my 5th semester.',
          role: 'Fullstack Engineer',
          type: 'Internship',
          location: 'Jakarta',
          period: 'Aug 2021 to Feb 2022',
          summary: 'Owning client websites end to end, from the database to the UI.',
          points: [
            'Managed end-to-end web development of client sites across frontend and server side.',
            'Built Blanjaloka, a one-stop e-commerce portal for traditional markets, and an online survey form system.',
            'Worked alongside project managers, UI/UX designers and system analysts to deliver smoothly.',
          ],
          stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'jQuery', 'Bootstrap'],
        },
      ],
      projects: [
        {
          id: 'fan-academia',
          name: 'Fan-Academia',
          year: '2023',
          kind: 'E-learning platform',
          desc: 'My own LMS, built fullstack: a Next.js frontend over a Laravel REST API documented with Postman and Swagger.',
          stack: ['Next.js', 'Laravel', 'MySQL', 'REST API'],
          link: '',
        },
        {
          id: 'surveyasia',
          name: 'SurveyAsia',
          year: '2023',
          kind: 'Survey management',
          desc: 'Admin dashboard for sales and account upgrades, question bank API integration and a Midtrans payment gateway.',
          stack: ['Laravel', 'JavaScript', 'Chart.js', 'Midtrans'],
          link: '',
        },
        {
          id: 'blanjaloka',
          name: 'Blanjaloka',
          year: '2021',
          kind: 'Market e-commerce',
          desc: 'A one-stop online portal bringing traditional market vendors online, built during my Citiasia internship.',
          stack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
          link: '',
        },
      ],
      toolkit: [
        { group: 'Frontend', items: ['React', 'Next.js', 'Astro', 'Vite', 'Redux', 'Framer Motion', 'Tailwind CSS', 'shadcn/ui', 'SCSS', 'Material UI'] },
        { group: 'Backend & data', items: ['Go', 'Laravel', 'NestJS', 'CodeIgniter', 'REST API', 'PostgreSQL', 'MySQL', 'Redis'] },
        { group: 'Web3', items: ['wagmi', 'viem', 'ethers.js', 'web3.js', 'WalletConnect', 'RainbowKit', 'MetaMask', 'Smart contracts & DID'] },
        { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Go', 'PHP', 'Python', 'Java', 'C / C++', 'SQL'] },
        { group: 'DevOps & tools', items: ['Git', 'Docker', 'Vercel', 'DigitalOcean', 'Google Cloud', 'Swagger', 'Postman', 'Jira'] },
        { group: 'Design', items: ['Figma', 'Photoshop', 'Premiere'] },
      ],
      highlights: [
        { year: '2020', title: 'Hackathon Build on Indonesia', detail: 'Amazon Web Services (AWS)', role: 'Finalist' },
        { year: '2021', title: 'GEMASTIK XIV', detail: 'Programming', role: 'Participant' },
        { year: '', title: 'Shopee Code League', detail: 'Programming', role: 'Participant' },
        { year: 'High school', title: 'Olimpiade Sains Nasional', detail: 'Informatics', role: 'Competitor' },
      ],
    },

    /* ------------------------------------------------------------- */
    teacher: {
      label: 'Teacher',
      title: 'The Teacher',
      portraits: [
        { src: 'assets/img/teacher-1.jpg', alt: 'Ifana with a Kodingnext coding class at GIS Kramatwatu, everyone giving a thumbs up' },
        { src: 'assets/img/teacher-2.jpg', pos: '100% 50%', alt: 'Ifana with Kodingnext students in front of the whiteboard at GIS Kramatwatu' },
        { src: 'assets/img/teacher-3.jpg', pos: '64% 50%', alt: 'Ifana with arms wide open and a group of GIS Kramatwatu students giving thumbs up, November 2026' },
      ],
      badge: 'Coding teacher · olympiad mentor',
      text: {
        docTitle: 'Ifana Andriansyah · Coding Teacher & Mentor',
        navRole: 'Coding Teacher & Mentor',
        navWork: 'Teaching',
        exploreWord: 'teaching',
        status: 'Coding teacher · olympiad informatics mentor',
        role: 'Coding teacher & olympiad mentor',
        lede: 'I teach coding by building things, from Scratch and Roblox for kids to graph algorithms and dynamic programming for olympiad teams.',
        tagTop: 'Most recently',
        tagMain: 'Kodingnext',
        contactTitle: 'Need a class, a workshop, <em>or a mentor?</em>',
      },
      headline: 'Making computational thinking <em>click.</em>',
      intro:
        'Alongside engineering I’ve kept one foot in the classroom since university: coaching olympiad informatics teams at two Serang high schools, teaching informatics in Bandung, leading advanced coding classes at Kodingnext, and sharing tutorials through YouTube and my own LMS, Fan-Academia.',
      stats: [
        { value: 5, suffix: '+', label: 'years teaching and mentoring, since 2021' },
        { value: 6, suffix: '', label: 'schools and programs I’ve taught in' },
        { value: 2, suffix: '', label: 'olympiad informatics teams coached' },
      ],
      labels: {
        experience: 'Teaching experience',
        experienceNote: 'Newest first. Open any role to see the details.',
        projects: 'Platforms & content',
        projectsNote: 'Where my teaching lives outside the classroom.',
        toolkit: 'What I teach',
        toolkitNote: 'Subjects and tools, from a first block of code to olympiad level.',
        highlights: 'Talks & highlights',
        highlightsNote: 'Judging, seminars, bootcamps, and where it all started.',
      },
      cta: {
        title: 'Meet the teacher.',
        text: 'Olympiad coaching, coding classes for kids and teens, and talks on AI in education.',
        button: 'See Ifana as a teacher',
      },
      marquee: ['Python', 'Scratch', 'Roblox Studio', 'Minecraft Education', 'Arduino', 'C++', 'Dynamic Programming', 'Graph Algorithms', 'Google Colab'],
      experiences: [
        {
          id: 'kodingnext',
          org: 'Kodingnext',
          role: 'Advanced Coding Teacher',
          type: 'Contract',
          location: 'Serang, Banten',
          period: 'Aug 2026 to Nov 2026',
          summary:
            'Taught coding and computational thinking to children and teenagers across six learning tracks, and took the program into an international school.',
          points: [
            'Taught modules spanning Scratch, Python, Roblox, Minecraft, mobile app development and IoT with Arduino.',
            'Guided students building games in Roblox Studio (Lua), worlds in Minecraft Education and physical projects with sensors, LEDs and motors.',
            'Ran the coding extracurricular at GIS Kramatwatu, an international school, with project-based lessons matched to age and skill.',
            'Taught a data analysis bootcamp covering data cleaning, analysis and visualization with Python and Excel, through case studies in Google Colab.',
            'Spoke at two seminars, “AI for Teachers” and “Welcome to the AI Era!”, on practical ways to adopt AI.',
            'Served as a judge for the International Environmental Coding Competition (IECC) 2026.',
          ],
          stack: ['Python', 'Roblox Studio (Lua)', 'Minecraft Education', 'Arduino', 'Scratch', 'Excel', 'Google Colab', 'Thunkable', 'MIT App Inventor'],
          photos: shots('kodingnext', [
            'Coding a maze in Minecraft Education with Python',
            'Scripting a Roblox game in Lua',
            'Students writing code side by side',
            'Building a Python desktop app',
            'A quick class selfie mid-lesson',
            'The coding extracurricular at GIS Kramatwatu',
            'With the GIS Kramatwatu class after a lesson',
          ]),
        },
        {
          id: 'sman1',
          org: 'SMAN 1 Kota Serang',
          role: 'Olympiad in Informatics Mentor',
          type: 'Part-time',
          location: 'Serang, Banten',
          period: 'Jun 2026 to Jul 2026',
          summary: 'Intensive OSN Informatics training for the school’s olympiad team.',
          points: [
            'Delivered intensive training on brute force, greedy, graph algorithms, minimum spanning trees, dynamic programming and more.',
            'Ran live coding sessions working through olympiad-level problem solving techniques.',
            'Wrote and reviewed olympiad-style practice problems aligned with the OSN Informatics curriculum.',
          ],
          stack: ['C++', 'Algorithms', 'Data structures', 'Competitive programming'],
          photos: shots('sman1', ['Working through problems with the olympiad team', 'Official attendance sheet listing me as the OSN Informatics trainer, July 2026']),
        },
        {
          id: 'smkbpi',
          org: 'SMK BPI Bandung',
          role: 'Informatics Teacher',
          type: 'Part-time',
          location: 'Bandung',
          period: 'Jun 2023 to Aug 2023',
          summary: 'Taught web programming to vocational high school students in the months around my graduation.',
          points: [
            'Taught web fundamentals: HTML, CSS, JavaScript and responsive design.',
            'Guided students building interactive web apps through hands-on exercises and projects.',
            'Prepared learning materials, live coding demos and practical assignments.',
          ],
          stack: ['HTML', 'CSS', 'JavaScript', 'Responsive design'],
          photos: shots('smkbpi', [
            'Teaching a web programming class at SMK BPI Bandung',
            'With the class at SMK BPI Bandung',
          ]),
        },
        {
          id: 'smpn40',
          org: 'SMPN 40 Kota Bandung',
          role: 'Informatics Teacher',
          type: 'Teaching internship',
          location: 'Bandung',
          period: 'Sep 2022 to Dec 2022',
          summary: 'Teaching informatics under Indonesia’s Kurikulum Merdeka, as part of my Computer Science Education degree.',
          points: [
            'Taught computational thinking, digital literacy and programming fundamentals.',
            'Designed engaging learning materials and classroom activities.',
            'Assessed progress through practical assignments, projects and classroom discussion.',
          ],
          stack: ['Computational thinking', 'Programming', 'Mathematical logic', 'Kurikulum Merdeka'],
        },
        {
          id: 'sman2',
          org: 'SMAN 2 Kota Serang',
          alias: 'My own high school, where I once competed in OSN Informatics.',
          role: 'Olympiad in Informatics Mentor',
          type: 'Part-time',
          location: 'Serang, Banten',
          period: 'Mar 2021 to Aug 2022',
          summary: 'Came back to my old school to coach the next generation of olympiad informatics students.',
          points: [
            'Taught C/C++ programming and analytical thinking to high school students.',
            'Created and discussed olympiad practice tests to prepare students for national competitions.',
          ],
          stack: ['C', 'C++', 'Algorithms', 'Problem solving'],
          photos: shots('sman2', [
            'Walking the olympiad team through a problem set',
            'Checking answers with students during practice',
            'Coding practice in the school computer lab',
            'A quiet practice test session',
          ]),
        },
      ],
      projects: [
        {
          id: 'fan-academia',
          name: 'Fan-Academia',
          year: '2023',
          kind: 'My own LMS',
          desc: 'A learning platform I designed and built end to end, so my lessons and tutorials have a proper home.',
          stack: ['Courses', 'Next.js', 'Laravel'],
          link: '',
        },
        {
          id: 'youtube',
          name: 'YouTube tutorials',
          year: 'Ongoing',
          kind: 'Video lessons',
          desc: 'Programming tutorials and learning material, published for anyone teaching themselves to code.',
          stack: ['Tutorials', 'Programming'],
          link: '', // add your channel URL
        },
        {
          id: 'seminars',
          name: 'AI in education talks',
          year: '2026',
          kind: 'Seminars',
          desc: '“AI for Teachers” and “Welcome to the AI Era!”, two talks on practical ways to bring AI into teaching, learning and everyday work.',
          stack: ['Public speaking', 'AI literacy'],
          link: '',
        },
      ],
      toolkit: [
        { group: 'Competitive programming', items: ['C / C++', 'Brute force', 'Greedy', 'Graphs & MST', 'Dynamic programming'] },
        { group: 'Programming', items: ['Python', 'Scratch', 'HTML · CSS · JS'] },
        { group: 'Games & worlds', items: ['Roblox Studio (Lua)', 'Minecraft Education'] },
        { group: 'Physical computing', items: ['Arduino', 'Sensors', 'LEDs & motors'] },
        { group: 'Apps & data', items: ['Thunkable', 'MIT App Inventor', 'Excel', 'Google Colab'] },
        { group: 'Pedagogy', items: ['Curriculum development', 'Project-based learning', 'Kurikulum Merdeka', 'Mentoring'] },
      ],
      highlights: [
        { year: '2026', title: 'International Environmental Coding Competition (IECC)', detail: 'Competition judge, with Kodingnext', role: 'Judge' },
        { year: '2026', title: 'AI for Teachers', detail: 'Seminar', role: 'Speaker' },
        { year: '2026', title: 'Welcome to the AI Era!', detail: 'Seminar', role: 'Speaker' },
        { year: '2026', title: 'Data analysis bootcamp', detail: 'Python, Excel & Google Colab', role: 'Instructor' },
        { year: 'High school', title: 'Olimpiade Sains Nasional', detail: 'Informatics, later coached the next generation', role: 'Competitor → Mentor' },
      ],
    },
  },

  /* A document with `mode` set is shown first in that mode. Leave `file`
     empty to show a "coming soon" card; set `hidden: true` to hide one. */
  documents: [
    {
      id: 'cv',
      mode: null,
      title: 'Curriculum Vitae',
      desc: 'My full CV: experience, projects, skills and achievements in one document.',
      meta: 'Coming soon',
      format: 'PDF',
      // Put a CV without your phone number at assets/docs/ and set its path here.
      file: '',
    },
    {
      id: 'certs',
      mode: null,
      title: 'Certificates & awards',
      desc: 'Hackathon, competition and seminar certificates.',
      meta: 'Coming soon',
      format: 'PDF',
      file: '',
    },
  ],
};
