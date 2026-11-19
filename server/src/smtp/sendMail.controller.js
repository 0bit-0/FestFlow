const sendMailProvider = require("./provider/sendMail.provider.js");

async function sendMailController(req, res) {
    await sendMailProvider(req,res);
}

module.exports = sendMailController;
