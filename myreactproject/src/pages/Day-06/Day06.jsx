import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day06Links from '../../links/Day06Links'

const Day06 = () => (
  <DayPageLayout day={getDayById('day-06')}>
    <Day06Links />
  </DayPageLayout>
)

export default Day06
