import { getDayById } from '../data/learningData'
import DayProgramCards from './DayProgramCards'

const Day03Links = () => {
  const day = getDayById('day-03')
  return <DayProgramCards programs={day.programs} />
}

export default Day03Links
