import User from "../models/user.js";

// MY PROFILE
export const myProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json(user);
};

// UPDATE PROFILE
export const updateProfile = async (req, res) => {
  const updatedUser = await User.findByIdAndUpdate(
    req.user.id,
    req.body,
    { new: true }
  ).select("-password");

  res.json(updatedUser);
};

// LIST & SEARCH USERS
export const getUsers = async (req, res) => {
  const search = req.query.search || "";

  const users = await User.find({
    name: { $regex: search, $options: "i" }
  }).select("-password");

  res.json(users);
};

// ADMIN DELETE USER
export const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted successfully" });
};
