function errorMiddleware(error, req, res, next) {
  console.error("========================================");
  console.error("SERVER ERROR");
  console.error("========================================");

  console.error("Message:", error.message);
  console.error("Method:", req.method);
  console.error("URL:", req.originalUrl);

  if (process.env.NODE_ENV !== "production") {
    console.error("Stack:", error.stack);
  }

  console.error("========================================");

  if (error.name === "ValidationError") {
    const errors = {};

    Object.keys(error.errors).forEach(
      (field) => {
        errors[field] =
          error.errors[field].message;
      }
    );

    return res.status(400).json({
      success: false,

      message:
        "Validation failed.",

      errors,
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      success: false,

      message:
        `Invalid value for ${error.path}.`,

      field: error.path,

      value: error.value,
    });
  }


  if (
    error.code === 11000
  ) {
    const fields =
      Object.keys(
        error.keyValue || {}
      );

    return res.status(409).json({
      success: false,

      message:
        "A record with this information already exists.",

      fields,
    });
  }


  if (
    error.name ===
    "JsonWebTokenError"
  ) {
    return res.status(401).json({
      success: false,

      message:
        "Invalid authentication token.",
    });
  }


  if (
    error.name ===
    "TokenExpiredError"
  ) {
    return res.status(401).json({
      success: false,

      message:
        "Authentication token has expired.",
    });
  }

  const statusCode =
    error.statusCode || 500;


  return res.status(
    statusCode
  ).json({
    success: false,

    message:
      error.message ||
      "Internal server error.",

    ...(process.env.NODE_ENV !==
      "production" && {
      stack: error.stack,
    }),
  });
}


module.exports =
  errorMiddleware;