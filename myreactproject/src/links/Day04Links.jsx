import { getDayById } from '../data/learningData'
import DayProgramCards from './DayProgramCards'

const Day04Links = () => {
  const day = getDayById('day-04')
  return <DayProgramCards programs={day.programs} />
}

export default Day04Links
