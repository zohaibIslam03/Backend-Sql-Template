const cors = require('cors')

const corsOptions = {
    origin: [
        "https://markhornaturals.com",
        "https://www.markhornaturals.com",
        "https://api.markhornaturals.com",
        "http://localhost:5173"
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
};

module.exports = cors(corsOptions);
