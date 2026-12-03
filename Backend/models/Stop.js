
const mongoose = require("mongoose");

const stopSchema = new mongoose.Schema(
    {
        stopName: {
            type: String,
            required: true,
            trim: true,
        },

        city: {
            type: String,
            required: true,
            trim: true,
        },

        address: {
            type: String,
            trim: true,
        },

        location: {
            latitude: {
                type: Number,
                required: true,
            },

            longitude: {
                type: Number,
                required: true,
            },
            
        },

        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },
    },
    {
        timestamps: true,
    }
);

const Stop = mongoose.model("Stop", stopSchema);

module.exports = Stop;
