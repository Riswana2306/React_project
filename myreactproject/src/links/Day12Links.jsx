import { getDayById } from '../data/learningData'
import DayProgramCards from './DayProgramCards'

const Day12Links = () => {
  const day = getDayById('day-12')
  return <DayProgramCards programs={day.programs} />
}

export default Day12Links