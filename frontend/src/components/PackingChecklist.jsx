import { useState } from "react";

function PackingChecklist() {

  const [items, setItems] =
    useState([
      "Passport",
      "Phone Charger",
      "Power Bank",
      "Travel Adapter",
      "Medicines",
      "Wallet"
    ]);

  return (
    <div className="widget-card">

      <h2>
        Packing Checklist
      </h2>

      {items.map((item, index) => (

        <label
          key={index}
          className="check-item"
        >

          <input type="checkbox" />

          {item}

        </label>

      ))}

    </div>
  );
}

export default PackingChecklist;