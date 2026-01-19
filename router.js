import {Router} from "express";
import Auth from './middleware/auth.js'
// import {addData} from './requesthandler.js'
import * as rh from './requesthandler.js'// * is used for import all functions from requesthandler.

// // console.log("Auth:", typeof Auth);
// // console.log("addData:", typeof rh.addData);
// // console.log("getData:", typeof rh.getData);
// // console.log("getSingleData:", typeof rh.getSingleData);
// // console.log("updateData:", typeof rh.updateData);
// // console.log("deleteData:", typeof rh.deleteData);
// // console.log("AddUser:", typeof rh.AddUser);
// // console.log("login:", typeof rh.login);
// // console.log("updateProduct:", typeof rh.updateProduct);
// // const router= Router()
// // router.route('/addData').post(Auth,rh.addData)
// // router.route('/getdata').get(rh.getData)
// // router.route('/getsingledata/:id').get(rh.getSingleData)
// // router.route('/update').put(Auth,rh.updateData)
// // router.route('/delete/:id').delete(rh.deleteData)
// // router.route('/adduser').post(rh.AddUser)
// // router.route('/login').post(rh.login)
// // router.route('/updateproduct/:id').put(Auth,rh.updateProduct)
// const router=Router()
// router.post('/addData',Auth,rh.addData)
// router.get('/getdata',rh.getData)
// router.get('/getsingledata/:id',rh.getSingleData)
// router.put('/update',Auth,rh.updateData)
// router.delete('/delete/:id',rh.deleteData)
// router.post('/adduser',rh.AddUser)
// router.post('/login',rh.login)
// router.put('/updateproduct/:id',Auth,rh.updateProduct)


// export default router
// import { Router } from 'express'
// // import { addData } from './reqhandler.js'    [ingane kodukka aanel reqhandler thea ororo operations ntim functions mm imoprt cheyyannam..ath orumich edukkan * use cheythal mathi]
// import Auth from './middleware/auth.js'

// import * as rh from './reqhandler.js' 

const router=Router()

router.route('/adddata').post(Auth,rh.addData)
router.route('/getdata').get(rh.getData)
router.route('/getsingledata/:id').get(rh.getsingleData)
router.route('/updateData').put(Auth,rh.updateData)
router.route('/deleteOne/:id').delete(rh.deleteData)
router.route('/adduser').post(rh.addUser)
router.route('/login').post(rh.login)

router.route('/updateProductData/:id').put(Auth,rh.updateProduct)
export default router