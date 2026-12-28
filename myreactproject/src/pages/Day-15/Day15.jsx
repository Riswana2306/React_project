import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day10Links from '../../links/Day15Links'

const Day15 = () => (
  <DayPageLayout day={getDayById('day-15')}>
    <Day15Links />
  </DayPageLayout>
)

export default Day15
