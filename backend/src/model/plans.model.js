import mongoose from "mongoose";


const planSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    days:[{
        date: {
            type: Date,
        },
        tasks:[
            {
                subject:{
                    type: String,
                    required: true
                },
                topic:{
                    type: String,
                    required: true
                },
                duration: Number,
                status: {
                    type: String,
                    enum: ['pending', 'completed'],
                    default: 'pending'
                }
            }
        ]
    }],
    isActive: {
        type: Boolean,
        default: true
    }
})

const plansModel = mongoose.model("plans", planSchema);
export default plansModel;

