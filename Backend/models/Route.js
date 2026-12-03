
const mongoose = require("mongoose");

const routeSchema = new mongoose.Schema(
    {
        routeName: {
            type: String,
            required: true,
            trim: true,
        },

        source: {
            type: String,
            required: true,
            trim: true,
        },

        destination: {
            type: String,
            required: true,
            trim: true,
        },

        stops: [
            {
                type: String,
                trim: true,
            },
        ],

        distance: {
            type: Number,
            min: 0,
            
        },
        

        estimatedDuration: {
            type: Number,
            min: 0,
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

const Route = mongoose.model("Route", routeSchema);

module.exports = Route;
