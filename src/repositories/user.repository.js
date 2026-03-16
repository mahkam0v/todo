import User from "../models/user.model.js"

export const findAllUsers = async (searchQuery) => {
  const filter = {};
  
  if (searchQuery) {
    filter.name = { $regex: searchQuery, $options: 'i' }; 
  }

  return await User.find(filter);
}

export const findUserById = async (id) => {
  return User.findById(id)
}

export const findUserByEmail = async (email) => {
  return User.findOne({ email })
}

export const createUser = async (data) => {
  return User.create(data)
}

export const deleteUserById = async (id) => {
  return User.findByIdAndDelete(id)
}	

