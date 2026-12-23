import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day09Links from '../../links/Day09Links'

const Day09 = () => (
  <DayPageLayout day={getDayById('day-09')}>
    <Day09Links />
  </DayPageLayout>
)

export default Day09
