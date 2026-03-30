import mongooese from "mongoose";

const profileSchema = new mongooese.Schema({
    user:{
        type: mongooese.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    exam: {
        type: String,
        required: true
    },
    subjects: [{
        type: String,
        required: true
    }],
    dailyStudyHours: {
        type: Number,
        required: true
    },
    deadline: {
        type: Date,
        required: true
    },
    weaksubjects: [{
        type: String,
        required: true
    }],
    strongsubjects: [{
        type: String,
        required: true
    }],
    preferences: {
        sessionDuration: {
            type: Number,
        },
        studyStyle: {
            type: String,
            enum: ['theory', 'practise', 'mixed']
        }
    }
}, { timestamps: true })    

const profileModel = mongooese.model("profiles", profileSchema);

export default profileModel;