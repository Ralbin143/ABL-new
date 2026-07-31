import moment from "moment";
import React from "react";

function AgreementComponent(props) {
  const data = props.data;

  const justify = {
    textAlign: "justify",
  };

  return (
    <div>
      <div>
        <div className="text-end">
          {/* Disabled by client */}
          {/* <>
            <img
              src={data[0].customerdata?.[0]?.documents?.[0]?.url}
              alt=""
              style={{ width: "200px" }}
            />
          </> */}
        </div>
        <h3 className="text-center">Rental Agreement</h3>

        <p>
          This Rental Agreement (the “Agreement”) is entered into as of the
          later of the signature dates below{" "}
          {moment(data[0]?.created_at).format("MM-DD-YYYY")}, by and between
          Saywa INC a Washington limited liability company ("Vendor"), and{" "}
          {data[0]?.customerdata[0]?.fullName}, with an address at{" "}
          {`${data[0]?.customerdata[0]?.addressLine1}, 
            ${data[0]?.customerdata[0]?.addressLine2}, 
            ${data[0]?.customerdata[0]?.addressLine3}
            ${data[0]?.customerdata[0]?.zipCode}. `}
          and an email address at {data[0]?.customerdata[0]?.email}{" "}
          ("Customer").
        </p>
        <strong style={{ fontSize: "18px" }}>1. Services : </strong>
        <ul>
          <li style={{ listStyle: "none" }}>
            <strong>Nature of Services:</strong> Throughout the Term (as defined
            below), the Vendor agrees to rent a passenger vehicle with a
            chauffeur to the Customer at the hourly rate discussed at the time
            of booking.
          </li>
        </ul>
        <strong style={{ fontSize: "18px" }}>2. Cancellation: </strong>
        <ul>
          <li style={{ listStyle: "none" }}>
            <strong>⁠Cancellation Policy:</strong> The Customer may cancel the
            booking up to seventy-two (72) hours prior to the scheduled service
            without incurring a fee. If the booking is canceled within
            seventy-two (72) hours, the cancellation fee will be the total
            amount paid for the booking. For one-way trips, the cancellation
            policy is 24 hours prior to service.
          </li>
        </ul>
        <strong style={{ fontSize: "18px" }}>3. Warranty: </strong>
        <ul>
          <li style={{ listStyle: "none" }}>
            <strong>Vehicle Maintenance:</strong> The Vendor warrants that the
            vehicle has undergone regular maintenance and is in good and clean
            condition. This warranty does not cover unforeseen mechanical
            defects that may arise during the rental.
          </li>
        </ul>
        <strong style={{ fontSize: "18px" }}>4. Payment: </strong>
        <ul>
          <li style={{ listStyle: "none" }}>
            <strong>Service Charges: </strong>The Customer agrees to pay the
            Vendor the Final Total, which includes the cost of the services,
            applicable taxes, gratuity, and fuel surcharge, based on the Hours
            of Reservation and Miles Provided. Any additional hours will be
            charged at the vehicle’s hourly rate, ranging from $85 to $125
            depending on the vehicle chosen. A minimum gratuity of 20% will be
            automatically charged, with the option for additional gratuity at
            the Customer’s discretion.
          </li>
        </ul>
        <strong style={{ fontSize: "18px" }}>
          5. Protection of Vendor’s Property &amp; Safety.
        </strong>
        <ul>
          <li style={{ textAlign: "justify" }}>
            <strong>⁠Damage & Cleaning Costs:</strong> The Customer agrees to
            cover any damages or cleaning required due to the conduct of anyone
            in the vehicle. This includes, but is not limited to, burns,
            spillage, vomiting, broken glassware, scratches, stains, and damage
            to windows, seats, and mirrors. Any such charges will be billed to
            the credit card used for the booking. If the card cannot be charged,
            the Customer agrees to remit payment within seven (7) days of the
            incident. Failure to do so will result in additional charges to
            cover any missed business.
          </li>
          <li style={{ textAlign: "justify" }}>
            <strong>Assumption of Risk: </strong>The Vendor is not responsible
            for any personal items lost, stolen, or damaged, nor is it liable
            for delays caused by weather, road conditions, accidents, or other
            unforeseen events, including acts of God or war.
          </li>
          <li style={{ textAlign: "justify" }}>
            <strong>Guarantee of Safety:</strong> In the event of chauffeur
            negligence leading to medical injury, commercial insurance will
            cover up to $1,500,000 in damages. The Customer must seek medical
            attention within seventy-two (72) hours for insurance coverage to
            apply. Any claims must be submitted in writing to the Vendor. The
            Customer agrees to indemnify the Vendor and chauffeur against any
            claims not proven to be true.
          </li>
          <li style={{ textAlign: "justify" }}>
            <strong>Vehicle Cleanliness & Damage Fees:</strong> If the vehicle
            requires excessive cleaning, a minimum fee of $500.00 will be
            charged. If damages or biohazardous materials (such as bodily
            fluids) are involved, a minimum fee of $1,250.00 will be charged for
            cleanup and repairs.
          </li>
        </ul>
        <strong style={{ fontSize: "18px" }}>
          6. Rules &amp; Special Conditions:
        </strong>
        <ul>
          <li>
            <strong>⁠Prohibited Behavior:</strong>
            <ul className="list-style-dash">
              <li>Consumption of alcoholic beverages by minors.</li>
              <li>
                All passengers must wear seatbelts while the vehicle is in
                motion.
              </li>
              <li>Consumption of illegal drugs, marijuana, or edibles.</li>
              <li>Smoking of any substance, including vaping</li>
              <li>
                Violent or unruly behavior. Complaints must be filed within 24
                hours in writing via email.
              </li>
              <li>
                Conduct that causes, or in the chauffeur's judgment is likely to
                cause, damage to the vehicle.
              </li>
              <li>
                Conduct that interferes with, or is likely to interfere with,
                the safe operation of the vehicle.
              </li>
            </ul>
          </li>
          <li style={{ textAlign: "justify" }}>
            <strong>Right to Terminate Service: </strong>
            The Vendor reserves the right to terminate service immediately,
            without refund, if any of the above rules are violated.
          </li>
        </ul>
        <strong style={{ fontSize: "18px" }}>Termination of Agreement.</strong>
        <ul>
          <li style={{ textAlign: "justify" }}>
            <b>Term:</b> The Vendor will provide the vehicle service to the
            Customer on {data[0]?.pickupDate}, from {data[0]?.source} at{" "}
            {data[0]?.pickupDate} (the "Agreement Time") at the agreed-upon{" "}
            {data[0]?.rideType === "round-trip"
              ? "round trip"
              : data[0]?.rideType.split("-")[0]}{" "}
            rate.
          </li>
          <li style={{ textAlign: "justify" }}>
            <b>Termination:</b> If the Customer breaches this contract, the
            Vendor has the right to terminate the service immediately and seek
            reimbursement for attorney’s fees, collection costs, and any costs
            associated with lawsuits arising from the breach.
          </li>
          <li style={{ textAlign: "justify" }}>
            <b>Severability:</b> If any provision of this Agreement is found to
            be void or unenforceable, the remaining provisions shall remain in
            full effect.
          </li>
          <li style={{ textAlign: "justify" }}>
            <b>Jurisdiction:</b> This Agreement shall be governed by the laws of
            the State of Washington. Any legal actions related to this Agreement
            shall be brought in the Pierce County District or Pierce County
            Superior Courts.
          </li>
        </ul>
        <ul>
          <li style={{ listStyle: "none" }}>
            <b>IN WITNESS WHEREOF, </b>
            the parties have executed this Agreement as of the date first above
            written.
          </li>
        </ul>
      </div>
      <div>Regards,</div>
      <div>{data[0].customerName}</div>
      <div>{data[0].customerdata[0].email}</div>
      <div>{data[0].customerdata[0].contact_no}</div>
      <div>
        <img
          src={data[0].customerdata[0].signature}
          style={{ width: "200px" }}
          alt=""
        />
      </div>

      {/* <div>
        {data?.documents?.map((res, i) => (
          <img src={res.url} alt="" key={i} style={{ width: "200px" }} />
        ))}
      </div> */}
      <div>Date : {moment(data[0].created_at).format("DD-MM-YYYY")}</div>
    </div>
  );
}

export default AgreementComponent;
