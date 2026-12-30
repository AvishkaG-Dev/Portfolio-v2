import { Reveal } from '../Reveal/Reveal'
import { Container } from './styles'

const achievements = [
  { value: '45%', label: 'less server response time by optimizing API calls' },
  { value: '30%', label: 'more user engagement through UI/UX enhancements' },
  { value: '2 weeks', label: 'early project delivery, improving client satisfaction by 20%' },
]

export function Impact() {
  return (
    <Container aria-label="Key achievements">
      {achievements.map(({ value, label }, index) => (
        <Reveal key={value} delay={index * 100}>
          <p className="value">{value}</p>
          <p>{label}</p>
        </Reveal>
      ))}
    </Container>
  )
}
