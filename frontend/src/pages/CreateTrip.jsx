import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import API from "../services/api";

function CreateTrip() {
  const [form, setForm] = useState({
    destination: "",
    days: "",
    budget: "Medium",
    interests: "",
  });

  const [loading, setLoading] =
    useState(false);

  const [generatedTrip, setGeneratedTrip] =
    useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await API.post(
        "/trips",
        form
      );

      setGeneratedTrip(
        res.data.trip
      );

      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Trip Generation Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout">
      <Sidebar />

      <div className="main">
        <Navbar />

        <div className="content">

          <div className="page-header">
            <h1>
              ✈️ Create AI Trip
            </h1>

            <p>
              Generate a complete travel
              itinerary with AI-powered
              recommendations.
            </p>
          </div>

          <form
            className="trip-form"
            onSubmit={handleSubmit}
          >
            <input
              placeholder="Destination (Tokyo, Paris...)"
              value={form.destination}
              onChange={(e) =>
                setForm({
                  ...form,
                  destination:
                    e.target.value,
                })
              }
            />

            <input
              type="number"
              placeholder="Number of Days"
              value={form.days}
              onChange={(e) =>
                setForm({
                  ...form,
                  days: e.target.value,
                })
              }
            />

            <select
              value={form.budget}
              onChange={(e) =>
                setForm({
                  ...form,
                  budget:
                    e.target.value,
                })
              }
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <input
              placeholder="Food, Culture, Adventure..."
              value={form.interests}
              onChange={(e) =>
                setForm({
                  ...form,
                  interests:
                    e.target.value,
                })
              }
            />

            <button disabled={loading}>
              {loading
                ? "Generating AI Plan..."
                : "Generate Trip"}
            </button>
          </form>

          {generatedTrip && (
            <div className="result-section">

              <h1>
                🌍 Your AI Travel Plan
              </h1>

              {/* ITINERARY */}

              <div className="result-grid">

                <div className="result-column">

                  <h2>
                    📅 Day Wise Itinerary
                  </h2>

                  {generatedTrip.itinerary?.map(
                    (day) => (
                      <div
                        key={day.day}
                        className="trip-card"
                      >
                        <h3>
                          Day {day.day}
                        </h3>

                        <ul>

                          {day.activities?.map(
                            (
                              activity,
                              index
                            ) => (
                              <li
                                key={index}
                              >
                                ✅{" "}
                                {
                                  activity
                                }
                              </li>
                            )
                          )}

                        </ul>
                      </div>
                    )
                  )}

                </div>

                <div className="result-column">

                  {/* BUDGET */}

                  <div className="trip-card">

                    <h2>
                      💰 Budget Estimate
                    </h2>

                    {generatedTrip.budget &&
                      Object.entries(
                        generatedTrip.budget
                      ).map(
                        (
                          [key, value]
                        ) => (
                          <p key={key}>
                            <strong>
                              {key}:
                            </strong>{" "}
                            {value}
                          </p>
                        )
                      )}

                  </div>

                  {/* HOTELS */}

                  <div className="trip-card">

                    <h2>
                      🏨 Recommended Hotels
                    </h2>

                    {generatedTrip.hotels?.map(
                      (
                        hotel,
                        index
                      ) => (
                        <div
                          key={index}
                          className="hotel-card"
                        >
                          <h3>
                            {
                              hotel.name
                            }
                          </h3>

                          <p>
                            📍{" "}
                            {
                              hotel.location
                            }
                          </p>

                          <p>
                            ⭐{" "}
                            {
                              hotel.type
                            }
                          </p>

                          <p>
                            {
                              hotel.notes
                            }
                          </p>
                        </div>
                      )
                    )}

                  </div>

                </div>

              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default CreateTrip;