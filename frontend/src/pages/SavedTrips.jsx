import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import API from "../services/api";

function SavedTrips() {
  const [trips, setTrips] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const res = await API.get(
        "/trips"
      );

      setTrips(
        res.data.trips
      );
    } catch {
      alert(
        "Failed to load trips"
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteTrip = async (id) => {
    const confirmDelete =
      window.confirm(
        "Delete this trip?"
      );

    if (!confirmDelete) return;

    try {
      await API.delete(
        `/trips/${id}`
      );

      setTrips((prev) =>
        prev.filter(
          (trip) =>
            trip.id !== id
        )
      );
    } catch {
      alert("Delete Failed");
    }
  };

  const totalDays =
    trips.reduce(
      (total, trip) =>
        total +
        Number(trip.days),
      0
    );

  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <Navbar />

        <div className="content">

          <div className="page-header">

            <div>

              <span className="section-tag">
                TRAVEL VAULT
              </span>

              <h1>
                Saved Trips
              </h1>

              <p>
                Access, manage and
                revisit every AI
                generated travel
                experience.
              </p>

            </div>

          </div>

          {loading ? (
            <div className="widget-card">
              Loading trips...
            </div>
          ) : trips.length === 0 ? (
            <div className="empty-state">

              <div className="empty-circle">
                +
              </div>

              <h2>
                No Trips Available
              </h2>

              <p>
                Create your first
                intelligent travel
                plan to get started.
              </p>

              <Link
                to="/create-trip"
              >
                <button className="primary-btn">
                  Create New Trip
                </button>
              </Link>

            </div>
          ) : (
            <>
              <div className="trip-stats">

                <div className="stat-card">

                  <h2>
                    {
                      trips.length
                    }
                  </h2>

                  <span>
                    Total Trips
                  </span>

                </div>

                <div className="stat-card">

                  <h2>
                    {
                      new Set(
                        trips.map(
                          (
                            t
                          ) =>
                            t.destination
                        )
                      ).size
                    }
                  </h2>

                  <span>
                    Destinations
                  </span>

                </div>

                <div className="stat-card">

                  <h2>
                    {totalDays}
                  </h2>

                  <span>
                    Travel Days
                  </span>

                </div>

              </div>

              <div className="saved-trip-grid">

                {trips.map(
                  (trip) => (
                    <div
                      key={trip.id}
                      className="saved-trip-card"
                    >

                      <div className="trip-top">

                        <span className="budget-pill">
                          {
                            trip.budget
                          }
                        </span>

                      </div>

                      <h2>
                        {
                          trip.destination
                        }
                      </h2>

                      <div className="trip-meta">

                        <div>
                          <strong>
                            {
                              trip.days
                            }
                          </strong>

                          <span>
                            Days
                          </span>
                        </div>

                        <div>
                          <strong>
                            {
                              trip.budget
                            }
                          </strong>

                          <span>
                            Budget
                          </span>
                        </div>

                      </div>

                      <p className="trip-interest">
                        {
                          trip.interests
                        }
                      </p>

                      <div className="trip-actions">

                        <Link
                          to={`/trip/${trip.id}`}
                        >
                          <button className="view-btn">
                            Open Trip
                          </button>
                        </Link>

                        <button
                          className="delete-btn"
                          onClick={() =>
                            deleteTrip(
                              trip.id
                            )
                          }
                        >
                          Remove
                        </button>

                      </div>

                    </div>
                  )
                )}

              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default SavedTrips;