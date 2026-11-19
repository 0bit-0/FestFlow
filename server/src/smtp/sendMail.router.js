const express = require("express");
const sendMailController = require('./sendmail.controller.js');

const smtp = express.Router();

smtp.post("/sendemail", sendMailController);

module.exports = smtp;
