const dotenv = require("dotenv");
const Admin = require("../../models/Admin");
const bcrypt = require("bcryptjs")
dotenv.config();

const createAdminIfNotExists = async () => {
    try {
        const existingAdmin = await Admin.findOne({ where: { email: process.env.ADMIN_USERNAME } });
        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

            await Admin.create({
                email: process.env.ADMIN_USERNAME,
                password: hashedPassword
            });

            console.log("✅ Admin user created successfully!");
        } else {
            console.log("⚠️ Admin user already exists. No new admin created.");
        }
    } catch (error) {
        console.error("❌ Error creating admin:", error);
    }
};

module.exports = createAdminIfNotExists 