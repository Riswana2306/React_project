import { getDayById } from '../data/learningData'
import DayProgramCards from './DayProgramCards'

const Day10Links = () => {
  const day = getDayById('day-10')
  return <DayProgramCards programs={day.programs} />
}

export default Day10Links
