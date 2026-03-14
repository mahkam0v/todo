import * as userService from "../services/user.service.js"

// export const getUsers = async (req, res, next) => {
// 	try {
// 		const users = await userService.getAllUsers()
// 		res.json(users)
// 	} catch (error) {
// 		next(error)
// 	}
// }

export const getUsers = async (req, res, next) => {
  try {
    const { search } = req.query; // 1. Postmandagi "Ali"ni ushladik
    const users = await userService.getAllUsers(search); // 2. Uni Servicega berdik
    res.json(users);
  } catch (error) {
    next(error);
  }
}
export const getUser = async (req, res, next) => {
	try {
		const user = await userService.getUserById(req.params.id)
		res.json(user)
	} catch (error) {
		next(error)
	}
}

export const createUser = async (req, res, next) => {
	try {
		const user = await userService.createUser(req.body)
		res.status(201).json(user)
	} catch (error) {
		next(error)
	}
}

export const deleteUser = async (req, res, next) => {
	try {
		const deletedUser = await userService.deleteUser(req.params.id)

		res.json({
			message: "User deleted",
			user: deletedUser,
		})
	} catch (error) {
		next(error)
	}
}