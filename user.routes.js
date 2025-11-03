import express from 'express'
import {
    getUserbyId,
    addUser,
    editUser

} from '../controller/user.controller.js'
import {login } from '../controller/auth.controller.js'

const app = express ()
app.get("/:id", getUserbyId)
app.post("/create", addUser)
app.put("/edit/:id", editUser)


app.post("/login", login)
export default app