import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day11Links from '../../links/Day13Links'

const Day13 = () => (
  <DayPageLayout day={getDayById('day-13')}>
    <Day13Links />
  </DayPageLayout>
)

export default Day13
