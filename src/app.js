import express from "express"
import dotenv from "dotenv"
import { connectDB } from "./config/db.js"
import userRoutes from "./routes/user.routes.js"
import todoRoutes from "./routes/todo.routes.js" 
import noteRoutes from "./routes/note.routes.js"

dotenv.config()

const app = express()

app.use(express.json())


app.use("/api/users", userRoutes)
app.use("/api/todos", todoRoutes) 
app.use("/api/notes", noteRoutes)
app.use("/uploads", express.static("uploads"))



const PORT = process.env.PORT || 3000

const startServer = async () => {
  await connectDB()

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
}

startServer()