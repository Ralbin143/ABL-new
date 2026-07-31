const fs = require("fs").promises;
const path = require("path");
const process = require("process");
const { authenticate } = require("@google-cloud/local-auth");
const { google } = require("googleapis");
const TRIPS_MODEL = require("../../models/Trips");
const { default: mongoose } = require("mongoose");

const SCOPES = ["https://www.googleapis.com/auth/calendar"];
const TOKEN_PATH = path.join(process.cwd(), "tokenx.json");
const CREDENTIALS_PATH = path.join(process.cwd(), "google_cal.json");

function calendarAttendeeEmails() {
  const emails = [
    process.env.CONTACT_EMAIL,
    process.env.ADMIN_MAIL,
    process.env.CALENDAR_ATTENDEE_EMAIL,
  ]
    .map((e) => (e || "").trim())
    .filter(Boolean);
  return [...new Set(emails)].map((email) => ({ email }));
}

const updateToGoogleCalendar = async (tripId) => {
  try {
    if (!tripId) {
      console.error("[GoogleCalendar] Missing tripId");
      return;
    }

    const pipeLine = [
      {
        $match: {
          _id: new mongoose.Types.ObjectId(tripId),
        },
      },
      {
        $lookup: {
          from: "vehicles",
          localField: "vehicleId",
          foreignField: "_id",
          as: "vehicleData",
        },
      },
      {
        $lookup: {
          from: "customers",
          localField: "customerId",
          foreignField: "user_id",
          as: "customersData",
        },
      },
    ];

    const tripData = await TRIPS_MODEL.aggregate(pipeLine);

    if (!tripData?.length) {
      console.error(`[GoogleCalendar] Trip not found: ${tripId}`);
      return;
    }

    const legs = tripData[0]?.tripdata;
    if (!Array.isArray(legs) || legs.length === 0) {
      console.error(
        `[GoogleCalendar] Trip ${tripId} has no tripdata legs to sync`
      );
      return;
    }

    const auth = await authorize();
    const calendar = google.calendar({ version: "v3", auth });

    for (const element of legs) {
      try {
        await addCalendarEntry(auth, calendar, tripData, element);
      } catch (legError) {
        console.error(
          `[GoogleCalendar] Failed syncing leg ${element?._id} for trip ${tripId}:`,
          legError?.message || legError
        );
      }
    }
  } catch (error) {
    console.error(
      `[GoogleCalendar] updateToGoogleCalendar failed for ${tripId}:`,
      error?.message || error
    );
  }
};

async function loadSavedCredentialsIfExist() {
  try {
    const content = await fs.readFile(TOKEN_PATH);
    const credentials = JSON.parse(content);
    return google.auth.fromJSON(credentials);
  } catch (err) {
    return null;
  }
}

async function saveCredentials(client) {
  const content = await fs.readFile(CREDENTIALS_PATH);
  const keys = JSON.parse(content);
  const key = keys.installed || keys.web;
  const payload = JSON.stringify({
    type: "authorized_user",
    client_id: key.client_id,
    client_secret: key.client_secret,
    refresh_token: client.credentials.refresh_token,
  });
  await fs.writeFile(TOKEN_PATH, payload);
}

async function authorize() {
  let client = await loadSavedCredentialsIfExist();
  if (client) {
    return client;
  }
  client = await authenticate({
    scopes: SCOPES,
    keyfilePath: CREDENTIALS_PATH,
  });
  if (client.credentials) {
    await saveCredentials(client);
  }
  return client;
}

function convertTo24HourFormat(time) {
  const [hour, minute] = time.split(":");
  const [minutePart, period] = minute.split(" ");

  let hourIn24 = parseInt(hour, 10);

  if (period === "PM" && hourIn24 !== 12) {
    hourIn24 += 12;
  } else if (period === "AM" && hourIn24 === 12) {
    hourIn24 = 0;
  }

  return `${String(hourIn24).padStart(2, "0")}:${minutePart}`;
}

