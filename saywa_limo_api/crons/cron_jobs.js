const cron = require("node-cron");

cron.schedule("*/15 * * * *", async () => {
  console.log("Running reminder check...");

  return;

  //   const now = new Date();
  //   const targetTime = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  //   const bookings = await Booking.find({
  //     bookingDate: { $lte: targetTime, $gte: now },
  //     reminderSent: false,
  //   });

  //   for (const booking of bookings) {
  //     try {
  //       await sendReminder(booking.customerEmail, booking.bookingDate);
  //       booking.reminderSent = true;
  //       await booking.save();
  //       console.log("Reminder sent to:", booking.customerEmail);
  //     } catch (err) {
  //       console.error("Error sending reminder:", err);
  //     }
  //   }
});
