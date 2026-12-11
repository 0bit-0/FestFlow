const HIDDEN_FIELDS = ["password", "resetToken", "resetTokenExpiry"];

// Never send password or reset-token fields to the client
function toSafeUser(user) {
  const plain = typeof user.get === "function" ? user.get({ plain: true }) : { ...user };
  HIDDEN_FIELDS.forEach((field) => delete plain[field]);
  return plain;
}

module.exports = { toSafeUser };