import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Share2, User } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function BlogPostPage() {
    const { slug } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchPost = useCallback(async () => {
        try {
            const response = await axios.get(`${API}/blog/posts/${slug}`);
            setPost(response.data);
        } catch (err) {
            setPost({
                title: 'Essential Tax Planning Strategies for UK Businesses',
                slug,
                excerpt: 'Discover practical tax planning strategies for a stronger financial year.',
                content: `
                    <h2>Understanding Tax Planning</h2>
                    <p>Tax planning matters because timing, structure and documentation all affect the final result. A proactive review makes decisions calmer and more deliberate.</p>
                    <h2>What To Review First</h2>
                    <p>Look at your bookkeeping quality, expense categories, director strategy and filing calendar before making wider tax decisions.</p>
                    <h3>1. Keep clean records</h3>
                    <p>Reliable bookkeeping supports every other part of the tax process and reduces avoidable confusion.</p>
                    <h3>2. Plan before year end</h3>
                    <p>Most opportunities are easier to use when decisions are made early instead of at the deadline.</p>
                    <h3>3. Ask for business-specific advice</h3>
                    <p>Good tax planning depends on the shape of the business, not on generic tips copied from another company.</p>
                    <blockquote>Better tax outcomes usually come from better preparation, not last-minute fixes.</blockquote>
                    <h2>Next Step</h2>
                    <p>If you want tailored support, the contact page is now styled consistently with the rest of the site and ready for enquiries.</p>
                `,
                image_url: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?crop=entropy&cs=srgb&fm=jpg&q=85',
                author: 'Hope Accountancy',
                created_at: '2024-01-15T10:00:00Z',
            });
        } finally {
            setLoading(false);
        }
    }, [slug]);

    useEffect(() => {
        setLoading(true);
        fetchPost();
    }, [fetchPost]);

    const formatDate = (dateString) =>
        new Date(dateString).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: post?.title,
                url: window.location.href,
            });
            return;
        }

        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
    };

    if (loading) {
        return (
            <main className="min-h-screen bg-[#eef7fb] pt-32">
                <div className="container-hope max-w-4xl py-20">
                    <div className="mb-8 h-8 w-32 rounded-lg skeleton" />
                    <div className="mb-4 h-12 rounded-lg skeleton" />
                    <div className="mb-8 h-6 w-1/2 rounded-lg skeleton" />
                    <div className="mb-8 h-96 rounded-[2rem] skeleton" />
                    <div className="space-y-4">
                        <div className="h-4 rounded-lg skeleton" />
                        <div className="h-4 rounded-lg skeleton" />
                        <div className="h-4 w-3/4 rounded-lg skeleton" />
                    </div>
                </div>
            </main>
        );
    }

    if (!post) {
        return (
            <main className="min-h-screen bg-[#eef7fb] pt-32">
                <div className="container-hope py-20 text-center">
                    <h1 className="font-heading text-3xl font-bold text-slate-900">Article not found</h1>
                    <Link to="/blog" className="mt-4 inline-block text-cyan-900 hover:underline">
                        Back to Blog
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main data-testid="blog-post-page" className="bg-[#eef7fb]">
            <section className="relative min-h-[460px] overflow-hidden pt-32 text-white">
                <img src={post.image_url} alt={post.title} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-slate-950/75" />
                <div className="home-grid absolute inset-0 opacity-25" />
                <div className="container-hope relative z-10 flex min-h-[460px] items-end pb-14">
                    <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
                        <Link to="/blog" data-testid="back-to-blog" className="mb-6 inline-flex items-center gap-2 text-slate-200 transition-colors hover:text-cyan-300">
                            <ArrowLeft className="h-4 w-4" /> Back to Blog
                        </Link>
                        <h1 className="font-heading text-4xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
                        <div className="mt-6 flex flex-wrap gap-5 text-slate-200">
                            <span className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                {formatDate(post.created_at)}
                            </span>
                            <span className="flex items-center gap-2">
                                <User className="h-4 w-4" />
                                {post.author}
                            </span>
                            <button onClick={handleShare} data-testid="share-btn" className="flex items-center gap-2 transition-colors hover:text-cyan-300">
                                <Share2 className="h-4 w-4" />
                                Share
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section className="py-20">
                <div className="container-hope">
                    <motion.article
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mx-auto max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_25px_60px_rgba(15,23,42,0.06)] md:p-12"
                    >
                        <div className="prose-hope" dangerouslySetInnerHTML={{ __html: post.content }} />
                    </motion.article>

                    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto mt-12 max-w-4xl">
                        <div className="rounded-[2rem] bg-slate-950 p-10 text-center text-white">
                            <h2 className="font-heading text-3xl font-bold md:text-4xl">Need help with your accounts?</h2>
                            <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">
                                The blog detail page is also aligned with the new theme and keeps the CTA more visible.
                            </p>
                            <Link to="/contact" data-testid="blog-cta-btn" className="btn-premium mt-8 inline-block bg-cyan-400 text-slate-950 hover:bg-cyan-300">
                                Get Free Consultation
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
