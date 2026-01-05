import digitalLifeImg from '../assets/DigitalLifelesson.png'
import payBillImg from '../assets/Paybill.png'
import portfolioImg from '../assets/PortfolioImg.png'

const projects = [
  {
    id: 'digital-life-lessons',
    name: 'Digital Life Lessons',
    image: digitalLifeImg,
    tech: ['React', 'Node', 'MongoDB', 'Firebase', 'Stripe'],
    brief: 'A subscription-based lessons platform with role-based dashboards and premium content.',
    live: 'https://digital-life-lessons-5c16e.web.app/',
    clientRepo: 'https://github.com/hridoyncs0464/digital-life-lessons-client',
    serverRepo: 'https://github.com/hridoyncs0464/digital-life-lessons-server',
    challenges: 'Integrating role-based access and payment flows securely.',
    improvements: 'Add analytics, recommendations and mobile apps.'
  },
  {
    id: 'utility-billing',
    name: 'Utility Bill Management System',
    image: payBillImg,
    tech: ['React', 'Node', 'MongoDB', 'Firebase'],
    brief: 'Admin and user dashboards for managing orders, payments and deliveries.',
    live: 'https://payutilitybill.web.app/',
    clientRepo: 'https://github.com/hridoyncs0464/utility-bill-sys-client',
    serverRepo: 'https://github.com/hridoyncs0464/utility-bill-sys-server',
    challenges: 'Building a reliable ordering flow and admin approval system.',
    improvements: 'Add reporting, multi-language support, and performance optimizations.'
  },
  {
    id: 'portfolio-site',
    name: 'Personal Portfolio',
    image: portfolioImg,
    tech: ['React', 'Vite', 'CSS'],
    brief: 'This portfolio site showcasing projects, skills, and contact information.',
    live: '#',
    clientRepo: '#',
    serverRepo: '',
    challenges: 'Designing a responsive layout and accessible components.',
    improvements: 'Add dark-mode toggle, tests, and CMS-powered content.'
  }
]

export default projects
