import express from 'express'
import userRoute from './routes/user.routes.js'
import attendanceRoute from './routes/attendance.routes.js'
import analysisRoute from './routes/analysis.routes.js'


const app = express()
const port = 2000
app.use(express.json())

app.use('/api/user', userRoute)
app.use('/api/attendance', attendanceRoute)
app.use('/api/analysis', analysisRoute)

app.get('/ping' , (req, res) => {
    res.send('pong');
})

app.listen(port, () => {
    console.log("runningan port "+port);
})