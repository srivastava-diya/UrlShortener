import express from "express";
import Shorturl from "../models/url.js";

const route = express.Router();

route.get('/' , async(req,res)=>{
    try {
        const urls = await Shorturl.find();
        res.status(200).json(urls);

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
})


route.post('/' , async(req,res)=>{
    try {
        const {longurl}= req.body;
        //shortening logic
        const stringset = "abcdefghijklmnnopqrstuvwxyz1234567890";
        let newurl = "";

        for(let i=0 ; i<4 ; i++){
            let randomIdx = Math.floor(Math.random()*36);
            newurl+=(stringset[randomIdx]);
        }

        const newUrl = new Shorturl({longurl , newurl});
        await newUrl.save();

        res.status(201).json(newUrl);

    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
    }
})


route.delete('/:id' , async(req,res)=>{
    try {
        const {id} = req.params;
        if (! await Shorturl.findById(id)) return res.status(500).json({ "error": "Please Enter valid Id" })
        await Shorturl.findByIdAndDelete(id);

        res.status(200).json({message:"URL deleted Successfully"});

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
})


route.put('/:id' , async(req,res)=>{
    try {
        const {id} = req.params;
        if (! await Shorturl.findById(id)) return res.status(500).json({ "error": "Please Enter valid Id" });

        const {longurl} = req.body;

        //shortening logic
        const stringset = "abcdefghijklmnnopqrstuvwxyz1234567890";
        let newurl = "";

        for (let i = 0; i < 4; i++) {
            let randomIdx = Math.floor(Math.random() * 36);
            newurl += (stringset[randomIdx]);
        }

        const newUrl =await Shorturl.findByIdAndUpdate(id,{longurl,newurl});
        res.status(201).json(newUrl);

    } catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
})

export default route;