import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day08Links from '../../links/Day08Links'

const Day08 = () => (
  <DayPageLayout day={getDayById('day-08')}>
    <Day08Links />
  </DayPageLayout>
)

export default Day08
