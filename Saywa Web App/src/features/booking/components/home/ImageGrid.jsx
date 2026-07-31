import React from "react";

function ImageGrid() {
  const imageGridStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(auto-fill,
              minmax(250px, 2fr))`,
    gap: "15px",
  };
  const imageGridItemStyle = {
    color: "white",
    background: "#282828",
  };
  const imageGrid = [
    {
      title: "Airport Transportation Services",
      description:
        "Experience stress-free airport transportation with All Black Limo. Our chauffeurs ensure timely pickups and drop-offs, allowing you to relax in luxury while we handle the details.",
      image:
        "https://saywalimo.com/wp-content/uploads/2024/08/airport-servicebox-cover.png",
    },
    {
      title: "Party/Event Services",
      description:
        "Make your special occasion unforgettable with All Black Limo. Our luxury vehicles and professional service ensure you arrive in style and comfort, ready to enjoy your event.",
      image:
        "https://saywalimo.com/wp-content/uploads/2024/08/party-servicebox-cover.png",
    },
    {
      title: "Corporate Service",
      description:
        "Enhance your business travel with All Black Limo’s corporate services. Arrive at meetings and events punctually and in style, with a focus on comfort and efficiency.",
      image:
        "https://saywalimo.com/wp-content/uploads/2024/08/corporate-servicebox-cover.png",
    },
    {
      title: "VIP Service",
      description:
        "Enjoy the pinnacle of luxury with our VIP service. Tailored to your unique needs, we provide an exceptional experience with personalized touches and top-tier amenities.",
      image:
        "https://saywalimo.com/wp-content/uploads/2024/08/vip-servicebox-cover.png",
    },
  ];
  return (
    <div style={imageGridStyle}>
      {imageGrid.map((res, i) => (
        <div style={imageGridItemStyle} key={i}>
          <img
            src={res?.image}
            width={"100%"}
            style={{
              objectFit: "cover",
            }}
          />
          <div style={{ padding: "10px" }}>
            <div
              className="text-center my-2"
              style={{ color: "#b7b7b7", fontWeight: "bold", fontSize: "18px" }}
            >
              {res?.title}
            </div>
            <div
              className="text-center"
              style={{ color: "#9e9e9e", fontSize: "14px", lineHeight: "" }}
            >
              {res?.description}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ImageGrid;
