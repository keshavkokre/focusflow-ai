const test = require("node:test");
const assert = require("node:assert/strict");
const { generateOTP, generateOTPWithExpiry, verifyOTP } = require("./src/utils/otpService");

test("password reset OTP is six numeric digits", () => {
  const otp = generateOTP();
  assert.match(otp, /^\d{6}$/);
});

test("password reset OTP accepts a matching unexpired code and rejects wrong or expired codes", () => {
  const { otp, expiry } = generateOTPWithExpiry(15);
  assert.equal(verifyOTP(otp, otp, expiry).valid, true);
  assert.equal(verifyOTP(otp === "000000" ? "000001" : "000000", otp, expiry).valid, false);
  assert.equal(verifyOTP(otp, otp, Date.now() - 1).valid, false);
  assert.equal(verifyOTP(otp, null, expiry).valid, false);
});
