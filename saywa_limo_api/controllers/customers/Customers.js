const asyncHandler = require("express-async-handler");
const Customers = require("../../models/Customers");
const nodemailer = require("nodemailer");
const { handleSendEmail } = require("../gmail_controller/GmailController");
const { response } = require("express");
const {
  AdminNewUserCreationMailTemplate,
} = require("../admin_email_templates/AdminNewUserCreationMailTemplate");
const stripe = require("stripe")(process.env.STRIPE_KEY);
const admin = require("firebase-admin");
const serviceAccount = require("../../all-black-limo-72492-firebase-adminsdk.json");
const {
  signUpWithEmailEMailTemplate,
} = require("../email_templates/SignUpWithEmailEmailTemplate");
const {
  ResetPasswordLinkMailTemplate,
} = require("../email_templates/ResetPasswordLinkMailTemplate");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const signUpWithEmail = asyncHandler(async (req, res) => {
  const { email, password, firstName, lastName, addressLine4 } = req.body;
  try {
    // check user exists
    const query = { email: req.body.email };
    const checkExist = await Customers.findOne(query);
    if (checkExist) {
      //  return res.status(200).json("Exist");
    } else {
      try {
        const userRecord = await admin.auth().getUserByEmail(email);
        await admin.auth().deleteUser(userRecord.uid);
      } catch (error) {
        console.log(error);
      }

      //    return res.status(200).json("NotExist");
    }
    // Create Firebase Account

    const firebaseAccount = await admin
      .auth()
      .createUser({ email, password, displayName: firstName + " " + lastName });

    // Create Stripe Account
    const customer = await stripe.customers.create({
      name: firstName + " " + lastName,
      email: req.body.email,
      phone: req.body.contactNumber,
    });

    const { addressLine1, addressLine2, addressLine3, zipCode } = req.body;

    // Update DB
    const new_customer = new Customers({
      user_id: firebaseAccount?.uid,
      stripeId: customer.id,
      fullName: firstName + " " + lastName,
      firstName,
      lastName,
      email: req.body.email,
      contact_no: req.body.contactNumber,
      userImage: req.body.userImage,
      addressLine1,
      addressLine2,
      addressLine3,
      addressLine4,
      zipCode,
    });
    await new_customer
      .save()
      .then((response) => {
        const mailData = signUpWithEmailEMailTemplate({
          customerName: firstName + " " + lastName,
        });

        const emailData = {
          from: "bookings@fluffnfolde.com",
          to: req.body.email,
          subject: "Welcome to All Black Limo – Your Account Has Been Created",
          text: `<div>${mailData}<div>`,
        };

        const adminEmailData = {
          from: process.env.CONTACT_EMAIL,
          to: process.env.ADMIN_MAIL,
          subject: "New Customer Signed Up",
          text: AdminNewUserCreationMailTemplate({
            fullName: firstName + " " + lastName,
            email: req.body.email,
            phone: req.body.contactNumber,
          }),
        };

        handleSendEmail(adminEmailData);

        handleSendEmail(emailData);
        return res.status(200).json({
          data: response,
        });
      })
      .catch((err) => {
        return res.status(500).json({
          message: err,
        });
      });
  } catch (error) {
    return res.status(400).json({
      message: error,
    });
  }
});

