import Card from './Card'

const CardPropsApp = () => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap gap-4">
        <Card title="Student Details">
          <p>Name: Riswana B</p>
          <p>Course: React JS</p>
        </Card>

        <Card title="Class Timing">
          <p>12 PM to 2 PM</p>
        </Card>
      </div>
    </div>
  )
}

export default CardPropsApp
