const express = require("express");
const router = express.Router();
const ExcelJS = require("exceljs");
const Customers = require("../models/Customers");

const {
  signUpWithEmail,
  signUpWithGoogle,
  updateUserPhone,
  newSignature,
  findCustomer,
  updateCustomer,
  adminCustomerList,
  liveSearch,
  liveCustomersCount,
  adminSignUpWithEmail,
  updateCustomerModal,
  checkExistonDB,
  walletBalance,
  updateCustomerMobile,
  findCustomerEmail,
  checkExistonDBMobile,
  updateCustomerDetailsFromAdmin,
  generateResetPasswordLink,
  resetPassword,
} = require("../controllers/customers/Customers");
const {
  addFcm,
  sentPasswordResetLink,
} = require("../controllers/customers/MobileCustomerController");

router.post("/signup_with_email", signUpWithEmail);
router.post("/admin_signup_with_email", adminSignUpWithEmail);
router.post("/checkexist_db", checkExistonDB);
router.post("/checkexist_db_mobile", checkExistonDBMobile);
router.post("/signup_with_google", signUpWithGoogle);
router.post("/update_user_phone", updateUserPhone);
router.post("/new_signature", newSignature);
router.post("/find_customer", findCustomer);
router.post("/find_customer-email", findCustomerEmail);
router.post("/client-update", updateCustomerDetailsFromAdmin);
// router.post("/client-update", updateCustomer);
router.post("/update_customer_profile", updateCustomerModal);
router.post("/update_customer_profile-mobile", updateCustomerMobile);
router.post("/list_customers", adminCustomerList);
router.post("/live_search_customers", liveSearch);
router.get("/live-customers-count", liveCustomersCount);
router.post("/get-wallet-balance", walletBalance);
router.post("/update-fcm", addFcm);

router.post("/send-password", generateResetPasswordLink);
router.post("/reset-password", resetPassword);

router.get("/download", async (req, res) => {
  try {
    const result = await Customers.find();

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("User List");

    worksheet.columns = [
      { header: "Customer Name", key: "fullName", width: 15 },
      { header: "Email", key: "email", width: 15 },
      { header: "Contact No", key: "contact_no", width: 20 },
      { header: "Wallet Balance", key: "wallet_balance", width: 15 },
      { header: "Created On", key: "created_at", width: 15 },
    ];

    worksheet.getRow(1).eachCell((cell) => {
      cell.font = { bold: true };
    });

    result.forEach((custData) => {
      console.log(custData);

      worksheet.addRow(custData.toObject());
    });

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=users_list.xlsx`
    );

    // Send file
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.log(error);

    return res.status(500).json(error);
  }
});
module.exports = router;