const adminSignUpWithEmail = asyncHandler(async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;
  const { firstName, lastName } = req.body;
  const displayName =
    `${firstName || ""} ${lastName || ""}`.trim() ||
    req.body.fullName ||
    "";

  try {
    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({
        message: "First name, last name, email, and password are required",
      });
    }

    const query = { email: req.body.email };
    const checkExist = await Customers.findOne(query);

    if (checkExist) {
      return res.status(400).json({ message: "Email already exists" });
    }

    try {
      const userRecord = await admin.auth().getUserByEmail(email);
      await admin.auth().deleteUser(userRecord.uid);
    } catch (error) {
      // No existing Firebase user — continue creating
    }

    const firebaseAccount = await admin
      .auth()
      .createUser({ email, password, displayName });

    const customer = await stripe.customers.create({
      name: displayName,
      email: req.body.email,
      phone: req.body.contactNumber,
    });

    const new_customer = new Customers({
      user_id: firebaseAccount?.uid,
      stripeId: customer.id,
      fullName: displayName,
      firstName,
      lastName,
      email: req.body.email,
      contact_no: req.body.contactNumber,
    });

    await new_customer
      .save()
      .then((response) => {
        // mail setup

        const mailData = `<table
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
                                    Account Created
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
                                               
                                                 <p>Dear ${firstName} ${lastName},</p>
          <p>Your account has been successfully created. Welcome to All Black Limo! We are excited to have you on board.</p>
           
          <p>Thank you for choosing All Black Limo. If you have any questions or need assistance, feel free to contact our support team at <a href="mailto:${process.env.CONTACT_EMAIL}">${process.env.CONTACT_EMAIL}</a>.</p>
          <p>Best regards,<br>All Black Limo</p>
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

        const emailData = {
          from: process.env.CONTACT_EMAIL || process.env.NO_REPLY,
          to: req.body.email,
          subject: "Account Created",
          text: `<div>${mailData}<div>`,
        };

        handleSendEmail(emailData);
        return res.status(200).json({
          data: response,
        });
      })
      .catch((err) => {
        return res.status(500).json({
          message: err,
        });
      });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: error,
    });
  }
});

const signUpWithGoogle = asyncHandler(async (req, res) => {
  const matchQuery = {
    email: req.body.email,
  };

  const { firstName, lastName } = req.body;

  const { addressLine1, addressLine2, addressLine3, addressLine4, zipCode } =
    req.body;

  try {
    const checkExists = await Customers.find(matchQuery);

    if (checkExists.length === 0) {
      const customer = await stripe.customers.create({
        name: firstName + " " + lastName,
        email: req.body.email,
        phone: req.body.phoneNumber,
      });

      const new_customer = new Customers({
        user_id: req.body.uid,
        stripeId: customer.id,
        fullName: firstName + " " + lastName,
        firstName,
        lastName,
        email: req.body.email,
        contact_no: req.body.phoneNumber,
        userImage: req.body.userImage,
        avatar: req.body.avatar,
        addressLine1,
        addressLine2,
        addressLine3,
        addressLine4,
        zipCode,
      });
      const data = await new_customer.save();

      const mailData = `<table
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
                                    Account Created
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
                                               
                                                 <p>Dear ${firstName} ${lastName},</p>
          <p>Your account has been successfully created. Welcome to All Black Limo! We are excited to have you on board.</p>
         
           
          <p>Thank you for choosing All Black Limo. If you have any questions or need assistance, feel free to contact our support team at <a href="mailto:${process.env.CONTACT_EMAIL}">${process.env.CONTACT_EMAIL}</a>.</p>
          <p>Best regards,<br>All Black Limo</p>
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

      const emailData = {
        from: "bookings@fluffnfolde.com",
        to: req.body.email,
        subject: "Account Created",
        text: `<div>${mailData}<div>`,
      };

      handleSendEmail(emailData);

      const adminEmailData = {
        from: process.env.CONTACT_EMAIL,
        to: process.env.ADMIN_MAIL,
        subject: "New Customer Signed Up",
        text: AdminNewUserCreationMailTemplate({
          fullName: req.body.fullName,
          email: req.body.email,
          phone: req.body.phoneNumber,
        }),
      };

      handleSendEmail(adminEmailData);
    }
    const userData = await Customers.find(matchQuery);

    return res.status(200).json(userData);
  } catch (error) {
    return res.status(400).json({
      message: error,
    });
  }
});

const checkExistonDB = asyncHandler(async (req, res) => {
  const query = { email: req.body.email };

  try {
    const checkExist = await Customers.findOne(query);
    if (checkExist) {
      return res.status(200).json("Exist");
    } else {
      return res.status(200).json("NotExist");
    }
  } catch (error) {
    return res.status(500).json({ message: "internal Server Error" });
  }
});

const checkExistonDBMobile = asyncHandler(async (req, res) => {
  const query = { contact_no: req.body.phoneNumber };

  try {
    const checkExist = await Customers.findOne(query);
    console.log(checkExist);

    if (checkExist) {
      return res.status(200).json("Exist");
    } else {
      return res.status(200).json("NotExist");
    }
  } catch (error) {
    return res.status(500).json({ message: "internal Server Error" });
  }
});

