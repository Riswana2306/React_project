import { getDayById } from '../data/learningData'
import DayProgramCards from './DayProgramCards'

const Day07Links = () => {
  const day = getDayById('day-07')
  return <DayProgramCards programs={day.programs} />
}

export default Day07Links
