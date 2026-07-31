import { useState } from "react";
import { useSelector } from "react-redux";
import { FaDeleteLeft } from "react-icons/fa6";

function CarSeatSectorComponent({ onChange }) {
  const { taxData } = useSelector((state) => state?.tax);

  const [selectedSeat, setSelectedSeat] = useState("Infant (ages 0-1)");
  const [seats, setSeats] = useState([]);

  const handleSelectChange = (e) => {
    setSelectedSeat(e.target.value);
  };
  const handleAddSeat = () => {
    const seatIndex = seats.findIndex((seat) => seat.type === selectedSeat);
    if (seatIndex >= 0) {
      handleIncrement(seatIndex);
    } else {
      setSeats([
        ...seats,
        { type: selectedSeat, count: 1, seatCost: taxData[0]?.carSeatCost },
      ]);
      onChange([
        ...seats,
        { type: selectedSeat, count: 1, seatCost: taxData[0]?.carSeatCost },
      ]);
    }
  };

  const handleIncrement = (index) => {
    const totalSeats = seats.reduce((total, seat) => total + seat.count, 0);

    if (totalSeats <= 5) {
      const newSeats = seats.map((seat, i) =>
        i === index ? { ...seat, count: seat.count + 1 } : seat
      );

      setSeats(newSeats);
      onChange(newSeats);
    } else {
      console.log("Maximum total seat count reached");
    }
  };

  const handleDecrement = (index) => {
    const newSeats = seats.map((seat, i) =>
      i === index && seat.count > 1 ? { ...seat, count: seat.count - 1 } : seat
    );
    setSeats(newSeats);
    onChange(newSeats);
  };

  const handleRemoveSeat = (index) => {
    const newSeats = seats.filter((seat, i) => i !== index);
    setSeats(newSeats);
    onChange(newSeats);
  };
  return (
    <div className="pkp-containerz">
      <small>+ Add Seat</small>
      <div className="d-flex align-items-center">
        <select className="w-100 form-select" onChange={handleSelectChange}>
          <option>Infant (ages 0-1)</option>
          <option>Toddler Seat (ages 1-3)</option>
          <option>Booster Seat (ages 3-6)</option>
        </select>
        <div
          style={{
            border: "1px solid #343434",
            textAlign: "center",
            width: "40px",
            padding: "10px",
            height: "37px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            borderRadius: "5px",
            background: "#343434",
            color: "#d6d6d6",
          }}
          onClick={handleAddSeat}
        >
          +
        </div>
      </div>
      <ul style={{ margin: "0", padding: "0" }}>
        {seats.map((seat, index) => (
          <li
            key={index}
            className="d-flex align-items-center justify-content-between"
          >
            <div>
              <small>{seat.type}</small>
            </div>
            <div className="d-flex align-items-center gap-0">
              <div
                style={{
                  border: "1px solid white",
                  textAlign: "center",
                  width: "40px",
                  padding: "10px",
                  height: "30px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  marginLeft: "10px",
                }}
                onClick={() => handleDecrement(index)}
              >
                -
              </div>
              <input
                type="text"
                value={seat.count}
                readOnly
                style={{
                  width: "40px",
                  textAlign: "center",
                }}
              />
              <div
                style={{
                  border: "1px solid white",
                  textAlign: "center",
                  width: "40px",
                  padding: "10px",
                  height: "30px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                }}
                onClick={() => handleIncrement(index)}
              >
                +
              </div>
              <FaDeleteLeft
                size={20}
                style={{
                  marginLeft: "10px",
                  cursor: "pointer",
                }}
                onClick={() => handleRemoveSeat(index)}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CarSeatSectorComponent;
