const express = require('express')
const { registerUser, loginUser } = require('./controllers/AuthController')
const { createTask, getTasks, updateTask, deleteTask } = require('./controllers/TaskController')

const router = express.Router()

// router.post('/register', registerUser)

// router.post('/login', loginUser)

router.post("/createTask", createTask)

router.get("/getTasks", getTasks)

router.put("/updateTask/:id", updateTask)

router.delete("/deleteTask/:id", deleteTask)


module.exports = router
