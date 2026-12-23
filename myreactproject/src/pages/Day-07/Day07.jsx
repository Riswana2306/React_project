import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day07Links from '../../links/Day07Links'

const Day07 = () => (
  <DayPageLayout day={getDayById('day-07')}>
    <Day07Links />
  </DayPageLayout>
)

export default Day07
