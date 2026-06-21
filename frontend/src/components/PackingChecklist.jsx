import { useState } from "react";

function PackingChecklist() {
  const [items] = useState([
    "Passport",
    "Phone Charger",
    "Power Bank",
    "Travel Adapter",
    "Medicines",
    "Wallet",
    "Travel Insurance",
    "Headphones",
  ]);

  return (
    <div className="widget-card premium-widget">

      <div className="widget-header">

        <h2>
          Packing Checklist
        </h2>

        <span>
          Essentials
        </span>

      </div>

      <div className="packing-list">

        {items.map(
          (item, index) => (
            <label
              key={index}
              className="check-item-modern"
            >

              <input
                type="checkbox"
              />

              <span>
                {item}
              </span>

            </label>
          )
        )}

      </div>

    </div>
  );
}

export default PackingChecklist;