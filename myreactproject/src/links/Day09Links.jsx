import { getDayById } from '../data/learningData'
import DayProgramCards from './DayProgramCards'

const Day09Links = () => {
  const day = getDayById('day-09')
  return <DayProgramCards programs={day.programs} />
}

export default Day09Links
