import express from 'express'
import router from "./router"
import cors from 'cors'
import morgan from 'morgan'

import {Client, middleware, // main APIs    
        TemplateMessage, WebhookEvent,// types
        } from '@line/bot-sdk'
import { eventHandler } from './handlers/bot'

//const config = {
//     channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN, 
//     channelSecret: process.env.CHANNEL_SECRET,
// }

const app = express()

//line middleware
// app.use(middleware({channelAccessToken: process.env.CHANNEL_ACCESS_TOKEN, 
//   channelSecret: process.env.CHANNEL_SECRET}))

app.use(cors())
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.post('/webhook', (req, res) => {
    //To do... handle line webhook
    console.log(JSON.stringify(req.body))
    Promise.all(req.body.events.map(eventHandler)).then((result) =>res.json(result))
    // res.json(req.body.events) // req.body will be webhook event object
})

app.use('/v1',router)

app.use((err,req,res,next)=>{
    console.log(err)
    res.json({message: `had an error: ${err.message}`})
})
export default app