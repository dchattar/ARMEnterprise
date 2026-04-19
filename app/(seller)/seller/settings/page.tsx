import { auth } from '@/auth'
import { getSettings } from '@/db/queries'
import { Settings, Mail, Wrench, ShieldAlert, Save, HelpCircle, Info } from 'lucide-react'
import { redirect } from 'next/navigation'
import { SettingsForm } from './SettingsForm'

export const metadata = { title: 'Platform Settings' }

export default async function SellerSettingsPage() {
  const session = await auth()
  const user = session?.user as any

  if (user?.role !== 'admin') {
    redirect('/seller')
  }

  const config = await getSettings()

  return (
    <div className="anim-fade-up max-width-800">
      <header className="page-header">
        <div>
          <h1 className="page-title">Platform Settings</h1>
          <p className="page-subtitle">Configure global parameters and contact endpoints for ARM Enterprise.</p>
        </div>
      </header>

      <div className="flex flex-col gap-8">
        {/* Security Warning */}
        <div className="card" style={{ background: 'var(--accent-bg)', borderColor: 'var(--accent-dim)', display: 'flex', gap: '16px', alignItems: 'center' }}>
           <ShieldAlert className="text-accent" size={32} />
           <div>
              <h4 className="font-bold text-accent">Administrative Console</h4>
              <p className="text-xs text-secondary">These settings affect the global behavior of the platform. Ensure all email addresses and contact points are validated.</p>
           </div>
        </div>

        {/* Settings Form Section */}
        <section className="card">
           <div className="flex items-center gap-3 mb-8">
              <Settings size={20} className="text-muted" />
              <h3 className="text-lg font-bold">Global Configuration</h3>
           </div>

           <SettingsForm initialConfig={config} />
        </section>

        {/* Information Section */}
        <div className="grid-2 gap-6">
            <div className="card bg-surface-subtle">
                <div className="flex items-center gap-3 mb-3">
                    <Info size={18} className="text-accent" />
                    <h4 className="font-bold text-sm">Quotation Routing</h4>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                    The "Seller Email" address will receive all incoming RFQs from the storefront. Ensure this inbox is monitored to maintain fast response times.
                </p>
            </div>
            <div className="card bg-surface-subtle">
                <div className="flex items-center gap-3 mb-3">
                    <Wrench size={18} className="text-accent" />
                    <h4 className="font-bold text-sm">Technical Support</h4>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                    "Technical Contact Info" is displayed to buyers when they encounter issues or require specialist assistance with safety equipment specifications.
                </p>
            </div>
        </div>
      </div>
    </div>
  )
}
