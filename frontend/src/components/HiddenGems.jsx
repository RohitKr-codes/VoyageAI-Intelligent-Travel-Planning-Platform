function HiddenGems() {

  const gems = [

    "Local food market",
    "Sunset viewpoint",
    "Historic walking trail",
    "Traditional cafe",
    "Photography hotspot"

  ];

  return (
    <div className="widget-card">

      <h2>
        Hidden Gems
      </h2>

      <ul>

        {gems.map((gem,index)=>(

          <li key={index}>
            ✨ {gem}
          </li>

        ))}

      </ul>

    </div>
  );
}

export default HiddenGems;