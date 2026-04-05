const express=require('express')
const app=express()

app.use(express.json())
app.use('/api/auth',      require('./routes/auth.routes'))
// app.use('/api/records',   require('./routes/record.routes'))
// app.use('/api/dashboard', require('./routes/dashboard.routes'))
// app.use('/api/users',     require('./routes/user.routes'))
// app.use('/api/users',     require('./routes/user.routes'))

app.get('/', (req, res) => {
  res.json({ message: 'Finance API running' })
})

app.use(require('./middleware/errorHandler'))





module.exports = app
