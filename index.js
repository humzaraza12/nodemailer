import express, { urlencoded } from "express"

import nodemailer from "nodemailer"


let app = express();
app.use(express.json())
app.use(urlencoded({extended : true}))

app.get("/", (req, res) => {
    res.send("hello world")
})

const transporter = nodemailer.createTransport({
    port: 587,
    secure: false,
    host: "smtp.gmail.com",
    auth: {
        user: 'hamza2203c@aptechgdn.net',
        pass: "qblc ephq fonm sttv"
    }
    })


app.post("/send-email", async (req, res) => {
    try {
        const {to , subject , text} = req.body
        const info = await transporter.sendMail({
            from : '" Hamza Raza " <hamza2203c@gmail.com> ',
            to : to,
            subject : subject,
            text : text
        })

        res.json({message : "Email Send Successfully" , info})
    }

    catch (error) {
        res.status(500).json({
            message : "Failed to send email"
        })
    }
})


app.listen(8000)