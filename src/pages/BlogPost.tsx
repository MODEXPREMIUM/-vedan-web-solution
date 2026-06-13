import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowLeft, Share2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { blogPosts } from '@/data/content'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find((p) => p.slug === slug)

  if (!post) {
    return (
      <section className="py-40 text-center">
        <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
        <Link to="/blog" className="text-primary hover:underline">Back to Blog</Link>
      </section>
    )
  }

  return (
    <>
      <Helmet>
        <title>{post.title} - Vedan Web Solution</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
      </Helmet>

      <article className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp}>
            <Link to="/blog" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>

            <div className="mb-6">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                {post.category}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold mb-4">{post.title}</h1>

            <div className="flex items-center gap-6 text-sm text-muted-foreground mb-8">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {new Date(post.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {post.author}
              </span>
              <button className="flex items-center gap-2 hover:text-primary transition-colors">
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>

            <img
              src={post.image}
              alt={post.title}
              className="w-full aspect-[16/9] object-cover rounded-2xl mb-8"
            />

            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed text-lg">{post.content}</p>
            </div>

            <div className="mt-12 p-6 rounded-2xl bg-muted/30 border border-border">
              <h3 className="font-semibold mb-2">Need a Professional Website?</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Let Vedan Web Solution help you build a stunning online presence.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </article>
    </>
  )
}
