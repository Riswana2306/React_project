const Card = ({ title, children }) => {
  return (
    <div className="rounded-lg border-2 border-pink-500 bg-pink-200 p-4 shadow-md">
      <h1 className="text-xl font-bold text-pink-700">{title}</h1>
      <div className="text-pink-900">{children}</div>
    </div>
  )
}

export default Card
