const AdminNewUserCreationMailTemplate = ({ fullName, email, phone }) => {
  return `<table width="100%" style="background-color: #f7f7f7;" bgcolor="#f7f7f7">
  <tbody>
    <tr>
      <td></td>
      <td width="600">
        <div style="margin: 0 auto; padding: 70px 0; width: 100%; max-width: 600px;">
          <table border="0" cellpadding="0" cellspacing="0" height="100%" width="100%">
            <tbody>
              <tr>
                <td align="center" valign="top">
                  <div></div>
                  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #fff; border: 1px solid #dedede; border-radius: 3px;" bgcolor="#fff">
                    <tbody>
                      <tr>
                        <td align="center" valign="top">
                          <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #000000; color: #fff; font-weight: bold; font-family: 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif; border-radius: 3px 3px 0 0;" bgcolor="#0c9991">
                            <tbody>
                              <tr>
                                <td style="padding: 36px 48px; display: block;">
                                  <h1 style="font-family: 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif; font-size: 28px; font-weight: 400; line-height: 150%; margin: 0; text-align: left; color: #fff;">
                                    New User Registered
                                  </h1>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td align="center" valign="top">
                          <table border="0" cellpadding="0" cellspacing="0" width="100%">
                            <tbody>
                              <tr>
                                <td valign="top" style="background-color: #fff;" bgcolor="#fff">
                                  <table border="0" cellpadding="20" cellspacing="0" width="100%">
                                    <tbody>
                                      <tr>
                                        <td valign="top" style="padding: 48px 48px 32px;">
                                          <div style="color: #636363; font-family: 'Helvetica Neue', Helvetica, Roboto, Arial, sans-serif; font-size: 15px; line-height: 160%; text-align: left;">
                                            <p style="margin-bottom:18px;"><strong>A new user has registered on All Black Limo.</strong></p>
                                            <table style="background: #fafbfc; border-radius: 6px; padding: 16px; margin-bottom: 22px; width: 100%; font-size: 14px;">
                                              <tbody>
                                                <tr>
                                                  <td style="padding: 8px 0;"><strong>Name:</strong></td>
                                                  <td style="padding: 8px 0;">${fullName}</td>
                                                </tr>
                                                <tr>
                                                  <td style="padding: 8px 0;"><strong>Email:</strong></td>
                                                  <td style="padding: 8px 0;">${email}</td>
                                                </tr>
                                                <tr>
                                                  <td style="padding: 8px 0;"><strong>Phone:</strong></td>
                                                  <td style="padding: 8px 0;">${
                                                    phone || "N/A"
                                                  }</td>
                                                </tr>
                                                <!-- Add additional fields as needed -->
                                              </tbody>
                                            </table>
                                            <p>If you have any questions or need further details, please contact support at <a href="mailto:${
                                              process.env.CONTACT_EMAIL
                                            }" style="color: #0c9991; text-decoration: underline;">${
    process.env.CONTACT_EMAIL
  }</a>.</p>
                                            <p style="margin-top:28px;">Best regards,<br>All Black Limo Admin Team</p>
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
};

module.exports = { AdminNewUserCreationMailTemplate };
