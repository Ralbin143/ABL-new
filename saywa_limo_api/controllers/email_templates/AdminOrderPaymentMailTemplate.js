const TRIP_MODEL = require("../../models/Trips");
const CUSTOMER_MODEL = require("../../models/Customers");
const VEHICLE_MODEL = require("../../models/Vehicles");

const AdminOrderPaymentMailTemplate = async (
  userName,
  totalAmount,
  tripNo,
  source,
  destination,
  tripId,
  client_secret
) => {
  let tripData, CUSTOMER_DATA, VEHICLE_DATA;
  try {
    tripData = await TRIP_MODEL.findById({ _id: tripId });
    if (!tripData) {
      console.error(`Trip not found for tripId: ${tripId}`);
      throw new Error(`Trip not found for tripId: ${tripId}`);
    }

    CUSTOMER_DATA = await CUSTOMER_MODEL.findOne({
      user_id: tripData.customerId,
    });
    if (!CUSTOMER_DATA) {
      console.error(`Customer not found for user_id: ${tripData.customerId}`);
      throw new Error(`Customer not found for user_id: ${tripData.customerId}`);
    }

    VEHICLE_DATA = await VEHICLE_MODEL.findById({ _id: tripData.vehicleId });
    if (!VEHICLE_DATA) {
      console.error(`Vehicle not found for vehicleId: ${tripData.vehicleId}`);
      throw new Error(`Vehicle not found for vehicleId: ${tripData.vehicleId}`);
    }
  } catch (err) {
    console.error("Error in AdminOrderPaymentMailTemplate:", err);
    throw err;
  }

  const multiCityRows =
    tripData?.multicityData
      ?.map(
        (res, i) => `
      <tr> 
        <td style="width: 20%;">${res?.from}</td>
        <td style="width: 20%;">${res?.to}</td>
        
      </tr>
    `
      )
      .join("") || "";

  const hoteMultiCityRows =
    tripData?.hotelMultiCityData
      ?.map(
        (res, i) => `
        <tr> 
          <td style="width: 20%;">${res?.from}</td>
          <td style="width: 20%;">${res?.to}</td>
          
        </tr>
      `
      )
      .join("") || "";

  return `<table
        width="100%"
        id="m_-4521581668634247801outer_wrapper"
        style="background-color: #f7f7f7"
        bgcolor="#f7f7f7"
      >
        <tbody>
          <tr>
            <td></td>
            <td width="600">
              <div
                id="m_-4521581668634247801wrapper"
                dir="ltr"
                style="margin: 0 auto; padding: 70px 0; width: 100%; max-width: 600px"
                width="100%"
              >
                <table
                  border="0"
                  cellpadding="0"
                  cellspacing="0"
                  height="100%"
                  width="100%"
                >
                  <tbody>
                    <tr>
                      <td align="center" valign="top">
                        <div id="m_-4521581668634247801template_header_image"></div>
                        <table
                          border="0"
                          cellpadding="0"
                          cellspacing="0"
                          width="100%"
                          id="m_-4521581668634247801template_container"
                          style="
                            background-color: #fff;
                            border: 1px solid #dedede;
                            border-radius: 3px;
                          "
                          bgcolor="#fff"
                        >
                          <tbody>
                            <tr>
                              <td align="center" valign="top">
                                <table
                                  border="0"
                                  cellpadding="0"
                                  cellspacing="0"
                                  width="100%"
                                  id="m_-4521581668634247801template_header"
                                  style="
                                    background-color: #000000;
                                    color: #fff;
                                    border-bottom: 0;
                                    font-weight: bold;
                                    line-height: 100%;
                                    vertical-align: middle;
                                    font-family: 'Helvetica Neue', Helvetica, Roboto,
                                      Arial, sans-serif;
                                    border-radius: 3px 3px 0 0;
                                  "
                                  bgcolor="#0c9991"
                                >
                                  <tbody>
                                    <tr>
                                      <td
                                        id="m_-4521581668634247801header_wrapper"
                                        style="padding: 36px 48px; display: block"
                                      >
                                        <h1
                                          style="
                                            font-family: 'Helvetica Neue', Helvetica,
                                              Roboto, Arial, sans-serif;
                                            font-size: 30px;
                                            font-weight: 300;
                                            line-height: 150%;
                                            margin: 0;
                                            text-align: left;
                                            color: #fff;
                                            background-color: inherit;
                                          "
                                          bgcolor="inherit"
                                        >
                                          Trip Created by Admin
                                        </h1>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                            <tr>
                              <td align="center" valign="top">
                                <table
                                  border="0"
                                  cellpadding="0"
                                  cellspacing="0"
                                  width="100%"
                                  id="m_-4521581668634247801template_body"
                                >
                                  <tbody>
                                    <tr>
                                      <td
                                        valign="top"
                                        id="m_-4521581668634247801body_content"
                                        style="background-color: #fff"
                                        bgcolor="#fff"
                                      >
                                        <table
                                          border="0"
                                          cellpadding="20"
                                          cellspacing="0"
                                          width="100%"
                                        >
                                          <tbody>
                                            <tr>
                                              <td
                                                valign="top"
                                                style="padding: 48px 48px 32px"
                                              >
                                                <div
                                                  id="m_-4521581668634247801body_content_inner"
                                                  style="
                                                    color: #636363;
                                                    font-family: 'Helvetica Neue',
                                                      Helvetica, Roboto, Arial,
                                                      sans-serif;
                                                    font-size: 14px;
                                                    line-height: 150%;
                                                    text-align: left;
                                                  "
                                                  align="left"
                                                >
                                                  <p style="margin: 0 0">
                                                    Dear ${userName}
                                                  </p>
                                                  <p>
                                                 We are pleased to inform you that your documents have been successfully verified. We will proceed to assign a chauffeur for your upcoming trip and send you a follow-up email shortly.
    </p>
                                                  <p style="color: #666666">
                                                    Please note that there is a pending payment of $ ${totalAmount} for trip number ${tripNo}. To complete the payment, kindly click the link below:
                                                  </p>
                                                  
                                                  <table>
                                                  <thead></thead>
                                                  <tbody>
                                                  <tr><td>Client Name</td><td>${userName}</td></tr>
                  <tr><td>Contact No</td><td>${CUSTOMER_DATA?.contact_no}</td></tr>
                  <tr><td>Email</td><td>${CUSTOMER_DATA?.email}</td></tr>
                  <tr><td>Vehicle</td><td>${VEHICLE_DATA?.vehicleName}</td></tr>
                  <tr><td>Requested Date/Time</td><td>${tripData?.scheduledDate} ${tripData?.scheduledTime}</td></tr></tbody>
                                                  </table>
                                                  <p></p>
                                                  <b>Full trip details are in the attached copy of your invoice</b>

                                                    
                <p  style="padding-top:16px"><a style="display: inline-block; padding: 10px 20px; background-color: #007bff; color: #fff; text-decoration: none; border-radius: 5px;" href="${process.env.CLIENT_URL}/payment/${client_secret}/${tripId}">Pay $${totalAmount}</a></p>

                                                  <p style="color: #666666">
                                                  If you have any questions or concerns, please don't hesitate to contact us at ${process.env.CONTACT_EMAIL}.

                                                  </p>

                                                  <p style="color: #666666">
                                                    Thank you for your business!

                                                  </p>

                                                  <p style="color: #666666">
                                                    Best regards,<br /><strong
                                                      >All Black Limo</strong
                                                    >
                                                  </p>
                                                  <br />
                                                </div>
                                              </td>
                                            </tr>
                                          </tbody>
                                        </table>
                                      </td>
                                    </tr>
                                  </tbody>
                                </table>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </td>
            <td></td>
          </tr>
        </tbody>
      </table>
`;
};

module.exports = {
  AdminOrderPaymentMailTemplate,
};
