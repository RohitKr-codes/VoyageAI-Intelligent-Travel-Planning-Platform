import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import API from "../services/api";

function TripDetails() {
  const { id } = useParams();

  const [trip, setTrip] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchTrip();
  }, []);

  const fetchTrip = async () => {
    const res = await API.get(`/trips/${id}`);

    const tripData = res.data.trip;

    tripData.itinerary = JSON.parse(
      tripData.itinerary || "[]"
    );

    setTrip(tripData);
  };

  const addActivity = (dayIndex) => {
    const activity = prompt(
      "Enter Activity"
    );

    if (!activity) return;

    const updated = {
      ...trip,
    };

    updated.itinerary[
      dayIndex
    ].activities.push(activity);

    setTrip(updated);
  };

  const removeActivity = (
    dayIndex,
    activityIndex
  ) => {
    const updated = {
      ...trip,
    };

    updated.itinerary[
      dayIndex
    ].activities.splice(
      activityIndex,
      1
    );

    setTrip(updated);
  };

  const regenerateDay = (
    dayIndex
  ) => {
    const updated = {
      ...trip,
    };

    updated.itinerary[
      dayIndex
    ].activities = [
      "Outdoor Adventure",
      "Local Hidden Gem",
      "Photography Spot",
      "Popular Restaurant",
    ];

    setTrip(updated);
  };

  const saveChanges = async () => {
    try {
      setSaving(true);

      await API.put(
        `/trips/${id}/itinerary`,
        {
          itinerary:
            trip.itinerary,
        }
      );

      alert("Changes Saved");
    } catch {
      alert("Save Failed");
    } finally {
      setSaving(false);
    }
  };

  if (!trip)
    return <h2>Loading...</h2>;

  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <Navbar />

        <div className="content">
          <h1>
            {trip.destination}
          </h1>

          {trip.itinerary.map(
            (day, dayIndex) => (
              <div
                key={day.day}
                className="trip-card"
              >
                <h2>
                  Day {day.day}
                </h2>

                <ul>
                  {day.activities.map(
                    (
                      activity,
                      activityIndex
                    ) => (
                      <li
                        key={
                          activityIndex
                        }
                      >
                        <input
                          value={
                            activity
                          }
                          onChange={(
                            e
                          ) => {
                            const updated =
                              {
                                ...trip,
                              };

                            updated.itinerary[
                              dayIndex
                            ].activities[
                              activityIndex
                            ] =
                              e.target.value;

                            setTrip(
                              updated
                            );
                          }}
                        />

                        <button
                          onClick={() =>
                            removeActivity(
                              dayIndex,
                              activityIndex
                            )
                          }
                        >
                          Remove
                        </button>
                      </li>
                    )
                  )}
                </ul>

                <button
                  onClick={() =>
                    addActivity(
                      dayIndex
                    )
                  }
                >
                  Add Activity
                </button>

                <button
                  onClick={() =>
                    regenerateDay(
                      dayIndex
                    )
                  }
                >
                  Regenerate Day
                </button>
              </div>
            )
          )}

          <button
            onClick={
              saveChanges
            }
          >
            {saving
              ? "Saving..."
              : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default TripDetails;