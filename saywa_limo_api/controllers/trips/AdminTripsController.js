const Trips = require("../../models/Trips");

const getAllTrips = async (req, res) => {
  try {
    const { page, per_page, searchKey, paymentFilter, date, status } = req.body;

    const regex = new RegExp(searchKey || "", "i");
    const pageNum = parseInt(page) || 1;
    const perPage = parseInt(per_page) || 10;
    const skip = (pageNum - 1) * perPage;

    let pipeline = [];

    if (paymentFilter === "Pending") {
      pipeline.push({
        $match: {
          paymentStatus: { $in: ["Unpaid", "Invoice"] },
        },
      });
    } else if (paymentFilter === "Completed") {
      pipeline.push({
        $match: {
          paymentStatus: "Paid",
        },
      });
    }

    if (
      date !== null &&
      date != undefined &&
      date !== "Invalid date" &&
      date !== ""
    ) {
      pipeline.push({
        $match: {
          "tripdata.scheduledDate": date,
        },
      });
    }

    const statusMap = {
      Pending: "Pending",
      Enroute: "Trip Confirmed",
      Arrival: "Enroute",
      Onboard: "Arrived",
      Completed: "Onboard",
      Cancelled: "Cancelled",
    };

    if (status !== "" && status !== null && status !== undefined && status !== "All") {
      const mappedStatus = statusMap[status];
      if (mappedStatus) {
        pipeline.push({
          $match: {
            $or: [
              { "tripdata.status": mappedStatus },
              { tripStatus: mappedStatus },
            ],
          },
        });
      }
    }

    pipeline.push({
      $lookup: {
        from: "customers",
        localField: "customerId",
        foreignField: "user_id",
        as: "customerdata",
      },
    });
    pipeline.push({
      $lookup: {
        from: "companies",
        localField: "companyId",
        foreignField: "_id",
        as: "companydata",
      },
    });
    pipeline.push({
      $lookup: {
        from: "company_employees",
        localField: "companyEmployeeId",
        foreignField: "_id",
        as: "employeedata",
      },
    });
    pipeline.push({
      $lookup: {
        from: "vehicles",
        localField: "vehicleId",
        foreignField: "_id",
        as: "vehicles",
      },
    });

    // Keep trips without a B2C customer (partner / company bookings)
    pipeline.push({
      $unwind: {
        path: "$customerdata",
        preserveNullAndEmptyArrays: true,
      },
    });

    // Synthesize customer fields for partner bookings so admin UI keeps working
    pipeline.push({
      $addFields: {
        customerdata: {
          $cond: {
            if: { $ifNull: ["$customerdata._id", false] },
            then: "$customerdata",
            else: {
              fullName: {
                $ifNull: [
                  { $arrayElemAt: ["$employeedata.name", 0] },
                  { $ifNull: ["$customerName", "Partner guest"] },
                ],
              },
              contact_no: {
                $ifNull: [{ $arrayElemAt: ["$employeedata.phone", 0] }, ""],
              },
              email: {
                $ifNull: [
                  { $arrayElemAt: ["$employeedata.email", 0] },
                  { $arrayElemAt: ["$companydata.billingEmail", 0] },
                ],
              },
              partnerName: { $arrayElemAt: ["$companydata.name", 0] },
              isPartnerBooking: true,
            },
          },
        },
        partnerName: { $arrayElemAt: ["$companydata.name", 0] },
      },
    });

    pipeline.push({
      $match: {
        $or: [
          { tripNo: regex },
          { "customerdata.fullName": regex },
          { customerName: regex },
          { partnerName: regex },
          { bookingSource: regex },
        ],
      },
    });

    // Count after filters (except pagination)
    const countPipeline = [...pipeline, { $count: "total" }];
    const countResult = await Trips.aggregate(countPipeline);
    const totalCount = countResult[0]?.total || 0;
    const totalPages = Math.ceil(totalCount / perPage) || 1;

    pipeline.push({ $sort: { no: -1 } });
    pipeline.push({ $skip: skip });
    pipeline.push({ $limit: perPage });

    pipeline.push({
      $project: {
        tripNo: 1,
        customerdata: 1,
        companyId: 1,
        companyEmployeeId: 1,
        partnerName: 1,
        customerName: 1,
        grandTotal: 1,
        scheduledDate: 1,
        scheduledTime: 1,
        tripStatus: 1,
        paymentReference: 1,
        rideType: 1,
        createdAt: 1,
        vehicles: 1,
        paymentStatus: 1,
        bookingSource: 1,
      },
    });

    const result = await Trips.aggregate(pipeline);

    const data = {
      tripData: result,
      page: pageNum,
      totalPages,
      totalCount,
    };

    return res.status(200).json(data);
  } catch (error) {
    console.log(error);
    return res.status(500).json(error);
  }
};

module.exports = { getAllTrips };
