import User from "../../model/userModel.js";

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    // Authorization check
    if (req.user.role !== "admin" && req.user.id !== id) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    const user = await User.findById(id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User fetched successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
