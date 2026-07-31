const ExcelJS = require("exceljs");
const TRIPS = require("../../models/Trips");

const generateCostReport = async (req, res) => {
  try {
    const { fromDate, toDate } = req.body;
    console.log(req.body);

    const TripData = await TRIPS.aggregate([
      {
        $unwind: "$tripdata",
      },

      // ✅ convert string to date
      {
        $addFields: {
          scheduledDateObj: {
            $cond: [
              // ✅ if first part > 12 → it's DD-MM-YYYY
              {
                $gt: [
                  { $toInt: { $substr: ["$tripdata.scheduledDate", 0, 2] } },
                  12,
                ],
              },
              // ✅ DD-MM-YYYY
              {
                $dateFromString: {
                  dateString: "$tripdata.scheduledDate",
                  format: "%d-%m-%Y",
                  onError: null,
                },
              },
              // ✅ else MM-DD-YYYY
              {
                $dateFromString: {
                  dateString: "$tripdata.scheduledDate",
                  format: "%m-%d-%Y",
                  onError: null,
                },
              },
            ],
          },
        },
      },

      // ✅ filter
      {
        $match: {
          scheduledDateObj: {
            $gte: new Date(fromDate),
            $lte: new Date(toDate),
          },
        },
      },

      {
        $lookup: {
          from: "customers",
          localField: "customerId",
          foreignField: "user_id",
          as: "custData",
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

      // ✅ Flatten data
      {
        $addFields: {
          custName: { $arrayElemAt: ["$custData.fullName", 0] },
          vehicle: { $arrayElemAt: ["$vehicleData.vehicleName", 0] },
        },
      },
      {
        $project: {
          tripNo: 1,
          custName: { $arrayElemAt: ["$custData.fullName", 0] },

          // Trip fields
          scheduledDate: "$tripdata.scheduledDate",
          time: "$tripdata.scheduledTime",
          pickup: "$tripdata.source",
          dropoff: "$tripdata.destination",
          miles: "$tripdata.distance",

          // vehicle (if exists)
          vehicle: { $arrayElemAt: ["$vehicleData.vehicleName", 0] },

          // income calculation
          income: "$grandTotal",

          rideType: 1,
          tripStatus: "$tripdata.status",
        },
      },
    ]);

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Trip Report");
    worksheet.getRow(1).font = { bold: true };
    worksheet.getRow(1).alignment = {
      vertical: "middle",
      horizontal: "center",
    };
    const headerRow = worksheet.getRow(1);
    headerRow.eachCell((cell) => {
      cell.alignment = { vertical: "middle", horizontal: "center" };
      cell.font = { bold: true };

      cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
      };
    });
    // Header Row
    worksheet.columns = [
      { header: "Date", key: "scheduledDate", width: 13 },
      { header: "Time", key: "time", width: 10 },
      { header: "Trip No", key: "tripNo", width: 8 },
      { header: "Client", key: "custName", width: 25 },
      { header: "Pickup", key: "pickup", width: 50 },
      { header: "Dropoff", key: "dropoff", width: 50 },
      { header: "Vehicle", key: "vehicle", width: 15 },
      { header: "Income", key: "income", width: 8 },
      { header: "Job Type", key: "rideType", width: 15 },
    ];

    worksheet.getColumn("pickup").alignment = { wrapText: true };
    worksheet.getColumn("dropoff").alignment = { wrapText: true };

    // Add Data Rows
    TripData.forEach((trip) => {
      worksheet.addRow(trip);
    });

    // Set response headers for file download
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=trip_report_${fromDate}_to_${toDate}.xlsx`,
    );

    // Send file
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.log(error);

    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  generateCostReport,
};
