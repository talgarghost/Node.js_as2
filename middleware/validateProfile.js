const validateProfile = (req, res, next) => {
    const { name, email, title, bio } = req.body || {};

    const missingFields = [];
    if (!name || typeof name !== "string" || !name.trim()) missingFields.push("name");
    if (!email || typeof email !== "string" || !email.trim()) missingFields.push("email");
    if (!title || typeof title !== "string" || !title.trim()) missingFields.push("title");
    if (!bio || typeof bio !== "string" || !bio.trim()) missingFields.push("bio");

    if (missingFields.length > 0) {
        return res.status(400).json({
            error: "Bad Request",
            message: "Missing or invalid required fields",
            fields: missingFields
        });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
        return res.status(400).json({
            error: "Bad Request",
            message: "Invalid email format"
        });
    }

    next();
};

module.exports = validateProfile;