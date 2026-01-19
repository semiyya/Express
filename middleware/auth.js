// import dotenv from 'dotenv'
// import pkg from 'jsonwebtoken'
// const {verify} = pkg
// dotenv.config()
// export default function Auth(req,res,next)
// {
// try{
//       const key=req.headers.authorization// take authorization from headers
//       if(!key)
//       {
//         return res.status(401).send("unauthorized access")
//       }
//       const token= key.split(" ")[1]  //split the key (bearer token,token) and take the token from the first 1st index.
//       const auth=verify(token,process.env.JWT_TOKEN) //verification of the token if it authonticated or not
//       req.user=auth
//       next()
// }
// catch(error){
//     return res.status(404).send(error)

// }
// }
import dotenv from 'dotenv'
import pkg from 'jsonwebtoken'
const {verify} = pkg
dotenv.config()

export default function Auth(req,res,next){
    try {
        const key=req.headers.authorization
        if(!key){
            return res.status(401),send("unauthorized access")
        }

        const token=key.split(" ")[1]
        const auth = verify(token,process.env.JWT_TOKEN)
        req.user = auth
        next()

    } catch (error) {
       return res.status(404).send(error) 
    }
}