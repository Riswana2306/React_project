import { getDayById } from '../data/learningData'
import DayProgramCards from './DayProgramCards'

const Day05Links = () => {
  const day = getDayById('day-05')
  return <DayProgramCards programs={day.programs} />
}

export default Day05Links
