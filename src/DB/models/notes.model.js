import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        validate:{
            validator:function(val){
                val.toLowerCase();
            },
        }
    },
    content: {
        type: String,
        required: true
    },
    userId:{
        ref:"Users",
        type:mongoose.Schema.Types.ObjectId,
        required: true
    }
},
{
    timestamps:true
}

)
const noteModel = mongoose.model("Notes" , noteSchema);

export default noteModel ;