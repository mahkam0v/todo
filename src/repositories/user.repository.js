// import User from "../models/user.model.js"

// export const findAllUsers = async () => {
// 	return User.find()
// }

// export const findUserById = async (id) => {
// 	return User.findById(id)
// }

// export const findUserByEmail = async (email) => {
// 	return User.findOne({ email })
// }

// export const createUser = async (data) => {
// 	return User.create(data)
// }

// export const deleteUserById = async (id) => {
// 	return User.findByIdAndDelete(id)
// }

// export const findAllUsers = async (searchQuery) => {
//   const filter = {};
  
//   if (searchQuery) {
//     // 'i' - harflarni katta-kichikligiga qaramaydi (A va a bir xil)
//     filter.name = { $regex: searchQuery, $options: 'i' }; 
//   }

//   return await User.find(filter);
// }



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

