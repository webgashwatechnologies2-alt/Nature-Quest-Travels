import React from 'react';
import './BlogPreviewSection.css';
import { Calendar, User, ArrowRight } from 'lucide-react';

const BlogPreviewSection = () => {
    const blogs = [
        {
            id: 1,
            title: "Top 10 Hidden Gems In Himachal Pradesh",
            date: "March 10, 2026",
            author: "By Admin",
            desc: "Discover the untouched beauty of Himachal with these breathtaking offbeat destinations...",
            image: "https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&q=80&w=1470&ixlib=rb-4.0.3"
        },
        {
            id: 2,
            title: "How to Plan Your Perfect Spiti Valley Trip",
            date: "March 08, 2026",
            author: "By Travel Expert",
            desc: "Spiti can be challenging but magical. Here is our complete guide for a stress-free journey...",
            image: "https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&q=80&w=1632&ixlib=rb-4.0.3"
        },
        {
            id: 3,
            title: "Exploring The Best Beaches In South Goa",
            date: "March 05, 2026",
            author: "By Beach Lover",
            desc: "Looking for peace? These south Goa beaches offer the ultimate serenity and sunsets...",
            image: "https://images.unsplash.com/photo-1512753360413-95aa94fc77fb?auto=format&fit=crop&q=80&w=1470&ixlib=rb-4.0.3"
        }
    ];

    return (
        <section className="blog-preview-section">
            {/* <div className="container">
                <div className="blog-header">
                    <span className="section-subtitle">Stay Updated With Us</span>
                    <h2 className="section-title">Latest Travel News & <br /> Inspiring Stories</h2>
                </div>

                <div className="blogs-grid">
                    {blogs.map((blog) => (
                        <div key={blog.id} className="blog-card-new">
                            <div className="blog-img-box">
                                <img src={blog.image} alt={blog.title} />
                                <div className="blog-date-badge">
                                    <Calendar size={14} /> {blog.date}
                                </div>
                            </div>
                            <div className="blog-content-body">
                                <span className="blog-author"><User size={14} /> {blog.author}</span>
                                <h3 className="blog-title">{blog.title}</h3>
                                <p className="blog-desc">{blog.desc}</p>
                                <button className="blog-read-more">
                                    Read Full Story <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div> */}
        </section>
    );
};

export default BlogPreviewSection;
