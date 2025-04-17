const Blog = require("../../models/Blogs");

const createBlog = async (data) => {
    return await Blog.create(data);
};

const getAllBlogs = async () => {
    return await Blog.findAll({ order: [["createdAt", "DESC"]] });
};

const updateBlog = async (id, data) => {
    const blog = await Blog.findByPk(id);
    if (!blog) return null;
    await blog.update(data);
    return blog;
};

const deleteBlogById = async (id) => {
    const blog = await Blog.findByPk(id);
    if (!blog) return null;
    await blog.destroy();
    return blog;
};

module.exports = {
    createBlog,
    getAllBlogs,
    updateBlog,
    deleteBlogById
}
