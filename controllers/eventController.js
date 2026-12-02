
const Event = require('../models/event');

const createEvent = async (req, res) => {
    try {
        const { eventName, description, date, time, venue } = req.body;

        if (!eventName || !description || !date || !time || !venue) {
            return res.status(400).json({
                message: 'Please enter all event details'
            });
        }

        const event = await Event.create({
            eventName,
            description,
            date,
            time,
            venue,
            createdBy: req.user.id
        });

        res.status(201).json({
            message: 'Event created successfully',
            event
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getAllEvents = async (req, res) => {
    try {
        const events = await Event.find();

        res.status(200).json({
            message: 'Events fetched successfully',
            events
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getSingleEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: 'Event not found'
            });
        }

        res.status(200).json({
            event
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateEvent = async (req, res) => {
    try {
        const event = await Event.findOneAndUpdate(
            {
                _id: req.params.id,
                createdBy: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!event) {
            return res.status(404).json({
                message: 'Event not found or you are not authorized'
            });
        }

        res.status(200).json({
            message: 'Event updated successfully',
            event
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteEvent = async (req, res) => {
    try {
        const event = await Event.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!event) {
            return res.status(404).json({
                message: 'Event not found or you are not authorized'
            });
        }

        res.status(200).json({
            message: 'Event deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createEvent,
    getAllEvents,
    getSingleEvent,
    updateEvent,
    deleteEvent
};
