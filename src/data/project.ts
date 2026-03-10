export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  liveUrl: string
  githubUrl: string
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'E-Learning Website',
    description:
      'An online platform where users can access courses, lessons, and learning resources anytime, enabling flexible and interactive digital education.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://e-learning-hazel-rho.vercel.app/',
    githubUrl: 'https://github.com',
  },
  {
    id: '2',
    title: 'DocShare',
    description:
      'A web-based platform that allows users to upload, store, and securely share documents with controlled access and collaboration features.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    liveUrl: 'https://doc-share-nu.vercel.app/',
    githubUrl: 'https://github.com',
  },
  {
    id: '3',
    title: 'TextBlast',
    description:
      'A web-based messaging platform that enables organizations and individuals to send bulk SMS to multiple customers at once, making communication faster and more efficient.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    liveUrl: 'https://text-blast.vercel.app/',
    githubUrl: 'https://github.com',
  },
  {
    id: '4',
    title: 'Conekta',
    description:
      'A property platform that lets users discover verified homes, choose flexible payment plans, complete digital paperwork, and access community and maintenance services for a seamless renting experience.',
    techStack: ['React', 'Tailwind CSS'],
    liveUrl: 'https://conekta-ruby.vercel.app/',
    githubUrl: 'https://github.com',
  },
   {
    id: '5',
    title: 'Unistore',
    description:
      'A campus marketplace platform where university students can browse, buy, sell, and share academic resources, study materials, and student essentials within their campus community.A campus marketplace platform where university students can browse, buy, sell, and share academic resources, study materials, and student essentials within their campus community.',
    techStack: ['NextJS', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: 'https://www.unistore.ng/',
    githubUrl: 'https://github.com',
  },
   {
    id: '6',
    title: 'Voluxe',
    description:
      'Voluxe is a sleek and responsive logistics web platform designed to streamline and support logistics operations for businesses and individuals.',
    techStack: ['HTML', 'BootstrapCSS'],
    liveUrl: 'heyfey-dev.github.io/voluxeProject/',
    githubUrl: 'https://github.com',
  },
]
