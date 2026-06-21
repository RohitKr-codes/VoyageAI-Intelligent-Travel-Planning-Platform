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
      "Enter new activity"
    );

    if (!activity) return;

    const updated = { ...trip };

    updated.itinerary[
      dayIndex
    ].activities.push(activity);

    setTrip(updated);
  };

  const removeActivity = (
    dayIndex,
    activityIndex
  ) => {
    const updated = { ...trip };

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
    const updated = { ...trip };

    updated.itinerary[
      dayIndex
    ].activities = [
      "Scenic Viewpoint Experience",
      "Local Culinary Discovery",
      "Outdoor Exploration",
      "Signature Attraction Visit",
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

      alert(
        "Trip updated successfully"
      );
    } catch {
      alert(
        "Failed to save changes"
      );
    } finally {
      setSaving(false);
    }
  };

  if (!trip)
    return (
      <div className="loading-page">
        Loading Trip...
      </div>
    );

  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <Navbar />

        <div className="content">

          <div className="trip-header">

            <div>

              <span className="section-tag">
                DESTINATION
              </span>

              <h1>
                {trip.destination}
              </h1>

              <p>
                {trip.days} Days •{" "}
                {trip.budget} Budget
              </p>

            </div>

            <button
              className="save-trip-btn"
              onClick={
                saveChanges
              }
            >
              {saving
                ? "Saving..."
                : "Save Changes"}
            </button>

          </div>

          <div className="trip-overview">

            <div className="overview-card">

              <h3>Duration</h3>

              <h2>
                {trip.days}
              </h2>

              <span>Days</span>

            </div>

            <div className="overview-card">

              <h3>Budget</h3>

              <h2>
                {trip.budget}
              </h2>

              <span>Preference</span>

            </div>

            <div className="overview-card">

              <h3>Interests</h3>

              <h2>
                {
                  trip.interests
                }
              </h2>

              <span>
                Travel Style
              </span>

            </div>

          </div>

          <div className="timeline-container">

            {trip.itinerary.map(
              (day, dayIndex) => (
                <div
                  key={day.day}
                  className="day-card"
                >

                  <div className="day-header">

                    <h2>
                      Day {day.day}
                    </h2>

                    <div className="day-actions">

                      <button
                        className="secondary-btn"
                        onClick={() =>
                          addActivity(
                            dayIndex
                          )
                        }
                      >
                        Add Activity
                      </button>

                      <button
                        className="primary-btn"
                        onClick={() =>
                          regenerateDay(
                            dayIndex
                          )
                        }
                      >
                        Regenerate
                      </button>

                    </div>

                  </div>

                  <div className="activity-list">

                    {day.activities.map(
                      (
                        activity,
                        activityIndex
                      ) => (
                        <div
                          key={
                            activityIndex
                          }
                          className="activity-item"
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
                              ]
                                .activities[
                                activityIndex
                              ] =
                                e.target.value;

                              setTrip(
                                updated
                              );
                            }}
                          />

                          <button
                            className="remove-btn"
                            onClick={() =>
                              removeActivity(
                                dayIndex,
                                activityIndex
                              )
                            }
                          >
                            ×
                          </button>

                        </div>
                      )
                    )}

                  </div>

                </div>
              )
            )}

          </div>

        </div>
      </div>
    </div>
  );
}

export default TripDetails;