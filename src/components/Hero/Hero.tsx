import { Container } from "./styles"
import { Reveal } from "../Reveal/Reveal"
import Illustration from "../../assets/illustration.svg"
import linkedin from '../../assets/linkedin.svg'
import githubIcon from '../../assets/github.svg'
import whatsapp from '../../assets/whatsapp.svg'
import Hello from '../../assets/Hello.webp'
import telegram from '../../assets/telegram.svg'

const socialLinks = [
  { href: "https://www.linkedin.com/in/avishka-chanaka-397148229/", icon: linkedin, name: "LinkedIn" },
  { href: "https://github.com/AvishkaG-Dev", icon: githubIcon, name: "GitHub" },
  { href: "https://wa.link/bv3qi3", icon: whatsapp, name: "WhatsApp" },
  { href: "https://t.me/avishka99", icon: telegram, name: "Telegram" },
]

export function Hero() {
  return (
    <Container id="home">
      <div className="hero-text">
        <Reveal>
          <p>Hello <img src={Hello} alt="" width="20" height="20" />, I'm</p>
        </Reveal>
        <Reveal delay={100}>
          <h1>Avishka Chanaka</h1>
        </Reveal>
        <Reveal delay={200}>
          <h3>Senior Software Engineer</h3>
        </Reveal>
        <Reveal delay={300}>
          <p className="small-resume">Over 4 Years of Experience</p>
        </Reveal>
        <Reveal delay={400}>
          <a href="#contact" className="button">Contact</a>
        </Reveal>
        <Reveal delay={500}>
          <div className="social-media">
            {socialLinks.map(({ href, icon, name }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer">
                <img src={icon} alt={name} />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
      <div className="hero-image">
        <Reveal from="right" delay={300}>
          <img src={Illustration} alt="" loading="lazy" />
        </Reveal>
      </div>
    </Container>
  )
}
