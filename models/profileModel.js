let profiles = [
    {
        id: 1,
        name: "Aruzhan Nurlanova",
        email: "aruzhan@example.com",
        title: "Frontend Developer",
        bio: "Student specializing in responsive web interfaces and JavaScript."
    },
    {
        id: 2,
        name: "Dias Serikbay",
        email: "dias@example.com",
        title: "Backend Developer",
        bio: "Building REST APIs with Node.js and Express.js."
    }
];

let nextId = 3;

const getAll = () => profiles;

const getById = (id) => profiles.find((profile) => profile.id === id);

const create = (data) => {
    const newProfile = {
        id: nextId++,
        name: data.name.trim(),
        email: data.email.trim(),
        title: data.title.trim(),
        bio: data.bio.trim()
    };
    profiles.push(newProfile);
    return newProfile;
};

const update = (id, data) => {
    const index = profiles.findIndex((profile) => profile.id === id);
    if (index === -1) {
        return null;
    }

    profiles[index] = {
        ...profiles[index],
        name: data.name.trim(),
        email: data.email.trim(),
        title: data.title.trim(),
        bio: data.bio.trim()
    };

    return profiles[index];
};

const remove = (id) => {
    const index = profiles.findIndex((profile) => profile.id === id);
    if (index === -1) {
        return null;
    }

    const deleted = profiles.splice(index, 1)[0];
    return deleted;
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};