import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day10Links from '../../links/Day10Links'

const Day10 = () => (
  <DayPageLayout day={getDayById('day-10')}>
    <Day10Links />
  </DayPageLayout>
)

export default Day10
