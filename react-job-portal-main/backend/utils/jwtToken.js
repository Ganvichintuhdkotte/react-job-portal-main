export const sendToken = (user, statusCode, res, message) => {
  const token = user.getJWTToken();

  const cookieExpire = process.env.COOKIE_EXPIRE || 7; // ✅ fallback

  const options = {
    expires: new Date(
      Date.now() + cookieExpire * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
    path: "/",
  };

  res
    .status(statusCode)
    .cookie("token", token, options)
    .json({
      success: true,
      user,
      message,
      token,
    });
};