import jwt from "jsonwebtoken";

const isAuth = (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized"
      });
    }

    const verifyToken = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.userId = verifyToken.userId;

    next();

  } catch (error) {
    console.error("Error in isAuth:", error);

    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
};

export { isAuth };
