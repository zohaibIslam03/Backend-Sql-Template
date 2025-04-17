const path = require("path");
const express = require("express");
const fileUpload = require("express-fileupload")
const fs = require("fs");
const { asyncHandler } = require("../../shared/utils");
const { createBlog, getAllBlogs, updateBlog, deleteBlogById } = require("./Blog.Services");
const Blog = require("../../models/Blogs");
const BlogValidator = require("./Blog.Validators");
const router = express.Router()
router.use(fileUpload());

const UPLOAD_DIR = path.join(__dirname, "../../uploads/blogs");
if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

router.post('/create', BlogValidator.blogValidator, BlogValidator.handleValidationErrors, asyncHandler(async (req, res) => {
    const { title, description, author, date } = req.body || {};
    const image = req.files?.image;

    if (!image) {
        return res.status(400).json({ error: "Image is required" });
    }

    const baseName = image.name.replace(/\s+/g, "_");
    const fileName = `${Date.now()}_${baseName}`;
    const filePath = path.join(UPLOAD_DIR, fileName);

    await image.mv(filePath);
    const imageUrl = `${process.env.UPLOADS_BASE_URL}/blogs/${fileName}`;

    const blog = await createBlog({
        title,
        description,
        author,
        date,
        image: imageUrl,
    });

    res.status(201).json({ message: "Blog created successfully!", blog });
}));


router.get('/getAll', asyncHandler(async (req, res) => {
    const blogs = await getAllBlogs();
    res.json(blogs);
}))

router.get('/get/:id', asyncHandler(async (req, res) => {
    const { id } = req.params
    const blog = await Blog.findByPk(id)
    if (!blog) {
        return res.status(404).json({ message: "Blog not found !" })
    }
    res.json(blog);
}))

router.put('/edit/:id', BlogValidator.blogValidator, BlogValidator.handleValidationErrors, asyncHandler(async (req, res) => {
    const { id } = req.params;

    const blog = await Blog.findByPk(id)
    if (!blog) {
        return res.status(404).json({ message: "Blog not found !" })
    }

    if (req.files?.image) {
        if (blog.image) {
            const oldImagePath = path.join(__dirname, "../../uploads/blogs", path.basename(blog.image));
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }
        }
    }
    const { title, description, author, date } = req.body;

    let imageUrl = req.body.image;


    if (req.files?.image) {
        const fileName = `${Date.now()}_${req.files.image.name}`;
        const filePath = path.join(UPLOAD_DIR, fileName);
        await req.files.image.mv(filePath);
        imageUrl = `${process.env.UPLOADS_BASE_URL}/${fileName}`;
    }

    const updated = await updateBlog(id, { title, description, author, date, image: imageUrl });
    if (!updated) return res.status(404).json({ error: "Blog not found" });

    res.json({ updated, message: "Blog updated successfully" })
}))

router.delete('/delete/:id', asyncHandler(async (req, res) => {
    const { id } = req.params;
    const blog = await deleteBlogById(id);

    if (!blog) {
        return res.status(404).json({ error: "Blog not found" });
    }
    if (blog.image) {
        const imagePath = path.join(__dirname, "../../uploads/blogs", path.basename(blog.image));
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }
    }

    res.json({ message: "Blog deleted successfully" });
}))


module.exports = router