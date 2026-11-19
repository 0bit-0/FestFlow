const { DataTypes } = require("sequelize");
const sequelize = require("../db/sequelize.js");

const Payment = sequelize.define("Payment", {
  festId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  registrationId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  // set when the payment is for a ticket instead of a registration
  ticketId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  receiptNo: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  currency: {
    type: DataTypes.STRING(3),
    allowNull: false,
    defaultValue: "INR"
  },

  paymentMode: {
    type: DataTypes.ENUM("Online", "Cash", "UPI", "BankTransfer", "Cheque"),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM("Pending", "Paid", "Failed", "Refunded", "PartiallyRefunded"),
    allowNull: false,
    defaultValue: "Pending"
  },

  // online gateway fields (Razorpay etc.)
  gateway: {
    type: DataTypes.STRING(30)
  },
  gatewayOrderId: {
    type: DataTypes.STRING(100)
  },
  gatewayPaymentId: {
    type: DataTypes.STRING(100)
  },
  gatewaySignature: {
    type: DataTypes.STRING(255)
  },

  // offline collection fields
  referenceNo: {
    type: DataTypes.STRING(100)
  },
  collectedBy: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  collectedAt: {
    type: DataTypes.DATE
  },

  paidAt: {
    type: DataTypes.DATE
  },
  refundedAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0
  },
  refundedAt: {
    type: DataTypes.DATE
  },
  notes: {
    type: DataTypes.STRING(255)
  },
}, {
  tableName: "payments",
  timestamps: true,
  indexes: [
    { fields: ["festId"] },
    { fields: ["registrationId"] },
    { fields: ["status"] },
    { fields: ["gatewayOrderId"] }
  ]
});

module.exports = Payment;
