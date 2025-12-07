import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Loader } from "lucide-react";
import { api } from "../config/api";

interface Blog {
  _id: string;
  title: string;
  description: string;
  content?: string;
  author?: string;
  publishedDate?: string;
  category?: string;
  slug: string;
  status: string;
}

export function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await api.blogs.getAll(1, 50);
        setBlogs(response.data?.blogs || []);
      } catch (err) {
        console.error("Failed to fetch blogs:", err);
        toast.error("Failed to load blogs. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-sm mb-4 opacity-90">
              <a href="/" className="hover:underline">
                Home
              </a>{" "}
              → Blogs
            </div>
            <h1 className="text-4xl sm:text-5xl">Blogs</h1>
          </motion.div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl mb-4">Latest Articles</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Stay updated with insights on healthcare automation, fixed asset
              management, RFID, hospital operations, and industry trends.
            </p>
          </motion.div>

          {isLoading ? (
            <div className="flex justify-center items-center py-16">
              <Loader className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : blogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.map((blog, index) => (
                <motion.div
                  key={blog._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  onClick={() => setSelectedBlog(blog)}
                  className="bg-white shadow-md rounded-lg p-6 border border-border hover:shadow-lg cursor-pointer transition-shadow"
                >
                  <div className="flex flex-col h-full">
                    {blog.category && (
                      <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 w-fit mb-3">
                        {blog.category}
                      </span>
                    )}
                    <h3 className="text-xl font-semibold mb-2 flex-1">
                      {blog.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {blog.description}
                    </p>
                    <div className="flex justify-between items-center">
                      {blog.author && (
                        <span className="text-xs text-muted-foreground">
                          By {blog.author}
                        </span>
                      )}
                      <button className="text-primary font-medium hover:underline">
                        Read More →
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No blogs available at the moment. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Blog Detail View */}
      {selectedBlog && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <button
                onClick={() => setSelectedBlog(null)}
                className="text-primary font-medium hover:underline mb-6"
              >
                ← Back to Articles
              </button>
              <h2 className="text-4xl font-bold mb-4">{selectedBlog.title}</h2>
              {selectedBlog.author && (
                <p className="text-muted-foreground mb-6">
                  By {selectedBlog.author} | {new Date(selectedBlog.publishedDate || '').toLocaleDateString()}
                </p>
              )}
              <div className="prose prose-lg max-w-none">
                {selectedBlog.content && (
                  <p className="whitespace-pre-wrap">{selectedBlog.content}</p>
                )}
                {!selectedBlog.content && (
                  <p>{selectedBlog.description}</p>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
}
