const workingHoursOnly = (start = 8, end = 17) => {
  return (req, res, next) => {
    const hour = new Date().getHours();

    if (hour < start || hour > end) {
      return res
        .status(403)
        .json({ message: "Outside working hours " });
    }

    next();
  };
};

module.exports = workingHoursOnly;
