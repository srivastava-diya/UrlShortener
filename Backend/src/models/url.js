import mongoose from "mongoose";

const urlSchema = new mongoose.Schema(
    {
        longurl:{
            type: String,
            required: true
        },
        newurl:{
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
    
)

const Shorturl = mongoose.model("Shorturl" , urlSchema);
export default Shorturl;