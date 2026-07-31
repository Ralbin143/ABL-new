/**
 * Mail adapter — thin wrapper around existing Gmail controller helpers
 * so modules depend on infrastructure, not controllers.
 */
const {
  handleSendEmail,
  handleSendEmailAttachment,
} = require("../../controllers/gmail_controller/GmailController");

module.exports = {
  sendMail: handleSendEmail,
  sendMailWithAttachment: handleSendEmailAttachment,
};
