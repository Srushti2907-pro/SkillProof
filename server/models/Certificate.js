
const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },

        issuer: {
            type: String,
            required: true
        },

        issueDate: {
            type: Date
        },

        credentialLink: {
            type: String,
            default: ""
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Certificate", certificateSchema);
