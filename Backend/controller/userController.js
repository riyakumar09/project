const User = require("../model/userModel");

const loginUser = async (req, res) => {
  const { mobileNumber } = req.body;

  if (!mobileNumber) {
    return res.status(400).json({ message: "Mobile number is required" });
  }

  try {
    let user = await User.findOne({ mobileNumber });

    if (user) {
      res.status(200).json({
        message: "Login successful",
        user,
      });
    } else {
      user = await User.create({ mobileNumber });
      res.status(201).json({
        message: "Registration successful",
        user,
      });
    }
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { loginUser };
console.log("userController are working");
