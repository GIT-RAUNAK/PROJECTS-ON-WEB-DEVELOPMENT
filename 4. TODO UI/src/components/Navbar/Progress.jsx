const Progress = ({dayNumber}) => {
  return (
    <div className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-yellow-400 text-gray-900">
        <span className="text-base font-normal">Day {dayNumber}/100</span>
    </div>
  )
}

export default Progress