const addCalendarEntry = async (auth, calendar, tripData, element) => {
  const scheduledDate = element?.scheduledDate;
  const scheduledTime = element?.scheduledTime;

  if (!scheduledDate || !scheduledTime) {
    throw new Error(
      `Missing scheduledDate/scheduledTime for leg ${element?._id}`
    );
  }

  // Skip if already synced
  if (element?.calendarEventId) {
    console.log(
      `[GoogleCalendar] Leg ${element._id} already has calendarEventId=${element.calendarEventId}`
    );
    return;
  }

  const dateParts = scheduledDate.split("-");
  const formattedDate = `${dateParts[2]}-${dateParts[0]}-${dateParts[1]}`;
  const formattedTime = convertTo24HourFormat(scheduledTime);

  const isoTime = new Date(
    `${formattedDate}T${formattedTime}:00-08:00`
  ).toISOString();

  const attendees = calendarAttendeeEmails();
  const customerEmail = tripData[0]?.customersData?.[0]?.email;
  if (customerEmail) {
    attendees.push({ email: customerEmail });
  }

  const event = {
    summary: `${tripData[0]?.vehicleData[0]?.vehicleName} - ${tripData[0]?.customersData[0]?.fullName} - ${tripData[0]?.rideType}`,
    description: `<b>New Trip Added by ${
      tripData[0]?.customersData[0]?.fullName
    }(#${tripData[0]?.tripNo})</b>\n<b>Phone:</b>${
      tripData[0]?.customersData[0]?.contact_no || ""
    }\n<b>Trip Occassion:</b> ${
      tripData[0]?.tripOccasion === "Other"
        ? tripData[0]?.tripOccasionDetails
        : tripData[0]?.tripOccasion
    }<b>\n\nPickup:</b> ${element?.source}\n<b>Dropoff:</b> ${
      element?.destination
    }\n\n<b>Vehicle Type:</b> ${tripData[0]?.vehicleData[0]?.vehicleName}
<b>Bags:</b> ${
      parseFloat(tripData[0]?.carryOnBagsCount) +
      parseFloat(tripData[0]?.checkedBagCount)
    }
<b>Passengers:</b> ${tripData[0]?.noOfPassengers}\n\n<b>Meet & Greet : ${
      element?.meetAndGreet ? "Yes" : "No"
    }\n\n<b>Additional Info:</b>${
      element?.shortDescription || ""
    }\n<b>Flight Info:</b> ${element?.flightInformation || ""}`,

    start: {
      dateTime: isoTime,
      timeZone: "America/Los_Angeles",
    },
    end: {
      dateTime: isoTime,
      timeZone: "America/Los_Angeles",
    },

    attendees,
    reminders: {
      useDefault: false,
      overrides: [
        { method: "email", minutes: 24 * 60 },
        { method: "popup", minutes: 10 },
      ],
    },
    guestsCanModify: true,
  };

  const response = await calendar.events.insert({
    auth,
    calendarId: "primary",
    resource: event,
    sendUpdates: "all",
  });

  const eventId = response?.data?.id;
  if (!eventId) {
    throw new Error("Calendar insert returned no event id");
  }

  const query = {
    _id: tripData[0]?._id,
    "tripdata._id": element._id,
  };
  const update = {
    $set: {
      "tripdata.$.calendarEventId": eventId,
    },
  };
  await TRIPS_MODEL.updateOne(query, update);

  console.log(
    `[GoogleCalendar] Event created for trip ${tripData[0]?._id} leg ${element._id}: ${response.data.htmlLink}`
  );
};

const deleteCalendarEvent = async (eventId) => {
  try {
    const auth = await authorize();
    const calendar = google.calendar({ version: "v3", auth });
    await calendar.events.delete({
      calendarId: "primary",
      eventId: eventId,
    });
  } catch (error) {
    console.error(
      `[GoogleCalendar] Failed deleting event ${eventId}:`,
      error?.message || error
    );
    return error;
  }
};

module.exports = {
  updateToGoogleCalendar,
  deleteCalendarEvent,
};
