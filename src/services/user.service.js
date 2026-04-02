// import * as userRepository from "../repositories/user.repository.js"
// import { PhoneNumberCheck } from "../..uploads/validators/phoneNumber.validator.js";

// export const getUsers = async (query) => {
// 	const filters = {}

// 	if (query.age) {
// 		filters.age = query.age
// 	}

// 	if (query.name) {
// 		filters.name = query.name
// 	}
	
// 	if (query.email) {
// 		filters.email = query.email
// 	}

// 	if (query.phoneNumber) {
// 		filters.phoneNumber = query.phoneNumber 
// 	}

// 	const page = parseInt(query.page, 10) || 1
// 	const limit = parseInt(query.limit, 10) || 10

// 	return userRepository.findUsers(filters, page, limit)
// }


// export const getUserById = async (id) => {
// 	const user = await userRepository.findUserById(id)

// 	if (!user) {
// 		const error = new Error("User not found")
// 		error.statusCode = 404
// 		throw error
// 	}

// 	return user
// }

// export const createUser = async (data) => {
// 	const { name, email, age, phoneNumber } = data

// 	if (!name || !email || !age || !phoneNumber) {
// 		const error = new Error("All fields are required")
// 		error.statusCode = 400
// 		throw error
// 	}

// 	const existingUser = await userRepository.findUserByEmail(email)

// 	if (existingUser) {
// 		const error = new Error("Email already exists")
// 		error.statusCode = 400
// 		throw error
// 	} 

// 	if (!PhoneNumberCheck(phoneNumber)) {
//     const error = new Error("Invalid phone format! Must be +998XXXXXXXXX");
//     error.statusCode = 400;
//     throw error;
//   }

// 	return userRepository.createUser({ name, email, age, phoneNumber })
// }

// export const deleteUser = async (id) => {
// 	const deletedUser = await userRepository.deleteUserById(id)

// 	if (!deletedUser) {
// 		const error = new Error("User not found")
// 		error.statusCode = 404
// 		throw error
// 	}

// 	return deletedUser
// }

import * as userRepository from "../repositories/user.repository.js";
import { validatePhone } from "../../uploads/validators/phoneNumber.validator.js";

export const getUsers = async (query) => {
  const filters = {};

  if (query.age) filters.age = query.age;
  if (query.name) filters.name = query.name;
  if (query.email) filters.email = query.email;
  if (query.phoneNumber) filters.phoneNumber = query.phoneNumber;

  const page = parseInt(query.page, 10) || 1;
  const limit = parseInt(query.limit, 10) || 10;

  return userRepository.findUsers(filters, page, limit);
};

export const getUserById = async (id) => {
  const user = await userRepository.findUserById(id);

  if (!user) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return user;
};

export const createUser = async (data) => {
  const { name, email, age, phoneNumber } = data;

  if (!name || !email || !age || !phoneNumber) {
    const error = new Error("All fields are required (name, email, age, phoneNumber)");
    error.statusCode = 400;
    throw error;
  }

  if (!validatePhone(phoneNumber)) {
    const error = new Error("Invalid phone format! Must be +998XXXXXXXXX");
    error.statusCode = 400;
    throw error;
  }

  const existingUser = await userRepository.findUserByEmail(email);
  if (existingUser) {
    const error = new Error("Email already exists");
    error.statusCode = 400;
    throw error;
  }

  return userRepository.createUser({ name, email, age, phoneNumber });
};

export const deleteUser = async (id) => {
  const deletedUser = await userRepository.deleteUserById(id);

  if (!deletedUser) {
    const error = new Error("User not found");
    error.statusCode = 404;
    throw error;
  }

  return deletedUser;
};