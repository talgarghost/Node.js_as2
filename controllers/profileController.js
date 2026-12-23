const Profile = require("../models/profileModel");

const parseId = (idParam) => {
    const id = Number(idParam);
    if (!Number.isInteger(id) || id <= 0) {
        return null;
    }
    return id;
};

const getAllProfiles = (req, res, next) => {
    try {
        const profiles = Profile.getAll();
        res.status(200).json(profiles);
    } catch (err) {
        next(err);
    }
};

const getProfileById = (req, res, next) => {
    try {
        const id = parseId(req.params.id);
        if (id === null) {
            return res.status(400).json({
                error: "Bad Request",
                message: "Profile ID must be a positive integer"
            });
        }

        const profile = Profile.getById(id);
        if (!profile) {
            return res.status(404).json({
                error: "Not Found",
                message: `Profile with ID ${id} not found`
            });
        }

        res.status(200).json(profile);
    } catch (err) {
        next(err);
    }
};

const createProfile = (req, res, next) => {
    try {
        const newProfile = Profile.create(req.body);
        res.status(201).json(newProfile);
    } catch (err) {
        next(err);
    }
};

const updateProfile = (req, res, next) => {
    try {
        const id = parseId(req.params.id);
        if (id === null) {
            return res.status(400).json({
                error: "Bad Request",
                message: "Profile ID must be a positive integer"
            });
        }

        const updatedProfile = Profile.update(id, req.body);
        if (!updatedProfile) {
            return res.status(404).json({
                error: "Not Found",
                message: `Profile with ID ${id} not found`
            });
        }

        res.status(200).json(updatedProfile);
    } catch (err) {
        next(err);
    }
};

const deleteProfile = (req, res, next) => {
    try {
        const id = parseId(req.params.id);
        if (id === null) {
            return res.status(400).json({
                error: "Bad Request",
                message: "Profile ID must be a positive integer"
            });
        }

        const deletedProfile = Profile.remove(id);
        if (!deletedProfile) {
            return res.status(404).json({
                error: "Not Found",
                message: `Profile with ID ${id} not found`
            });
        }

        res.status(200).json({
            message: "Profile deleted successfully",
            profile: deletedProfile
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};