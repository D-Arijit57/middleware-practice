import express from "express";
import jwt from 'jsonwebtoken';
 
const app = express();
const users = [];
const JWT_SECRET = 'random1234@jwtsecret'
app.use(express.json());
// middlewares 

// whenever the users signin they get a token, that is verified everytime in the backend when a request has been sent
function generateToken(){
    // should return a random long string 
    return Math.random().toString();
}

// store the user in the server
function signiupHandler(req,res){
    
     // in modern auth we use zod for input validation (we'll see later)
    const {username, password} = req.body;

    const existinguser = users.find(u => u.username === username);
    
    if(existinguser){
        // without return it'll keep pushing the same details even though it exists already
      return res.json({
            message : "User already exists"
        })
    }

    users.push({
        username :  username,
        password : password
    })
    res.json({
        message : "You've successfully signed up!!"
    })
}

// only let the user sign in, if the user has signed up once before 
function signinHandler(req,res){
   const {username, password} = req.body;

    // Confirms first if the ser exists or not
    const user = users.find(u => u.username === username && u.password === password);
    
    // if the user has already sign up (Valid)
    if(user){
        // generate the token for that user
        // let the user sign in
        const token = jwt.sign({
            username : username,
            password : password
        },JWT_SECRET);
        // user.token = token; // no need to store since we are using JWT 
        res.json({
            message : "You've successfully signed in !!!" ,
            token 
        })
    }
    else {
        res.json({
            message : "User doesn't exist"
        })
    }
    // test 
    console.log(users);
}

// Authenticated Endpoint
app.get('/me',(req,res) => {
    const token = req.headers.authorization; //jwt
    const decode = jwt.verify(token, JWT_SECRET); // {username : .... }
    // const username = decode.username;
    // const founduser = users.find(u => u.username === username);

    if(decode){
        res.json({
            username : decode.username,
            password : decode.password
        })
    }
    else{
        res.json({
            message : "Sorry, invalid token!"
        })
    }
    // test 2
    console.log(JWT_SECRET);
})
app.post('/signup', signiupHandler);
              
app.post('/signin', signinHandler);

app.listen(3001);