
function SummaryCards({
  totalCount,
  appliedCount,
  interviewsCount,
  selectedCount
}) {
  const cards = [
    { title: 'Total Applications', count: totalCount },
    { title: 'Applied', count: appliedCount },
    { title: 'Interviews', count: interviewsCount },
    { title: 'Selected', count: selectedCount }
  ]

  return (
    <div className="summary-cards">
      {cards.map((card) => (
        <div className="summary-card" key={card.title}>
          <h3>{card.title}</h3>
          <p>{card.count}</p>
        </div>
      ))}
    </div>
  )
}

export default SummaryCards
