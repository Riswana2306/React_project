import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day01Links from '../../links/Day01Links'

const Day01 = () => (
  <DayPageLayout day={getDayById('day-01')}>
    <Day01Links />
  </DayPageLayout>
)

export default Day01
