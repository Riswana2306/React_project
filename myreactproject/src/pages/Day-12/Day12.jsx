import { getDayById } from '../../data/learningData'
import DayPageLayout from '../DayPageLayout'
import Day12Links from '../../links/Day12Links'

const Day12 = () => (
  <DayPageLayout day={getDayById('day-12')}>
    <Day12Links />
  </DayPageLayout>
)

export default Day12