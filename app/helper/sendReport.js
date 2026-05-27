const transporter = require("../config/emailConfig");

// Send a generic HTML email
const sendEmailWithHTML = async (to, subject, htmlContent) => {
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to,
    subject,
    html: htmlContent,
  });
};


module.exports = { sendEmailWithHTML };