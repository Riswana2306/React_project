import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day10Links from '../../links/Day14Links'

const Day14 = () => (
  <DayPageLayout day={getDayById('day-14')}>
    <Day14Links />
  </DayPageLayout>
)

export default Day14
