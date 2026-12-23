import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day05Links from '../../links/Day05Links'

const Day05 = () => (
  <DayPageLayout day={getDayById('day-05')}>
    <Day05Links />
  </DayPageLayout>
)

export default Day05
