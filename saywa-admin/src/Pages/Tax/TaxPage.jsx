import { Button, Input, Spin } from "antd";
import React, { useEffect } from "react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { getTaxSliceItem, updateTaxSliceItem } from "../../store/Tax/TaxSlice";
import { useSelector } from "react-redux";

function TaxPage() {
  const dispatch = useDispatch();

  const { isLoading, taxData } = useSelector((state) => state?.tax);

  const [taxValue, setTaxValue] = useState(0);
  const [taxId, setTaxId] = useState("");

  const [welcomeDiscount, setWelcomeDiscount] = useState(0);
  const [fourthDiscount, setFourthDiscount] = useState(0);
  const [carSeatCost, setCarSeatCost] = useState(0);
  const [meetGreetCost, setMeetGreetCost] = useState(0);
  const [primeTimeCost, setPrimeTimeCost] = useState(0);

  const saveTax = () => {
    const data = {
      id: taxId,
      taxValue,
      welcomeDiscount,
      fourthDiscount,
      carSeatCost,
      meetGreetCost,
      primeTimeCost,
    };
    dispatch(updateTaxSliceItem(data));
  };

  useEffect(() => {
    dispatch(getTaxSliceItem()).then((value) => {
      if (value.type === "get-tax/fulfilled") {
        setTaxValue(value?.payload[0]?.value);
        setTaxId(value?.payload[0]?._id);
        setCarSeatCost(value?.payload[0]?.carSeatCost);
        setFourthDiscount(value?.payload[0]?.fourthDiscount);
        setWelcomeDiscount(value?.payload[0]?.welcomeDiscount);
        setMeetGreetCost(value?.payload[0]?.meetGreetCost);
        setPrimeTimeCost(value?.payload[0]?.primeTimeCost);
      }
    });
  }, []);

  const labelStyle = {
    fontSize: "12px",
    color: "grey",
  };
  return (
    <div className="main-containers">
      <div>Tax Settings</div>

      <div className="mt-4">
        {isLoading ? (
          <Spin />
        ) : (
          <div className="d-flex flex-column gap-3">
            <div>
              <label style={labelStyle}>Tax %</label>
              <Input
                type="number"
                placeholder="Example: 0"
                value={taxValue}
                onChange={(e) => setTaxValue(e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Welcome Discount</label>
              <Input
                type="number"
                placeholder="Example: 0"
                value={welcomeDiscount}
                onChange={(e) => setWelcomeDiscount(e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>4th Booking Discount</label>
              <Input
                type="number"
                placeholder="Example: 0"
                value={fourthDiscount}
                onChange={(e) => setFourthDiscount(e.target.value)}
              />
            </div>{" "}
            <div>
              <label style={labelStyle}>Meet & Greet Cost</label>
              <Input
                type="number"
                placeholder="Example: 0"
                value={meetGreetCost}
                onChange={(e) => setMeetGreetCost(e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Prime Time Cost</label>
              <Input
                type="number"
                placeholder="Example: 0"
                value={primeTimeCost}
                onChange={(e) => setPrimeTimeCost(e.target.value)}
              />
            </div>
            <div>
              <label style={labelStyle}>Car Seat Cost</label>
              <Input
                type="number"
                placeholder="Example: 0"
                value={carSeatCost}
                onChange={(e) => setCarSeatCost(e.target.value)}
              />
            </div>
            <div className="text-center mt-3">
              <Button onClick={saveTax}>Save</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TaxPage;
