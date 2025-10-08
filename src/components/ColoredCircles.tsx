const generateCircles = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    color: ['bg-blue-900', 'bg-red-900', 'bg-yellow-900', 'bg-green-900'][i % 4],
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 20 + 10}%`,
  }))
}

export default function ColoredCircles() {
  const circles = generateCircles(12)

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {circles.map((circle, index) => (
        <div
          key={index}
          className={`absolute rounded-full opacity-20 ${circle.color}`}
          style={{
            top: circle.top,
            left: circle.left,
            width: circle.size,
            height: circle.size,
          }}
        ></div>
      ))}
    </div>
  )
}

