// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'kazi-naimul', // Your GitHub org/user name. (This is the only required config)
  },
  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/arifszn/arifszn.github.io, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/arifszn/portfolio, then set base to '/portfolio/'.
   */
  /* base: '/gitprofile/',*/
  // Shown at the top of the page.
  intro: {
    name: 'Kazi Naimul Hoque',
    text: 'Forward deployed engineer in Dhaka. I join client teams, find what they need and ship it, with AI agents in the loop.',
  },
  approach: [
    {
      title: 'Inside the client team',
      text: "At Miaki I work embedded in Banglalink's Digital Platform Engineering team, building high-traffic platforms including MyBL and RYZE.",
    },
    {
      title: 'From requirement to release',
      text: 'Building software since 2017, and later leading teams through requirement analysis, architecture and delivery. TrackMint and Boiaura are my own products.',
    },
    {
      title: 'With AI agents',
      text: 'I use coding agents like Claude Code to explore, build and test faster. I set the direction, review the code and own what ships.',
    },
  ],
  projects: {
    github: {
      display: true, // Display GitHub projects?
      mode: 'automatic', // Mode can be: 'automatic' or 'manual'
      automatic: {
        sortBy: 'stars', // Sort projects by 'stars' or 'updated'
        limit: 6, // How many projects to display.
        exclude: {
          forks: true, // Forked projects will not be displayed if set to true.
          projects: [
            // Release and landing page repositories
            'kazi-naimul/boiaura-landing',
            'kazi-naimul/boiaura-releases',
          ],
        },
      },
      manual: {
        // Properties for manually specifying projects
        projects: [], // List of repository names to display. example: ['arifszn/my-project1', 'arifszn/my-project2']
      },
    },
    external: {
      projects: [
        {
          title: '@kazinaimul/rabbitmq',
          kind: 'npm package',
          description:
            'Simplifies RabbitMQ integration in Node.js. Connect, publish and consume messages with an easy retry mechanism.',
          link: 'https://www.npmjs.com/package/@kazinaimul/rabbitmq',
        },
        {
          title: 'TrackMint',
          kind: 'Mobile app',
          description:
            'An offline-first money tracker that keeps your data in your own Google Sheet.',
          link: 'https://trackmint.kazinaimulhoque.com/',
          imageUrl: 'https://trackmint.kazinaimulhoque.com/assets/icon.png',
        },
        {
          title: 'Boiaura',
          kind: 'Mobile and desktop app',
          description:
            'A calm EPUB and PDF reader for books in Bangla and English.',
          link: 'https://boiaura.kazinaimulhoque.com/',
          imageUrl: 'https://boiaura.kazinaimulhoque.com/assets/symbol.png',
        },
        {
          title: 'IMAAA',
          kind: 'Mobile app',
          description:
            'Helps ex-cadets of International Maritime Academy find their information, mainly blood groups in an emergency.',
          link: 'https://play.google.com/store/apps/details?id=com.imaaa',
        },
      ],
    },
  },
  seo: {
    title: 'Kazi Naimul Hoque - Forward Deployed Engineer',
    description:
      'Forward deployed engineer in Dhaka. Joins client teams and ships backend systems and apps, with AI agents in the loop.',
    imageURL: 'https://avatars.githubusercontent.com/u/90389165?v=4',
  },
  social: {
    linkedin: 'kazinaimul',
    twitter: 'kazinaimul_',
    mastodon: '',
    facebook: '',
    instagram: '',
    youtube: '', // example: 'pewdiepie'
    dribbble: '',
    behance: '',
    medium: 'kazinaimul',
    dev: 'kazinaimul',
    stackoverflow: '', // example: '1/jeff-atwood'
    skype: '',
    telegram: '',
    website: 'https://kazinaimulhoque.com/',
    phone: '',
    email: 'naimul.aoyan107@gmail.com',
  },
  resume: {
    fileUrl:
      'https://docs.google.com/document/d/1YWDZTHdxltcpCB7rg59fcfM3hrlFQIzgWLQanVQ6QPs', // Empty fileUrl will hide the `Download Resume` button.
  },
  skills: [
    'PHP',
    'Laravel',
    'JavaScript',
    'TypeScript',
    'Node.js',
    'React.js',
    'Python',
    'MySQL',
    'PostgreSQL',
    'MongoDB',
    'RabbitMQ',
    'Git',
    'Docker',
    'Kubernetes',
  ],
  experiences: [
    {
      company: 'Miaki',
      position: 'Senior Software Engineer',
      from: 'Mar 2025',
      to: 'Present',
      companyLink: 'https://miaki.co',
      logo: '/logos/miaki.png',
    },
    {
      company: 'RoBenDevs',
      position: 'Software Engineer IV & Pod Leader',
      from: 'Apr 2024',
      to: 'Mar 2025',
      companyLink: 'https://robendevs.com',
      logo: '/logos/robendevs.png',
    },
    {
      company: 'RoBenDevs',
      position: 'Software Engineer III',
      from: 'Sep 2023',
      to: 'Mar 2024',
      companyLink: 'https://robendevs.com',
      logo: '/logos/robendevs.png',
    },
    {
      company: 'Orangetoolz',
      position: 'Senior Software Engineer',
      from: 'Jan 2022',
      to: 'Aug 2023',
      companyLink: 'https://orangetoolz.com',
      logo: '/logos/orangetoolz.png',
    },
    {
      company: 'Orangetoolz',
      position: 'Software Engineer',
      from: 'Jan 2019',
      to: 'Dec 2021',
      companyLink: 'https://orangetoolz.com',
      logo: '/logos/orangetoolz.png',
    },
    {
      company: 'Orangetoolz',
      position: 'Junior Software Engineer',
      from: 'Dec 2017',
      to: 'Dec 2018',
      companyLink: 'https://orangetoolz.com',
      logo: '/logos/orangetoolz.png',
    },
  ],
  educations: [
    {
      institution: 'Chittagong University of Engineering & Technology',
      logo: '/logos/cuet.png',
      degree: 'BSc in Computer Science and Engineering',
      from: '2013',
      to: '2017',
    },
  ],
  // Display articles from your medium or dev account. (Optional)
  blog: {
    source: 'dev', // medium | dev
    username: 'kazinaimul', // to hide blog section, keep it empty
    limit: 5, // How many articles to display. Max is 10.
  },
  googleAnalytics: {
    id: 'G-YF5D91SGTX', // GA3 tracking id/GA4 tag id UA-XXXXXXXXX-X | G-XXXXXXXXXX
  },

  enablePWA: true,
};

export default CONFIG;
