import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import TravelReadiness from "../components/TravelReadiness";
import PackingChecklist from "../components/PackingChecklist";
import HiddenGems from "../components/HiddenGems";

function Dashboard() {
  return (
    <div className="layout">

      <Sidebar />

      <div className="main">

        <Navbar />

        <div className="content">

          <section className="hero-card">

            <div>

              <h1>
                AI Travel Planner
              </h1>

              <p>
                Generate complete AI-powered travel experiences with
                itinerary planning, hotel recommendations, budget
                estimation, hidden gems discovery, and smart travel
                preparation tools.
              </p>

            </div>

            <div className="hero-icon">
              🌍
            </div>

          </section>

          <div className="dashboard-grid">

            <div className="info-card">

              <h3>
                ✈️ Smart Itineraries
              </h3>

              <p>
                Generate day-by-day AI-powered travel plans tailored
                to your destination and interests.
              </p>

            </div>

            <div className="info-card">

              <h3>
                💰 Budget Analysis
              </h3>

              <p>
                Instantly estimate accommodation, food, activity,
                and transportation costs.
              </p>

            </div>

            <div className="info-card">

              <h3>
                🏨 Hotel Discovery
              </h3>

              <p>
                Find suitable hotels based on budget preferences
                and traveler recommendations.
              </p>

            </div>

          </div>

          <div
            className="dashboard-grid"
            style={{
              marginTop: "30px",
            }}
          >

            <TravelReadiness
              destination="Tokyo"
              days={5}
              budget="Medium"
              interests="Food,Culture"
            />

            <PackingChecklist />

            <HiddenGems />

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;