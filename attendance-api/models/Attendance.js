import mongoose from "mongoose";

const attendanceSchema = mongoose.Schema({

    employeeName: {
        type: String,
        required: true
    },

    employeeEmail: {
        type: String,
        required: true
    },

    status: {
        type: String,
        required: true
    },

    date: {
        type: String,
        required: true
    },

    mark: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Faculty"
    }
});

const Attendance = mongoose.model("Attendance", attendanceSchema);

export default Attendance;