function TravelReadiness({
  destination,
  days,
  budget,
  interests
}) {

  let score = 60;

  if (destination) score += 10;
  if (days >= 3) score += 10;
  if (budget) score += 10;
  if (interests) score += 10;

  return (
    <div className="widget-card">

      <h2>
        Travel Readiness Score
      </h2>

      <div className="score-circle">
        {score}%
      </div>

      <p>
        Based on planning completeness.
      </p>

    </div>
  );
}

export default TravelReadiness;