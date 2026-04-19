import { auth } from '@/auth'
import { User, Mail, Building, Phone, Calendar, Shield, BadgeCheck } from 'lucide-react'

export const metadata = { title: 'My Profile' }

export default async function BuyerProfilePage() {
  const session = await auth()
  const user = session?.user as any

  const profileFields = [
    { label: 'Full Name', value: user.name, icon: User },
    { label: 'Work Email', value: user.email, icon: Mail },
    { label: 'Company', value: user.company || 'Not Specified', icon: Building },
    { label: 'Phone', value: user.phone || 'Not Specified', icon: Phone },
  ]

  return (
    <div className="anim-fade-up max-width-800 mx-auto">
      <header className="page-header">
        <div>
          <h1 className="page-title">Profile Settings</h1>
          <p className="page-subtitle">Manage your account information and preferences.</p>
        </div>
      </header>

      <div className="grid gap-8">
        {/* Profile Card */}
        <section className="card flex flex-col md:flex-row gap-8 items-start">
          <div className="w-24 h-24 rounded-full bg-accent-bg flex items-center justify-center text-3xl font-bold text-accent border-4 border-surface-2">
            {user.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              {user.name}
              <BadgeCheck className="text-accent" size={24} />
            </h2>
            <p className="text-secondary mb-4">{user.company || 'Independent Buyer'}</p>
            <div className="flex flex-wrap gap-4">
               <span className="badge" style={{ background: 'var(--surface-2)', padding: '4px 12px' }}>
                 Role: <span className="text-accent ml-1 uppercase">{user.role}</span>
               </span>
               <span className="badge" style={{ background: 'var(--surface-2)', padding: '4px 12px' }}>
                 ID: <span className="text-muted ml-1 monospace text-xs">{user.id}</span>
               </span>
            </div>
          </div>
        </section>

        {/* Details Grid */}
        <section className="card">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Shield size={20} className="text-accent" />
            Account Details
          </h3>
          <div className="grid-2 gap-y-6">
            {profileFields.map((field, i) => (
              <div key={i} className="flex flex-col gap-1">
                <label className="text-xs font-bold text-muted uppercase tracking-wider">
                  {field.label}
                </label>
                <div className="flex items-center gap-3 text-primary font-medium p-3 bg-surface-2 rounded-lg border border-divider">
                  <field.icon size={16} className="text-accent" />
                  {field.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Security / Metadata */}
        <section className="card bg-surface-subtle" style={{ borderColor: 'var(--accent-bg-md)' }}>
           <div className="flex items-center gap-4">
              <div className="p-3 bg-accent-bg rounded-xl">
                 <Calendar className="text-accent" size={24} />
              </div>
              <div>
                 <p className="text-xs font-bold text-muted uppercase">Member Since</p>
                 <p className="font-bold">Verified Professional on ARM Enterprise</p>
              </div>
           </div>
        </section>
      </div>
    </div>
  )
}
