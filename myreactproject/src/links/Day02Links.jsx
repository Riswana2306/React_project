import { getDayById } from '../data/learningData'
import DayProgramCards from './DayProgramCards'

const Day02Links = () => {
  const day = getDayById('day-02')
  return <DayProgramCards programs={day.programs} />
}

export default Day02Links
