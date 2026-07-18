import express from "express"
import { createClient } from 'redis';

const client = createClient();
client.connect().catch((err) => {
  console.error("Redis connection failed:", err.message);
});

const app = express()
app.use(express.json());

app.post('/submission', (req,res)=>{
    const userId = req.body.userId;
    const questionId = req.body.questionId;
    const code = req.body.code;
    const language = req.body.language;
    client.lPush("problems", JSON.stringify({userId, questionId, code, language}))

    res.json({
        Message: "processing"   
    })
})


app.post('/submission/:submissionId', (req,res)=>{
    return res.json("hi")
})

app.listen(3000)