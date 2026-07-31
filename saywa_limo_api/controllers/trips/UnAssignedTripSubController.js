const Trips = require("../../models/Trips");

const unAssignedTripsController = async (body) => {
  const { status, page, per_page, searchKey } = body;

  const pageNumber = page;
  const pageSize = per_page;
  const skip = (pageNumber - 1) * pageSize;
  const regex = new RegExp(searchKey, "i");
  const query = {
    tripStatus: status,
  };
  const total = await Trips.countDocuments(query);

  const cust_counts = await Trips.aggregate([
    {
      $group: {
        _id: "$customerId",
        count: { $sum: 1 },
      },
    },
  ]);
  const customerCountsMap = new Map();
  cust_counts.forEach((entry) => {
    customerCountsMap.set(entry._id, entry.count);
  });
  const matchStage = {
    tripStatus: status,
  };
  if (searchKey) {
    matchStage.$or = [
      { customerName: regex },
      { tripNo: regex },
      { bookingSource: regex },
    ];
  }

  const response = await Trips.aggregate([
    {
      $match: matchStage,
    },
    {
      $lookup: {
        from: "customers",
        localField: "customerId",
        foreignField: "user_id",
        as: "customerdata",
        pipeline: [
          {
            $project: {
              fullName: 1,
              email: 1,
              contact_no: 1,
            },
          },
        ],
      },
    },
    {
      $lookup: {
        from: "companies",
        localField: "companyId",
        foreignField: "_id",
        as: "companydata",
      },
    },
    {
      $lookup: {
        from: "company_employees",
        localField: "companyEmployeeId",
        foreignField: "_id",
        as: "employeedata",
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "driverId",
        foreignField: "_id",
        as: "driver",
      },
    },
    {
      $addFields: {
        totalCustomerTrips: {
          $sum: {
            $map: {
              input: cust_counts,
              as: "customerCount",
              in: {
                $cond: {
                  if: { $eq: ["$$customerCount._id", "$customerId"] },
                  then: "$$customerCount.count",
                  else: 0,
                },
              },
            },
          },
        },
        customerdata: {
          $cond: {
            if: { $gt: [{ $size: "$customerdata" }, 0] },
            then: "$customerdata",
            else: [
              {
                fullName: {
                  $ifNull: [
                    { $arrayElemAt: ["$employeedata.name", 0] },
                    { $ifNull: ["$customerName", "Partner guest"] },
                  ],
                },
                email: {
                  $ifNull: [
                    { $arrayElemAt: ["$employeedata.email", 0] },
                    { $arrayElemAt: ["$companydata.billingEmail", 0] },
                  ],
                },
                contact_no: {
                  $ifNull: [{ $arrayElemAt: ["$employeedata.phone", 0] }, ""],
                },
                partnerName: { $arrayElemAt: ["$companydata.name", 0] },
                isPartnerBooking: true,
              },
            ],
          },
        },
      },
    },
    {
      $project: {
        _id: 1,
        tripNo: 1,
        scheduledDate: 1,
        totalAmount: 1,
        grandTotal: 1,
        customerdata: 1,
        customerName: 1,
        companyId: 1,
        bookingSource: 1,
        paymentStatus: 1,
        tripStatus: 1,
        source: 1,
        rideType: 1,
        stops: 1,
        paymentId: 1,
        tripdata: 1,
        vehicles: 1,
        driver: 1,
        totalCustomerTrips: 1,
      },
    },
  ])
    .sort({ no: -1 })
    .skip(skip)
    .limit(pageSize);
  return {
    data: response,
    total,
  };
};

module.exports = {
  unAssignedTripsController,
};
