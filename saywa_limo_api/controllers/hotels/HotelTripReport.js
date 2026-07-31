const mongoose = require("mongoose");
const TRIPS_MODEL = require("../../models/Trips");
const ExcelJS = require("exceljs");

const getTripReport = async (req, res) => {
  try {
    const { hotelId, fromDate, toDate } = req.body;

    const from = new Date(fromDate);
    const to = new Date(toDate);

    const pipeLine = [
      {
        $addFields: {
          scheduledDateObj: {
            $dateFromString: {
              dateString: "$scheduledDate",
              format: "%m-%d-%Y", // Matches "06-03-2025"
              onError: null,
              onNull: null,
            },
          },
        },
      },
      {
        $match: {
          hotelId: new mongoose.Types.ObjectId(hotelId),
          scheduledDateObj: {
            $gte: from,
            $lte: to,
          },
          // scheduledDate: {
          //   $gte: fromDate,
          //   $lte: toDate,
          // },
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
          from: "hotel_staffs",
          localField: "staffId",
          foreignField: "_id",
          as: "staffData",
        },
      },
      {
        $project: {
          _id: 1,
          tripNo: 1,
          scheduledDate: 1,
          tripDate: 1,
          tripStatus: 1,
          staffData: 1,
          custData: 1,
        },
      },
    ];
    const result = await TRIPS_MODEL.aggregate(pipeLine);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).error;
  }
};

const downloadReportToExcel = async (req, res) => {
  try {
    const { hotelId, fromDate, toDate } = req.body;

    const start = fromDate;
    const end = toDate;

    const from = new Date(fromDate);
    const to = new Date(toDate);

    const pipeLine = [
      {
        $addFields: {
          scheduledDateObj: {
            $dateFromString: {
              dateString: "$scheduledDate",
              format: "%m-%d-%Y", // Matches "06-03-2025"
              onError: null,
              onNull: null,
            },
          },
        },
      },
      {
        $match: {
          hotelId: new mongoose.Types.ObjectId(hotelId),
          scheduledDateObj: {
            $gte: from,
            $lte: to,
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
          from: "hotel_staffs",
          localField: "staffId",
          foreignField: "_id",
          as: "staffData",
        },
      },
      {
        $project: {
          tripNo: 1,
          custName: { $arrayElemAt: ["$custData.fullName", 0] },
          scheduledDate: 1,
          tripDate: 1,
          tripStatus: 1,
          staffName: { $arrayElemAt: ["$staffData.userName", 0] }, // Assuming staffData has "name"
        },
      },
    ];

    const result = await TRIPS_MODEL.aggregate(pipeLine);

    // Create Excel Workbook
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Trip Report");

    // Header Row
    worksheet.columns = [
      { header: "Trip No", key: "tripNo", width: 15 },
      { header: "Customer", key: "custName", width: 15 },
      { header: "Scheduled Date", key: "scheduledDate", width: 20 },
      { header: "Trip Status", key: "tripStatus", width: 15 },
      { header: "Staff Name", key: "staffName", width: 25 },
    ];

    worksheet.getRow(1).eachCell((cell) => {
      cell.font = { bold: true };
    });

    // Add Data Rows
    result.forEach((trip) => {
      worksheet.addRow(trip);
    });

    // Set response headers for file download
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=trip_report_${fromDate}_to_${toDate}.xlsx`
    );

    // Send file
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    return res.status(500).error;
  }
};

module.exports = { getTripReport, downloadReportToExcel };
