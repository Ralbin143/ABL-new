const Trips = require("../../models/Trips");

const AdminDashboardItems = async (req, res) => {
  try {
    const { filter } = req.body;

    // ✅ Map filter → number of days
    const filterMap = {
      "1week": 6,
      "2week": 13,
      "3week": 20,
      "4week": 27,
    };

    const noOfDays = filterMap[filter] ?? 6;

    // ✅ FIX 1: Proper start & end date (IST-safe)
    const endDate = new Date();
    endDate.setHours(23, 59, 59, 999);

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - noOfDays);
    startDate.setHours(0, 0, 0, 0);

    // ✅ FIX 2: Generate date list in IST
    const dateList = [];

    for (let i = noOfDays; i >= 0; i--) {
      const d = new Date();
      d.setDate(endDate.getDate() - i);

      const formatted = d.toLocaleDateString("en-US", {
        timeZone: "Asia/Kolkata",
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
      });

      const [mm, dd, yyyy] = formatted.split("/");
      dateList.push(`${mm}-${dd}-${yyyy}`);
    }

    // ✅ Aggregation
    const aggResult = await Trips.aggregate([
      {
        $facet: {
          // 📊 Created bookings
          createdBookings: [
            {
              $match: {
                createdAt: {
                  $gte: startDate,
                  $lte: endDate,
                },
              },
            },
            {
              $group: {
                _id: {
                  $dateToString: {
                    format: "%m-%d-%Y",
                    date: "$createdAt",
                    timezone: "Asia/Kolkata", // 🔥 critical
                  },
                },
                count: { $sum: 1 },
              },
            },
          ],

          // 🚕 Scheduled pickups
          scheduledBookings: [
            { $unwind: "$tripdata" },
            {
              $match: {
                "tripdata.scheduledDate": { $in: dateList },
              },
            },
            {
              $group: {
                _id: "$tripdata.scheduledDate",
                count: { $sum: 1 },
              },
            },
          ],
        },
      },
    ]);

    const { createdBookings, scheduledBookings } = aggResult[0];

    // ✅ FIX 3: Convert to map (O(1) lookup)
    const createdMap = Object.fromEntries(
      createdBookings.map((c) => [c._id, c.count]),
    );

    const scheduledMap = Object.fromEntries(
      scheduledBookings.map((s) => [s._id, s.count]),
    );

    // ✅ Final response
    const finalResult = dateList.map((date) => ({
      name: date,
      bookings: createdMap[date] || 0,
      pickups: scheduledMap[date] || 0,
    }));

    return res.status(200).json(finalResult);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Something went wrong",
      error,
    });
  }
};

module.exports = { AdminDashboardItems };

// const Trips = require("../../models/Trips");

// const AdminDashboardItems = async (req, res) => {
//   try {
//     console.log(req.body);

//     const { filter } = req.body;

//     const last7Days = [];

//     let noOfDays = 0;

//     if (filter === "1week") {
//       noOfDays = 6;
//     } else if (filter === "2week") {
//       noOfDays = 13;
//     } else if (filter === "3week") {
//       noOfDays = 20;
//     } else if (filter === "4week") {
//       noOfDays = 27;
//     }

//     for (let i = noOfDays; i >= 0; i--) {
//       const d = new Date();
//       d.setDate(d.getDate() - i);

//       const mm = String(d.getMonth() + 1).padStart(2, "0");
//       const dd = String(d.getDate()).padStart(2, "0");
//       const yyyy = d.getFullYear();

//       last7Days.push(`${mm}-${dd}-${yyyy}`);
//     }

//     const aggResult = await Trips.aggregate([
//       {
//         $facet: {
//           // 1️⃣ Created bookings
//           createdBookings: [
//             {
//               $match: {
//                 createdAt: {
//                   $gte: new Date(
//                     new Date().setDate(new Date().getDate() - noOfDays),
//                   ),
//                 },
//               },
//             },
//             {
//               $group: {
//                 _id: {
//                   $dateToString: {
//                     format: "%m-%d-%Y",
//                     date: "$createdAt",
//                   },
//                 },
//                 count: { $sum: 1 },
//               },
//             },
//           ],

//           // 2️⃣ Scheduled bookings
//           scheduledBookings: [
//             { $unwind: "$tripdata" },
//             {
//               $match: {
//                 "tripdata.scheduledDate": { $in: last7Days },
//               },
//             },
//             {
//               $group: {
//                 _id: "$tripdata.scheduledDate",
//                 count: { $sum: 1 },
//               },
//             },
//           ],
//         },
//       },
//     ]);

//     const { createdBookings, scheduledBookings } = aggResult[0];

//     const finalResult = last7Days.map((date) => ({
//       name: date,
//       bookings: createdBookings.find((c) => c._id === date)?.count || 0,
//       pickups: scheduledBookings.find((s) => s._id === date)?.count || 0,
//     }));
//     return res.status(200).json(finalResult);
//   } catch (error) {
//     console.log(error);

//     return res.status(500).json(error);
//   }
// };

// module.exports = { AdminDashboardItems };
