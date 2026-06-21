function TripResult({
  trip
}) {

  if (!trip) return null;

  return (
    <div>

      <h2>
        AI Itinerary
      </h2>

      {trip.itinerary?.map(
        (day) => (
          <div key={day.day}>

            <h3>
              Day {day.day}
            </h3>

            <ul>

              {day.activities.map(
                (a, i) => (
                  <li key={i}>
                    {a}
                  </li>
                )
              )}

            </ul>

          </div>
        )
      )}

    </div>
  );
}

export default TripResult;
