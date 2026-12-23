import { getDayById } from '../data/learningData'
import DayProgramCards from './DayProgramCards'

const Day01Links = () => {
  const day = getDayById('day-01')
  return <DayProgramCards programs={day.programs} />
}

export default Day01Links
