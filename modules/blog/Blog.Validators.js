const { body, validationResult } = require("express-validator");

const blogValidator = [
    body("title")
        .trim()
        .notEmpty()
        .withMessage("Title is required")
        .isLength({ max: 100 })
        .withMessage("Title cannot exceed 100 characters"),

    body("description")
        .trim()
        .notEmpty()
        .withMessage("Description is required")
        .isLength({ min: 10 })
        .withMessage("Description must be at least 10 characters"),

    body("author")
        .trim()
        .notEmpty()
        .withMessage("Author is required"),

    body("date")
        .trim()
        .notEmpty()
        .withMessage("Date is required")
];

const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const errorArray = errors.array().map((err) => err.msg);
        return res.status(422).json({ errors: errorArray });
    }
    next();
};

module.exports = {
    blogValidator,
    handleValidationErrors,
};
