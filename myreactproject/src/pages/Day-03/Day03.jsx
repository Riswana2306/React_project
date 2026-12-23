import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day03Links from '../../links/Day03Links'

const Day03 = () => (
  <DayPageLayout day={getDayById('day-03')}>
    <Day03Links />
  </DayPageLayout>
)

export default Day03
