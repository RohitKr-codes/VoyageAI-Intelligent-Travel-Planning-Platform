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

          <section className="premium-hero">

            <div className="hero-content">

              <span className="hero-badge">
                Intelligent Travel Platform
              </span>

              <h1>
                Plan Extraordinary Journeys
              </h1>

              <p>
                Create AI-powered travel experiences with
                personalized itineraries, hotel discovery,
                budget intelligence and destination insights.
              </p>

              <div className="hero-actions">

                <button className="hero-btn-primary">
                  Create New Trip
                </button>

                <button className="hero-btn-secondary">
                  Explore Features
                </button>

              </div>

            </div>

            <div className="hero-globe">
              ✦
            </div>

          </section>

          <div className="stats-row">

            <div className="glass-stat-card">
              <h2>24+</h2>
              <span>Destinations</span>
            </div>

            <div className="glass-stat-card">
              <h2>AI</h2>
              <span>Powered Planning</span>
            </div>

            <div className="glass-stat-card">
              <h2>100%</h2>
              <span>Personalized</span>
            </div>

          </div>

          <div className="dashboard-grid">

            <div className="feature-card">

              <div className="feature-icon">
                ◈
              </div>

              <h3>
                Smart Itineraries
              </h3>

              <p>
                Dynamic day-wise travel planning generated
                using AI recommendations.
              </p>

            </div>

            <div className="feature-card">

              <div className="feature-icon">
                ◉
              </div>

              <h3>
                Budget Intelligence
              </h3>

              <p>
                Cost estimation for hotels, food,
                transportation and activities.
              </p>

            </div>

            <div className="feature-card">

              <div className="feature-icon">
                ✧
              </div>

              <h3>
                Hotel Discovery
              </h3>

              <p>
                Find accommodation options aligned
                with your travel style and budget.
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