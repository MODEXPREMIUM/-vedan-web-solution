import { Helmet } from 'react-helmet-async'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { formatCurrency, formatDate } from '@/lib/utils'
import {
  LayoutDashboard, Users, Target, FolderKanban, Package, 
  FileText, Ticket, DollarSign,
  Loader2, Search, CheckCircle, XCircle, Trash2,
  Eye, EyeOff, Plus, Send
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

type Tab = 'overview' | 'users' | 'leads' | 'projects' | 'subscriptions' | 'blog' | 'tickets'

interface DashboardStats {
  totalUsers: number
  totalLeads: number
  totalRevenue: number
  activeProjects: number
  activeSubscriptions: number
  openTickets: number
  newLeadsThisMonth: number
}

interface AdminUser {
  id: string
  email: string
  full_name: string
  phone: string | null
  role: 'user' | 'admin'
  created_at: string
}

interface Lead {
  id: string
  name: string
  email: string
  phone: string | null
  company: string | null
  service: string | null
  message: string
  status: 'new' | 'contacted' | 'converted' | 'archived'
  created_at: string
}

interface AdminProject {
  id: string
  user_id: string
  title: string
  description: string | null
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  package_type: string
  amount: number
  created_at: string
  users?: { full_name: string; email: string }
}

interface AdminSubscription {
  id: string
  user_id: string
  plan_name: string
  amount: number
  status: 'active' | 'cancelled' | 'expired'
  start_date: string
  end_date: string
  users?: { full_name: string; email: string }
}

interface AdminTicket {
  id: string
  user_id: string
  subject: string
  message: string
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  created_at: string
  users?: { full_name: string; email: string }
}

interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  category: string
  featured_image: string | null
  published: boolean
  views: number
  created_at: string
  author_id: string
}

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'leads', label: 'Leads', icon: Target },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'subscriptions', label: 'Subscriptions', icon: Package },
  { id: 'blog', label: 'Blog', icon: FileText },
  { id: 'tickets', label: 'Tickets', icon: Ticket },
]

const statusColors: Record<string, string> = {
  completed: 'bg-green-500/10 text-green-500',
  in_progress: 'bg-blue-500/10 text-blue-500',
  pending: 'bg-yellow-500/10 text-yellow-500',
  cancelled: 'bg-red-500/10 text-red-500',
  'in progress': 'bg-blue-500/10 text-blue-500',
  active: 'bg-green-500/10 text-green-500',
  expired: 'bg-red-500/10 text-red-500',
  new: 'bg-blue-500/10 text-blue-500',
  contacted: 'bg-yellow-500/10 text-yellow-500',
  converted: 'bg-green-500/10 text-green-500',
  archived: 'bg-muted text-muted-foreground',
  open: 'bg-blue-500/10 text-blue-500',
  resolved: 'bg-green-500/10 text-green-500',
  closed: 'bg-muted text-muted-foreground',
}

const priorityColors: Record<string, string> = {
  urgent: 'bg-red-500/10 text-red-500',
  high: 'bg-orange-500/10 text-orange-500',
  medium: 'bg-yellow-500/10 text-yellow-500',
  low: 'bg-blue-500/10 text-blue-500',
}

