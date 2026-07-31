const mongoose = require("mongoose");
const { updateToGoogleCalendar } = require("./GoogleCalendarController");

// ✅ local-auth mock
jest.mock("@google-cloud/local-auth", () => ({
  authenticate: jest.fn(),
}));

// ✅ google calendar mock
jest.mock("googleapis", () => ({
  google: {
    calendar: jest.fn(() => ({
      events: {
        insert: jest.fn().mockResolvedValue({
          data: { id: "mock-event-id" },
        }),
      },
    })),
  },
}));

// ✅ fs mock
jest.mock("fs", () => ({
  promises: {
    readFile: jest.fn().mockResolvedValue("{}"),
    writeFile: jest.fn().mockResolvedValue(),
  },
}));

// ✅ Trips aggregate mock
jest.mock("../../models/Trips", () => ({
  aggregate: jest.fn(),
}));

// // ✅ Customers mock
jest.mock("../../models/Customers", () => ({
  findById: jest.fn(),
}));

const TRIPS_MODEL = require("../../models/Trips");
const CUSTOMERS_MODEL = require("../../models/Customers");

describe("GoogleCalendarController", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should update trip to google calendar successfully", async () => {
    // 🔹 aggregate result
    TRIPS_MODEL.aggregate.mockResolvedValue([
      {
        _id: new mongoose.Types.ObjectId(),
        customerId: String,
      },
    ]);

    // 🔹 customer
    CUSTOMERS_MODEL.findById.mockResolvedValue({
      name: "Test User",
      email: "test@test",
    });

    await updateToGoogleCalendar(new mongoose.Types.ObjectId());

    expect(TRIPS_MODEL.aggregate).toHaveBeenCalled();
  });
});