const updateUserPhone = asyncHandler(async (req, res) => {
  const query = {
    user_id: req.body.uid,
  };
  const data = {
    $set: {
      contact_no: req.body.phone,
    },
  };

  const getStripeID = await Customers.find(query);

  await stripe.customers.update(getStripeID[0].stripeId, {
    phone: req.body.phone,
    metadata: {
      key: "updated_value",
    },
  });

  await Customers.updateOne(query, data);
  Customers.find(query).then((result) => {
    // mail setup
    let transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE,
      host: process.env.EMAIL_HOST_NAME,
      port: process.env.EMAIL_PORT,
      secure: true, // true for 465, false for other ports
      auth: {
        user: process.env.AUTH_EMAIL_USER,
        pass: process.env.AUTH_EMAIL_PASSWORD,
      },
    });

    //   Mail Data
    const mailOptions = {
      from: `"All Black Limo" <${process.env.NO_REPLY}>`,
      to: req.body.email,
      subject: "All Black Limo Contact Number reset",
      html: `<div style="padding: 20px;">
    <p style="text-align: left;">Dear user,</p>
    <p style="text-align: left;">We hope this message finds you well. Thank you for choosing All Black Limo for your upcoming trip. We are delighted to inform you that the your contact number has been updated.</p>
    <p>Updatd Contact Number : ${req.body.phone}</p>
    <p>Should you have any specific requirements or if there are changes to your travel plans, please feel free to contact our customer support at [Customer Support Email/Phone].</p>
    <p>Your satisfaction and safety are our top priorities, and we assure you that our driver will provide you with a comfortable and secure journey.</p>
    <p>Thank you for choosing All Black Limo. We look forward to serving you and ensuring a seamless travel experience.</p>
    <p>Best regards,</br>All Black Limo Support Team</p>
  </div>`,
    };

    //   Send Action
    transporter.sendMail(mailOptions);
    return res.status(200).json({
      data: result,
    });
  });
});
const newSignature = asyncHandler(async (req, res) => {
  const query = {
    user_id: req.body.customer_id,
  };
  const data = {
    signature: req.body.signature,
    documentStatus: "",
  };
  await Customers.findOneAndUpdate(query, data);
  Customers.find(query).then((result) => {
    return res.status(200).json({
      data: result,
    });
  });
});
const findCustomer = asyncHandler(async (req, res) => {
  try {
    const query = {
      user_id: req.body.customer_id,
    };

    const result = await Customers.find(query);

    return res.status(200).json({ data: result });
  } catch (error) {
    return res.status(500).json(error);
  }
});

const findCustomerEmail = asyncHandler(async (req, res) => {
  try {
    const query = {
      email: req.body.email,
    };

    const result = await Customers.find(query);

    return res.status(200).json(result);
  } catch (error) {}
});

const updateCustomer = async (req, res) => {
  try {
    const query = {
      _id: req.body.id,
    };

    const update = {
      $set: {
        fullName: req.body.name,
        email: req.body.email,
        contact_no: req.body.contactNo,
      },
    };

    // const getStripeID = await Customers.find(query);

    // await stripe.customers.update(getStripeID[0].stripeId, {
    //   phone: req.body.contactNo,
    //   metadata: {
    //     key: "updated_value",
    //   },
    // });

    const result = await Customers.updateOne(query, update);

    if (result.modifiedCount === 0) {
      return res.status(404).json({ message: "Customer not found" });
    }
    const updatedData = await Customers.find();

    return res
      .status(200)
      .json({ message: "Customer updated successfully", data: updatedData });
  } catch (error) {
    console.log(error);

    return res.status(500).json({ message: "Internal server error" });
  }
};

