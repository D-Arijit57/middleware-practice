// Assignment -> Create a middleware that counts total number of requests sent to a server. Also create an endpoint that exposes it
import express from 'express';
import cors from 'cors';

const app = express();

let reqCount = 0;

app.use(express.json());
app.use(cors());

// middle-ware -> to count the upcoming request to the server
function countUpcomingReq(req,res,next){
    reqCount = reqCount + 1;
    console.log(`The total number of request sent to this server till now : ${reqCount}`);
    req.reqCount = reqCount;
    next();
}

// function to calculate the sum (GET - uses query params)
function calculateSumGet(req, res) {
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);
    res.json({ sum: a + b });
}

// function to calculate the sum (POST - uses body)
function calculateSumPost(req,res){
    const a = parseInt(req.body.a);
    const b = parseInt(req.body.b);

    res.json({
        sum : a+b
    })
}



app.use(countUpcomingReq);

app.get('/sum', calculateSumPost);
app.post('/sum', calculateSumGet);
app.listen(3000);