import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day02Links from '../../links/Day02Links'

const Day02 = () => (
  <DayPageLayout day={getDayById('day-02')}>
    <Day02Links />
  </DayPageLayout>
)

export default Day02
