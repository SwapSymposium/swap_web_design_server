const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    userId: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    memberName1: { type: String },
    memberName2: { type: String },
    contactNo: { type: String },
    deptName: { type: String, required: true },
    clgName: { type: String, required: true },
    scores: { type: Number, default: 0}
}, { timestamps: true })

module.exports = mongoose.model("User", userSchema)