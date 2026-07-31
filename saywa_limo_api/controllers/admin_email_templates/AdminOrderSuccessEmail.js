const { default: mongoose } = require("mongoose");
const TRIPS_MODEL = require("../../models/Trips");
const moment = require("moment");

const sendNewOrderAdminEmailTemplate = async ({ tripId }) => {
  const pipeLine = [
    {
      $match: {
        _id: new mongoose.Types.ObjectId(tripId),
      },
    },
    {
      $lookup: {
        from: "customers",
        localField: "customerId",
        foreignField: "user_id",
        as: "customerdata",
      },
    },
    {
      $lookup: {
        from: "vehicles",
        localField: "vehicleId",
        foreignField: "_id",
        as: "vehicles",
      },
    },
  ];
  const tripData = await TRIPS_MODEL.aggregate(pipeLine);

  console.log(tripData[0]);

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
                                      New Booking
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
                                            <p>Dear Admin,</p>
                                              <p style="margin: 0 0">
                                                A new trip has been successfully booked. Below are the trip details:
                                              </p>
                                              <br />
                                              
                                              
                                              <p><strong>Passenger Details</strong><br/>
• Name: ${tripData[0]?.customerdata[0]?.fullName}<br/>
• Phone: ${tripData[0]?.customerdata[0]?.contact_no}<br/>
• Email: ${tripData[0]?.customerdata[0]?.email}</p>

<p>
<strong>Trip Information</strong><br/>
• Trip Number: ${tripData[0]?.tripNo}<br/>
• Booking Date: ${moment(tripData[0]?.createdAt).format("MMM DD, YYYY")}<br/> 
• Trip Type: ${tripData[0]?.rideType}<br/>
• Vehicle: ${tripData[0]?.vehicles[0]?.vehicleName}<br/>
</p>
                                              
                                              
                                            
                                             
                                            
  
                                              <p></p>
                                              <div
                                                style="
                                                  display: flex;
                                                  justify-content: center;
                                                "
                                              >
                                                <a
                                                  href="https://dashboard.allblacklimoseattle.com/trip/${
                                                    tripData[0]?._id
                                                  }"
                                                  style="
                                                    text-decoration: none;
                                                    color: #ffffff;
                                                  "
                                                  ><div
                                                    style="
                                                      background: #c19b65;
                                                      padding: 10px;
                                                      border-radius: 10px;
                                                      width: 200px;
                                                      text-align: center;
                                                    "
                                                  >
                                                    <strong>View trip</strong>
                                                  </div></a
                                                >
                                                
                                                
                                              </div>
                                              <p>
                                                Please review and take necessary action.</p>

<p>Thank you.</p>

Best regards,<br/>
All Black Limo Booking System</p>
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
  </table>`;
};

module.exports = { sendNewOrderAdminEmailTemplate };
