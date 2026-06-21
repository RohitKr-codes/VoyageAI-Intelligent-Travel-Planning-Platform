function TravelStats() {
  return (
    <div className="widget-card">

      <h2>
        Travel Statistics
      </h2>

      <div
        style={{
          display: "flex",
          flexDirection:
            "column",
          gap: "12px",
        }}
      >

        <p>
          🌍 Trips Planned: 12
        </p>

        <p>
          ✈️ Destinations: 8
        </p>

        <p>
          🏨 Hotels Suggested:
          35+
        </p>

        <p>
          ⭐ Readiness Score:
          95%
        </p>

      </div>

    </div>
  );
}

export default TravelStats;