import * as userService from "../services/user.service.js"

export const getUsers = async (req, res, next) => {
  try {
    const { search } = req.query;
    const users = await userService.getAllUsers(search);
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

export const uploadUserImage = async (req, res, next) => {
	try {
		const file = req.file

		res.json({
			message: "File uploaded",
			filename: file.filename,
			path: file.path,
		})
	} catch (error) {
		next(error)
	}
}