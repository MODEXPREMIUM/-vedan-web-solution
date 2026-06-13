import { Helmet } from 'react-helmet-async'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuth } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { formatCurrency, formatDate } from '@/lib/utils'
import {
  LayoutDashboard, FolderKanban, CreditCard, Ticket, User,
  Package, Loader2, Send, FileText, Phone, Mail, Calendar
} from 'lucide-react'
import toast from 'react-hot-toast'

type Tab = 'projects' | 'subscription' | 'billing' | 'tickets' | 'profile'

interface Project {
  id: string
  title: string
  description: string | null
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  package_type: string
  amount: number
  created_at: string
}

interface Subscription {
  id: string
  plan_name: string
  amount: number
  status: 'active' | 'cancelled' | 'expired'
  start_date: string
  end_date: string
}

interface Payment {
  id: string
  amount: number
  status: 'pending' | 'completed' | 'failed' | 'refunded'
  payment_method: string | null
  created_at: string
}

interface Ticket {
  id: string
  subject: string
  message: string
  status: 'open' | 'in_progress' | 'resolved' | 'closed'
  priority: 'low' | 'medium' | 'high' | 'urgent'
  created_at: string
}

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'projects', label: 'My Projects', icon: FolderKanban },
  { id: 'subscription', label: 'Subscription', icon: Package },
  { id: 'billing', label: 'Billing History', icon: CreditCard },
  { id: 'tickets', label: 'Support Tickets', icon: Ticket },
  { id: 'profile', label: 'Profile', icon: User },
]

