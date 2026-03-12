const taskModel = require("../models/taskModel")



exports.createTask = async (req, res) => {

    try {

        let { title, description, startDate, dueDate, status, priorityLevel } = req.body

        let newTask = new taskModel({
            title,
            description,
            startDate,
            dueDate,
            status,
            priorityLevel
        })

        await newTask.save()

        res.status(201).json({
            message: "Task Created",
            newTask
        })

    } catch (error) {

        res.status(500).json({
            message: "Something wrong with server"
        })

    }

}



exports.getTasks = async (req, res) => {

    let tasks = await taskModel.find()

    res.status(200).json(tasks)

}



exports.updateTask = async (req, res) => {

    let id = req.params.id

    let updatedTask = await taskModel.findByIdAndUpdate(
        id,
        { title, description, startDate, dueDate, status, priorityLevel },
        { new: true }
    )

    res.status(200).json(updatedTask)

}



exports.deleteTask = async (req, res) => {

    let id = req.params.id

    await taskModel.findByIdAndDelete(id)

    res.status(200).json({message:"Task deleted"})

}