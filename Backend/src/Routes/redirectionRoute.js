import express from "express";
import Shorturl from "../models/url.js";

const route = express.Router();

route.get('/:id',async (req,res)=>{
    const {id} = req.params;
    const reqobj = await Shorturl.findOne({ newurl: id });
    
    if(reqobj){
        return res.redirect(reqobj.longurl);
    }
})

export default route;