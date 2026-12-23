import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day04Links from '../../links/Day04Links'

const Day04 = () => (
  <DayPageLayout day={getDayById('day-04')}>
    <Day04Links />
  </DayPageLayout>
)

export default Day04
