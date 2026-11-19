const sendMail = require("../sendMail.service.js");
const Member = require('../../members/member.schema.js')
const Template = require('../../whatsappTemplates/whatsappTemplates.schema.js')
const Plan = require('../../plans/plans.schema.js')


function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

async function sendMailProvider(req,res)
{
    const { memberid ,templateid ,message } = req.body;
    console.log("Request Body:", req.body);

  try {

      const member = await Member.findByPk(memberid)
                    if (!member) {
                    return res.status(400).json({ message: "Invalid member" });
                    }
      const template = await Template.findByPk(templateid)
                    if (!template) {
                    return res.status(400).json({ message: "Invalid template" });
                    }
      const plan = await Plan.findByPk(member.planId)
                    if (!plan) {
                    return res.status(400).json({ message: "Invalid Plan" });
                    }              

    let emailBody = message; 
    const replacements = {
      "#name#": member.fullname,
      "#email#": member.email, 
      "#phone#" : member.mobile,
      "#amount#": "$"+plan.cost,
      "#duedate#" : formatDate(member.planexpiry),
    };

    for (const key in replacements) {
      emailBody = emailBody.replaceAll(key, replacements[key]);
    }
    await sendMail({
      to: member.email,
      subject: template.title,
      html: emailBody,
    });

    res.status(200).json({ message: "Email sent successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Email failed" });
  }

}

module.exports = sendMailProvider ;