import { Router } from "express";
const router = Router();

router.post("/send-otp", (req, res) => {
  console.log("🔥 NEW SEND OTP ROUTE HIT");
  res.status(200).json({
    success: true,
    code: "OTP_SENT",
    otp: "1234"
  });
});

router.post("/verify-otp", (req, res) => {
  const { otp } = req.body;

  if (otp !== "1234") {
    return res.status(400).json({
      success: false,
      code: "INVALID_OTP"
    });
  }

  res.status(200).json({
    success: true,
    code: "LOGIN_SUCCESS"
  });
});

export default router;
