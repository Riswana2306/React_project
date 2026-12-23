import { getDayById } from '../data/learningData'
import DayProgramCards from './DayProgramCards'

const Day08Links = () => {
  const day = getDayById('day-08')
  return <DayProgramCards programs={day.programs} />
}

export default Day08Links