export default function AdminPage() {
  const { profile } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0, totalLeads: 0, totalRevenue: 0,
    activeProjects: 0, activeSubscriptions: 0, openTickets: 0,
    newLeadsThisMonth: 0,
  })

  // Data states
  const [users, setUsers] = useState<AdminUser[]>([])
  const [leads, setLeads] = useState<Lead[]>([])
  const [projects, setProjects] = useState<AdminProject[]>([])
  const [subscriptions, setSubscriptions] = useState<AdminSubscription[]>([])
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([])
  const [tickets, setTickets] = useState<AdminTicket[]>([])

  // Search states
  const [userSearch, setUserSearch] = useState('')
  const [leadSearch, setLeadSearch] = useState('')

  // Blog form
  const [showBlogForm, setShowBlogForm] = useState(false)
  const [blogForm, setBlogForm] = useState({
    title: '', slug: '', excerpt: '', content: '', category: '', featured_image: '', published: false,
  })
  const [savingBlog, setSavingBlog] = useState(false)

  // Check admin access
  if (profile?.role !== 'admin') {
    return (
      <section className="py-40 text-center">
        <h1 className="text-3xl font-bold mb-4">Access Denied</h1>
        <p className="text-muted-foreground mb-6">You do not have permission to access this page.</p>
        <button
          onClick={() => navigate('/dashboard')}
          className="px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90"
        >
          Go to Dashboard
        </button>
      </section>
    )
  }

  useEffect(() => {
    fetchAllData()
  }, [])

  const fetchAllData = async () => {
    setLoading(true)

    const [
      usersRes, leadsRes, projectsRes, subsRes, blogRes, ticketsRes,
      usersCount, leadsCount, revenueRes, activeProjectsCount, activeSubsCount, openTicketsCount, newLeadsCount,
    ] = await Promise.all([
      supabase.from('users').select('*').order('created_at', { ascending: false }),
      supabase.from('contact_leads').select('*').order('created_at', { ascending: false }),
      supabase.from('projects').select('*, users(full_name, email)').order('created_at', { ascending: false }),
      supabase.from('subscriptions').select('*, users(full_name, email)').order('created_at', { ascending: false }),
      supabase.from('blog_posts').select('*').order('created_at', { ascending: false }),
      supabase.from('support_tickets').select('*, users(full_name, email)').order('created_at', { ascending: false }),
      supabase.from('users').select('*', { count: 'exact', head: true }),
      supabase.from('contact_leads').select('*', { count: 'exact', head: true }),
      supabase.from('payments').select('amount').eq('status', 'completed'),
      supabase.from('projects').select('*', { count: 'exact', head: true }).in('status', ['in_progress', 'pending']),
      supabase.from('subscriptions').select('*', { count: 'exact', head: true }).eq('status', 'active'),
      supabase.from('support_tickets').select('*', { count: 'exact', head: true }).eq('status', 'open'),
      supabase.from('contact_leads').select('*', { count: 'exact', head: true }).gte('created_at', new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString()),
    ])

    if (usersRes.data) setUsers(usersRes.data)
    if (leadsRes.data) setLeads(leadsRes.data)
    if (projectsRes.data) setProjects(projectsRes.data)
    if (subsRes.data) setSubscriptions(subsRes.data)
    if (blogRes.data) setBlogPosts(blogRes.data)
    if (ticketsRes.data) setTickets(ticketsRes.data)

    const totalRevenue = (revenueRes.data || []).reduce((sum, p) => sum + (p.amount || 0), 0)

    setStats({
      totalUsers: usersCount.count || 0,
      totalLeads: leadsCount.count || 0,
      totalRevenue,
      activeProjects: activeProjectsCount.count || 0,
      activeSubscriptions: activeSubsCount.count || 0,
      openTickets: openTicketsCount.count || 0,
      newLeadsThisMonth: newLeadsCount.count || 0,
    })

    setLoading(false)
  }

  const updateLeadStatus = async (id: string, status: Lead['status']) => {
    const { error } = await supabase.from('contact_leads').update({ status }).eq('id', id)
    if (error) toast.error(error.message)
    else {
      toast.success('Lead status updated')
      fetchAllData()
    }
  }

  const updateProjectStatus = async (id: string, status: AdminProject['status']) => {
    const { error } = await supabase.from('projects').update({ status }).eq('id', id)
    if (error) toast.error(error.message)
    else {
      toast.success('Project status updated')
      fetchAllData()
    }
  }

  const updateTicketStatus = async (id: string, status: AdminTicket['status']) => {
    const { error } = await supabase.from('support_tickets').update({ status }).eq('id', id)
    if (error) toast.error(error.message)
    else {
      toast.success('Ticket status updated')
      fetchAllData()
    }
  }

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!profile?.id) return
    setSavingBlog(true)
    const { error } = await supabase.from('blog_posts').insert({
      title: blogForm.title,
      slug: blogForm.slug || blogForm.title.toLowerCase().replace(/[^\w]+/g, '-'),
      excerpt: blogForm.excerpt || null,
      content: blogForm.content,
      category: blogForm.category,
      featured_image: blogForm.featured_image || null,
      published: blogForm.published,
      author_id: profile.id,
    })
    if (error) toast.error(error.message)
    else {
      toast.success('Blog post created!')
      setShowBlogForm(false)
      setBlogForm({ title: '', slug: '', excerpt: '', content: '', category: '', featured_image: '', published: false })
      fetchAllData()
    }
    setSavingBlog(false)
  }

  const toggleBlogPublish = async (id: string, current: boolean) => {
    const { error } = await supabase.from('blog_posts').update({ published: !current }).eq('id', id)
    if (error) toast.error(error.message)
    else {
      toast.success(`Post ${current ? 'unpublished' : 'published'}`)
      fetchAllData()
    }
  }

  const deleteBlogPost = async (id: string) => {
    if (!confirm('Delete this blog post?')) return
    const { error } = await supabase.from('blog_posts').delete().eq('id', id)
    if (error) toast.error(error.message)
    else {
      toast.success('Blog post deleted')
      fetchAllData()
    }
  }

  const statCards = [
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'blue' },
    { label: 'Total Leads', value: stats.totalLeads, icon: Target, color: 'purple' },
    { label: 'Revenue', value: formatCurrency(stats.totalRevenue), icon: DollarSign, color: 'green' },
    { label: 'Active Projects', value: stats.activeProjects, icon: FolderKanban, color: 'orange' },
    { label: 'Active Subs', value: stats.activeSubscriptions, icon: Package, color: 'indigo' },
    { label: 'Open Tickets', value: stats.openTickets, icon: Ticket, color: 'red' },
  ]

  const filteredUsers = users.filter(u =>
    u.full_name?.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email?.toLowerCase().includes(userSearch.toLowerCase())
  )

  const filteredLeads = leads.filter(l =>
    l.name?.toLowerCase().includes(leadSearch.toLowerCase()) ||
    l.email?.toLowerCase().includes(leadSearch.toLowerCase())
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            <h2 className="text-xl font-bold">Overview</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {statCards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="p-6 rounded-xl border border-border"
                >
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-muted-foreground">{card.label}</p>
                    <card.icon className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-3xl font-bold">{card.value}</p>
                </motion.div>
              ))}
            </div>

            <div className="p-6 rounded-xl border border-border">
              <h3 className="font-semibold mb-4">Monthly Overview</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-blue-500/5 border border-blue-500/20">
                  <p className="text-2xl font-bold text-blue-500">{stats.newLeadsThisMonth}</p>
                  <p className="text-sm text-muted-foreground">New Leads This Month</p>
                </div>
                <div className="p-4 rounded-lg bg-green-500/5 border border-green-500/20">
                  <p className="text-2xl font-bold text-green-500">{stats.activeProjects}</p>
                  <p className="text-sm text-muted-foreground">Active Projects</p>
                </div>
                <div className="p-4 rounded-lg bg-purple-500/5 border border-purple-500/20">
                  <p className="text-2xl font-bold text-purple-500">{stats.activeSubscriptions}</p>
                  <p className="text-sm text-muted-foreground">Active Subscriptions</p>
                </div>
              </div>
            </div>
          </div>
        )

      case 'users':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">User Management</h2>
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search users..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Name</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Email</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Phone</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Role</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4 text-sm font-medium">{u.full_name}</td>
                      <td className="py-3 px-4 text-sm">{u.email}</td>
                      <td className="py-3 px-4 text-sm">{u.phone || '-'}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          u.role === 'admin' ? 'bg-purple-500/10 text-purple-500' : 'bg-blue-500/10 text-blue-500'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">
                        {formatDate(u.created_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'leads':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Lead Management</h2>
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={leadSearch}
                onChange={(e) => setLeadSearch(e.target.value)}
                placeholder="Search leads..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Name</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Email</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Service</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4 text-sm font-medium">{lead.name}</td>
                      <td className="py-3 px-4 text-sm">{lead.email}</td>
                      <td className="py-3 px-4 text-sm">{lead.service || '-'}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[lead.status]}`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">
                        {formatDate(lead.created_at)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-1">
                          {lead.status !== 'converted' && (
                            <button
                              onClick={() => updateLeadStatus(lead.id, 'converted')}
                              className="p-1.5 rounded hover:bg-green-500/10 text-green-500"
                              title="Mark converted"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </button>
                          )}
                          {lead.status !== 'contacted' && (
                            <button
                              onClick={() => updateLeadStatus(lead.id, 'contacted')}
                              className="p-1.5 rounded hover:bg-yellow-500/10 text-yellow-500"
                              title="Mark contacted"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          )}
                          {lead.status !== 'archived' && (
                            <button
                              onClick={() => updateLeadStatus(lead.id, 'archived')}
                              className="p-1.5 rounded hover:bg-red-500/10 text-red-500"
                              title="Archive"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'projects':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Project Management</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Project</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Client</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Package</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => (
                    <tr key={project.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4 text-sm font-medium">{project.title}</td>
                      <td className="py-3 px-4 text-sm">{project.users?.full_name || project.user_id.slice(0, 8)}</td>
                      <td className="py-3 px-4 text-sm">{project.package_type}</td>
                      <td className="py-3 px-4 text-sm font-medium">{formatCurrency(project.amount)}</td>
                      <td className="py-3 px-4">
                        <select
                          value={project.status}
                          onChange={(e) => updateProjectStatus(project.id, e.target.value as AdminProject['status'])}
                          className={`px-2 py-1 rounded-lg text-xs font-medium border-0 ${statusColors[project.status]} cursor-pointer`}
                        >
                          <option value="pending">Pending</option>
                          <option value="in_progress">In Progress</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">
                        {formatDate(project.created_at)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'subscriptions':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Subscription Management</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Client</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Plan</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Period</th>
                  </tr>
                </thead>
                <tbody>
                  {subscriptions.map((sub) => (
                    <tr key={sub.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4 text-sm font-medium">{sub.users?.full_name || sub.user_id.slice(0, 8)}</td>
                      <td className="py-3 px-4 text-sm">{sub.plan_name}</td>
                      <td className="py-3 px-4 text-sm font-medium">
                        {formatCurrency(sub.amount)}/mo
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[sub.status]}`}>
                          {sub.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">
                        {formatDate(sub.start_date)} - {formatDate(sub.end_date)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'blog':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Blog Management</h2>
              <button
                onClick={() => setShowBlogForm(!showBlogForm)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90"
              >
                <Plus className="w-4 h-4" />
                New Post
              </button>
            </div>

            {showBlogForm && (
              <form onSubmit={handleBlogSubmit} className="p-6 rounded-xl border border-border space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Title *</label>
                    <input
                      type="text"
                      value={blogForm.title}
                      onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                      required
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Slug</label>
                    <input
                      type="text"
                      value={blogForm.slug}
                      onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                      placeholder="auto-generated if empty"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Category *</label>
                    <input
                      type="text"
                      value={blogForm.category}
                      onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                      required
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                      placeholder="e.g. Design, Technology, Business"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Featured Image URL</label>
                    <input
                      type="url"
                      value={blogForm.featured_image}
                      onChange={(e) => setBlogForm({ ...blogForm, featured_image: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Excerpt</label>
                  <textarea
                    value={blogForm.excerpt}
                    onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Content *</label>
                  <textarea
                    value={blogForm.content}
                    onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                    required
                    rows={6}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={blogForm.published}
                      onChange={(e) => setBlogForm({ ...blogForm, published: e.target.checked })}
                      className="rounded border-border"
                    />
                    <span className="text-sm">Publish immediately</span>
                  </label>
                  <button
                    type="submit"
                    disabled={savingBlog}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-50"
                  >
                    {savingBlog ? 'Creating...' : 'Create Post'}
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Title</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Category</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Views</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {blogPosts.map((post) => (
                    <tr key={post.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4 text-sm font-medium max-w-xs truncate">{post.title}</td>
                      <td className="py-3 px-4 text-sm">{post.category}</td>
                      <td className="py-3 px-4 text-sm">{post.views}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          post.published ? 'bg-green-500/10 text-green-500' : 'bg-yellow-500/10 text-yellow-500'
                        }`}>
                          {post.published ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">
                        {formatDate(post.created_at)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-1">
                          <button
                            onClick={() => toggleBlogPublish(post.id, post.published)}
                            className="p-1.5 rounded hover:bg-blue-500/10 text-blue-500"
                            title={post.published ? 'Unpublish' : 'Publish'}
                          >
                            {post.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                          <button
                            onClick={() => deleteBlogPost(post.id)}
                            className="p-1.5 rounded hover:bg-red-500/10 text-red-500"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )

      case 'tickets':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Support Ticket Management</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Subject</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Client</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Priority</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.map((ticket) => (
                    <tr key={ticket.id} className="border-b border-border/50 hover:bg-muted/30">
                      <td className="py-3 px-4 text-sm font-medium max-w-xs truncate">{ticket.subject}</td>
                      <td className="py-3 px-4 text-sm">{ticket.users?.full_name || ticket.user_id.slice(0, 8)}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[ticket.priority]}`}>
                          {ticket.priority}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={ticket.status}
                          onChange={(e) => updateTicketStatus(ticket.id, e.target.value as AdminTicket['status'])}
                          className={`px-2 py-1 rounded-lg text-xs font-medium border-0 ${statusColors[ticket.status]} cursor-pointer`}
                        >
                          <option value="open">Open</option>
                          <option value="in_progress">In Progress</option>
                          <option value="resolved">Resolved</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">
                        {formatDate(ticket.created_at)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-1">
                          <button
                            onClick={() => updateTicketStatus(ticket.id, 'resolved')}
                            className="p-1.5 rounded hover:bg-green-500/10 text-green-500"
                            title="Resolve"
                          >
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => updateTicketStatus(ticket.id, 'closed')}
                            className="p-1.5 rounded hover:bg-red-500/10 text-red-500"
                            title="Close"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
    }
  }

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - Vedan Web Solution</title>
      </Helmet>
      <section className="py-20 min-h-[80vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <LayoutDashboard className="w-6 h-6 text-primary" />
              <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            </div>
            <p className="text-muted-foreground">Welcome back, {profile?.full_name}</p>
          </motion.div>

          {/* Tabs */}
          <div className="flex overflow-x-auto gap-2 mb-8 pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderTabContent()}
            </motion.div>
          )}
        </div>
      </section>
    </>
  )
}
