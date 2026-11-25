
const Stop = require("./models/Stop");


const createStop = async (req, res) => {
    try {
        const {
            stopName,
            city,
            address,
            location,
            status,
        } = req.body;

        const newStop = await Stop.create({
            stopName,
            city,
            address,
            location,
            status,
        });

        res.status(201).json({
            success: true,
            message: "Bus stop created successfully",
            data: newStop,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = { createStop };
