import { getDayById } from '../data/learningData'
import DayProgramCards from './DayProgramCards'

const Day06Links = () => {
  const day = getDayById('day-06')
  return <DayProgramCards programs={day.programs} />
}

export default Day06Links