const statusColors: Record<string, string> = {
  completed: 'bg-green-500/10 text-green-500',
  in_progress: 'bg-blue-500/10 text-blue-500',
  pending: 'bg-yellow-500/10 text-yellow-500',
  cancelled: 'bg-red-500/10 text-red-500',
  active: 'bg-green-500/10 text-green-500',
  expired: 'bg-red-500/10 text-red-500',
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

export default function DashboardPage() {
  const { user, profile, refreshProfile } = useAuth()
  const [activeTab, setActiveTab] = useState<Tab>('projects')
  const [projects, setProjects] = useState<Project[]>([])
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [payments, setPayments] = useState<Payment[]>([])
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(true)

  // Profile form state
  const [profileForm, setProfileForm] = useState({ fullName: '', phone: '' })
  const [savingProfile, setSavingProfile] = useState(false)

  // Ticket form state
  const [ticketForm, setTicketForm] = useState<{ subject: string; message: string; priority: 'low' | 'medium' | 'high' | 'urgent' }>({ subject: '', message: '', priority: 'medium' })
  const [creatingTicket, setCreatingTicket] = useState(false)
  const [showTicketForm, setShowTicketForm] = useState(false)

  useEffect(() => {
    if (user) {
      fetchDashboardData()
      setProfileForm({ fullName: profile?.full_name || '', phone: profile?.phone || '' })
    }
  }, [user, profile])

  const fetchDashboardData = async () => {
    if (!user) return
    setLoading(true)

    const [projectsRes, subRes, paymentsRes, ticketsRes] = await Promise.all([
      supabase.from('projects').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
      supabase.from('subscriptions').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(1).maybeSingle(),
      supabase.from('payments').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
      supabase.from('support_tickets').select('*').eq('user_id', user.id).order('created_at', { ascending: false }),
    ])

    if (projectsRes.data) setProjects(projectsRes.data)
    if (subRes.data) setSubscription(subRes.data)
    else setSubscription(null)
    if (paymentsRes.data) setPayments(paymentsRes.data)
    if (ticketsRes.data) setTickets(ticketsRes.data)

    setLoading(false)
  }

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setSavingProfile(true)
    const { error } = await supabase
      .from('users')
      .update({ full_name: profileForm.fullName, phone: profileForm.phone || null })
      .eq('id', user?.id)

    if (error) {
      toast.error(error.message)
    } else {
      toast.success('Profile updated!')
      await refreshProfile()
    }
    setSavingProfile(false)
  }

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return
    setCreatingTicket(true)
    const { error } = await supabase.from('support_tickets').insert({
      user_id: user.id,
      subject: ticketForm.subject,
      message: ticketForm.message,
      priority: ticketForm.priority,
      status: 'open',
    })

    if (error) {
      toast.error(error.message)
    } else {
      toast.success('Ticket created! We\'ll get back to you soon.')
      setTicketForm({ subject: '', message: '', priority: 'medium' })
      setShowTicketForm(false)
      fetchDashboardData()
    }
    setCreatingTicket(false)
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'projects':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">My Projects</h2>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : projects.length === 0 ? (
              <div className="text-center py-12">
                <FolderKanban className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No projects yet</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Get started by choosing a plan
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.id} className="p-5 rounded-xl border border-border">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{project.title}</h3>
                        <p className="text-sm text-muted-foreground">{project.package_type}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[project.status]}`}>
                        {project.status.replace('_', ' ')}
                      </span>
                    </div>
                    {project.description && (
                      <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
                    )}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        <Calendar className="w-3 h-3 inline mr-1" />
                        {formatDate(project.created_at)}
                      </span>
                      <span className="font-semibold">{formatCurrency(project.amount)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )

      case 'subscription':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">My Subscription</h2>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : subscription ? (
              <div className="p-6 rounded-xl border border-border">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold">{subscription.plan_name}</h3>
                    <p className="text-3xl font-bold mt-2">
                      {formatCurrency(subscription.amount)}
                      <span className="text-sm font-normal text-muted-foreground">/month</span>
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[subscription.status]}`}>
                    {subscription.status}
                  </span>
                </div>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <span>
                    Started: {formatDate(subscription.start_date)}
                  </span>
                  <span>
                    Ends: {formatDate(subscription.end_date)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No active subscription</p>
              </div>
            )}
          </div>
        )

      case 'billing':
        return (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Billing History</h2>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : payments.length === 0 ? (
              <div className="text-center py-12">
                <CreditCard className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No payment history yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Method</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map((payment) => (
                      <tr key={payment.id} className="border-b border-border/50">
                        <td className="py-3 px-4 text-sm">{formatDate(payment.created_at)}</td>
                        <td className="py-3 px-4 text-sm font-medium">{formatCurrency(payment.amount)}</td>
                        <td className="py-3 px-4 text-sm capitalize">{payment.payment_method || '-'}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[payment.status]}`}>
                            {payment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )

      case 'tickets':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Support Tickets</h2>
              <button
                onClick={() => setShowTicketForm(!showTicketForm)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                <FileText className="w-4 h-4" />
                New Ticket
              </button>
            </div>

            {showTicketForm && (
              <form onSubmit={handleCreateTicket} className="p-5 rounded-xl border border-border space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Subject *</label>
                  <input
                    type="text"
                    value={ticketForm.subject}
                    onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })}
                    required
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                    placeholder="Brief subject of your issue"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Priority</label>
                  <select
                    value={ticketForm.priority}
                    onChange={(e) => setTicketForm({ ...ticketForm, priority: e.target.value as 'low' | 'medium' | 'high' | 'urgent' })}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message *</label>
                  <textarea
                    value={ticketForm.message}
                    onChange={(e) => setTicketForm({ ...ticketForm, message: e.target.value })}
                    required
                    rows={4}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                    placeholder="Describe your issue in detail..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={creatingTicket}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  {creatingTicket ? 'Creating...' : 'Submit Ticket'}
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : tickets.length === 0 ? (
              <div className="text-center py-12">
                <Ticket className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No support tickets yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {tickets.map((ticket) => (
                  <div key={ticket.id} className="p-5 rounded-xl border border-border">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">{ticket.subject}</h3>
                      <div className="flex gap-2">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${priorityColors[ticket.priority]}`}>
                          {ticket.priority}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[ticket.status]}`}>
                          {ticket.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{ticket.message}</p>
                    <span className="text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3 inline mr-1" />
                      {formatDate(ticket.created_at)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )

      case 'profile':
        return (
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Profile Settings</h2>
            <form onSubmit={handleProfileUpdate} className="max-w-md space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    value={user?.email || ''}
                    disabled
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-muted text-muted-foreground cursor-not-allowed"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={profileForm.fullName}
                    onChange={(e) => setProfileForm({ ...profileForm, fullName: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="tel"
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={savingProfile}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {savingProfile ? 'Saving...' : 'Save Changes'}
              </button>
            </form>

            <div className="p-4 rounded-xl bg-muted/30 border border-border">
              <h3 className="font-semibold text-sm mb-2">Account Info</h3>
              <p className="text-xs text-muted-foreground">
                Role: <span className="capitalize">{profile?.role || 'user'}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Account created: {user?.created_at ? formatDate(user.created_at) : '-'}
              </p>
            </div>
          </div>
        )
    }
  }

  return (
    <>
      <Helmet>
        <title>Dashboard - Vedan Web Solution</title>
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
              <h1 className="text-3xl font-bold">Dashboard</h1>
            </div>
            <p className="text-muted-foreground">Welcome back, {profile?.full_name || user?.email}</p>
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
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderTabContent()}
          </motion.div>
        </div>
      </section>
    </>
  )
}
