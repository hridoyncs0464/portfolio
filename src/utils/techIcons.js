import htmlIcon from '../assets/skills/html.svg'
import jsIcon from '../assets/skills/js.svg'
import reactIcon from '../assets/skills/react.svg'
import nodeIcon from '../assets/skills/node.svg'
import nextjsIcon from '../assets/skills/nextjs.svg'
import mongoIcon from '../assets/skills/mongo.svg'
import gitIcon from '../assets/skills/git.svg'
import firebaseIcon from '../assets/skills/firebase.svg'
import figmaIcon from '../assets/skills/figma.svg'
import stripeIcon from '../assets/skills/stripe.svg'

const techIconMap = {
  'html': htmlIcon,
  'css': htmlIcon,
  'javascript': jsIcon,
  'js': jsIcon,
  'react': reactIcon,
  'nodejs': nodeIcon,
  'node': nodeIcon,
  'nextjs': nextjsIcon,
  'mongodb': mongoIcon,
  'mongo': mongoIcon,
  'git': gitIcon,
  'firebase': firebaseIcon,
  'figma': figmaIcon,
  'stripe': stripeIcon,
}

export function getTechIcon(name) {
  const key = name.toLowerCase().replace(/[^a-z0-9]/g, '')
  return techIconMap[key] || null
}

export default techIconMap