const updateCustomerModal = async (req, res) => {
  try {
    const query = {
      user_id: req.body.cid,
    };
    const firstName = (req.body.firstName || "").trim();
    const lastName = (req.body.lastName || "").trim();
    const contactNo = String(req.body.contactNo || "").replace(/\D/g, "");

    if (!firstName || !lastName) {
      return res
        .status(400)
        .json({ message: "First name and last name are required" });
    }
    if (!contactNo || contactNo.length < 8) {
      return res
        .status(400)
        .json({ message: "Valid contact number is required" });
    }

    const $set = {
      fullName: `${firstName} ${lastName}`.trim(),
      firstName,
      lastName,
      contact_no: contactNo,
      addressLine1: req.body.addressLine1,
      addressLine2: req.body.addressLine2,
      addressLine3: req.body.addressLine3,
      addressLine4: req.body.addressLine4,
      zipCode: req.body.zipCode,
    };

    // Only overwrite email when explicitly provided
    if (req.body.email) {
      $set.email = req.body.email;
    }

    await Customers.updateOne(query, { $set });

    return res.status(200).json({ message: "Customer updated successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

const updateCustomerMobile = async (req, res) => {
  try {
    const query = {
      user_id: req.body.cid,
    };

    const update = {
      $set: {
        fullName: req.body.name,
        email: req.body.email,
        contact_no: req.body.contactNo,
        addressLine1: req.body.addressLine1,
        addressLine2: req.body.addressLine2,
        addressLine3: req.body.addressLine3,
        zipCode: req.body.zipCode,
      },
    };

    const result = await Customers.updateOne(query, update);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

const adminCustomerList = asyncHandler(async (req, res) => {
  const pageNumber = req.body.page;
  const pageSize = req.body.per_page;
  const skip = (pageNumber - 1) * pageSize;

  const regex = new RegExp(req.body.searchKey, "i");

  let query = { customerStatus: "active" };
  if (req.body.searchKey && req.body.searchKey !== "") {
    query = {
      ...query,
      $or: [{ fullName: regex }, { contact_no: regex }, { email: regex }],
    };
  }

  const total = await Customers.countDocuments(query);

  const customers = await Customers.find(query)
    .sort({ created_at: -1 })
    .skip(skip)
    .limit(pageSize)
    .select("user_id fullName contact_no customerStatus email userImage")
    .lean();

  return res.status(200).json({
    data: customers,
    pageSize,
    total,
  });
});

const liveSearch = asyncHandler(async (req, res) => {
  try {
    const regex = new RegExp(req.body.searchKey, "i");

    const data = await Customers.find({
      $or: [{ fullName: regex }, { contact_no: regex }, { email: regex }],
    });

    const dataCount = await Customers.countDocuments({
      $or: [{ fullName: regex }, { contact_no: regex }, { email: regex }],
    });

    const response = {
      data: data,
      total: dataCount,
    };

    return res.status(200).json(response);
  } catch (error) {
    return res.status(500).json(error);
  }
});

const liveCustomersCount = asyncHandler(async (req, res) => {
  const count = await Customers.countDocuments();
  return res.status(200).json({ count: count });
});

const deleteUser = async (req, res) => {
  console.log(req.body);

  try {
    const query = {
      _id: req.body.id,
    };
    await Customers.deleteOne(query);

    const checkExist = await Customers.findOne(query);
    if (checkExist) {
      //  return res.status(200).json("Exist");
      const userRecord = await admin.auth().getUserByEmail(email);
      await admin.auth().deleteUser(userRecord.uid);
      const data = {
        customerStatus: "inactive",
      };
    } else {
      try {
      } catch (error) {
        console.log(error);
      }

      //    return res.status(200).json("NotExist");
    }
    // const data = {
    //   customerStatus: "inactive",
    // };
    // await Customers.updateOne(query, data);
    const total = await Customers.countDocuments();
    const customers = await Customers.find()
      .sort({ created_at: -1 })
      .skip(0)
      .limit(10)
      .select("user_id fullName contact_no customerStatus email userImage")
      .lean();

    return res.status(200).json({
      data: customers,
      pageSize: 10,
      total,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({ message: "Internal server error" });
  }
};

const walletBalance = async (req, res) => {
  try {
    const { cust_id } = req.body;
    const result = await Customers.find({ user_id: cust_id });

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

const updateCustomerDetailsFromAdmin = async (req, res) => {
  try {
    console.log(req.body);

    const query = {
      _id: req.body.id,
    };

    const { firstName, lastName } = req.body;
    const update = {
      $set: {
        fullName: firstName + " " + lastName,
        firstName,
        lastName,
        email: req.body.email,
        contact_no: req.body.contactNo,
      },
    };

    await Customers.updateOne(query, update);

    const result = await Customers.find(query);

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const generateResetPasswordLink = async (req, res) => {
  try {
    const { email } = req.body;

    try {
      const custData = await Customers.find({ email: email });

      const checkEmailExists = await admin.auth().getUserByEmail(email);

      const link = await admin.auth().generatePasswordResetLink(email, {
        url: process.env.HOME_CLIENT_URL,
      });

      const emailData = {
        from: process.env.CONTACT_EMAIL,
        to: email,
        subject: "Reset Password",
        text: ResetPasswordLinkMailTemplate({
          customerName: custData[0]?.fullName,
          link,
        }),
      };

      handleSendEmail(emailData);
      const response = {
        message: "Success",
        type: "success",
      };

      return res.status(200).json(response);
    } catch (error) {
      const response = {
        message:
          "There is no user record corresponding to the provided identifier.",
        type: "error",
      };
      return res.status(200).json(response);
    }
  } catch (error) {
    console.log(error);

    return res.status(500).json(error);
  }
};

const resetPassword = async (req, res) => {
  try {
    const { custId, email, password } = req.body;
    const uid = custId;

    console.log(custId);

    try {
      const userData = await admin.auth().getUserByEmail(email);

      console.log(userData);

      // Update password
      await admin.auth().updateUser(userData?.uid, {
        password,
      });

      const response = {
        message: "Password reset success",
        type: "success",
      };

      return res.status(200).json(response);
    } catch (error) {
      console.log(error?.errorInfo);

      const response = {
        message: error?.errorInfo?.message,
        type: "error",
      };
      return res.status(200).json(response);
    }

    return res.status(200).json();
  } catch (error) {
    return res.status(500).json([]);
  }
};

module.exports = {
  signUpWithEmail,
  signUpWithGoogle,
  updateUserPhone,
  newSignature,
  findCustomer,
  updateCustomer,
  adminCustomerList,
  liveSearch,
  liveCustomersCount,
  updateCustomerModal,
  checkExistonDB,
  adminSignUpWithEmail,
  deleteUser,
  walletBalance,
  updateCustomerMobile,
  findCustomerEmail,
  checkExistonDBMobile,
  updateCustomerDetailsFromAdmin,
  generateResetPasswordLink,
  resetPassword,
};
