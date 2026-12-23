import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day11Links from '../../links/Day11Links'

const Day11 = () => (
  <DayPageLayout day={getDayById('day-11')}>
    <Day11Links />
  </DayPageLayout>
)

export default Day11
