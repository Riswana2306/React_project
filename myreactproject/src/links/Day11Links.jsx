import { getDayById } from '../data/learningData'
import DayProgramCards from './DayProgramCards'

const Day11Links = () => {
  const day = getDayById('day-11')
  return <DayProgramCards programs={day.programs} />
}

export default Day11Links
