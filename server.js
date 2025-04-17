const express = require("express");
const { cors } = require("./startup");
const path = require("path")
const dotenv = require("dotenv");
const { databaseConnection } = require("./config");
const allRoutes = require('./routes');
const { createAdmin } = require("./shared/utils")

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors)
dotenv.config();

(async () => {
    try {
        await databaseConnection.getSequelizeInstance().authenticate();
        console.log('Connected to the database via Sequelize.');

    } catch (err) {
        console.error('Error connecting to the database:', err);
        process.exit(1);
    }
})();

createAdmin()

app.use("/uploads/blogs", express.static(path.join(__dirname, "uploads/blogs")))
app.use('/api', allRoutes)

app.listen(PORT, () => {
    console.log(`✅ Server is running on port ${PORT}`);
});
