const Button = ({ variant, children, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg px-4 py-2 font-bold text-white transition cursor-pointer ${
        variant === 'primary'
          ? 'bg-blue-600 hover:bg-blue-700'
          : 'bg-red-600 hover:bg-red-700'
      }`}
    >
      {children}
    </button>
  )
}

export default Button
