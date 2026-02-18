import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  HelpCircle,
  Clock,
  ShieldCheck,
  FileText,
  Info,
  Phone,
  Mail,
  AlertCircle
} from 'lucide-react';
import { Layout } from '@/components/Layout';
import { ComplaintForm } from '@/components/ComplaintForm';

const Complaints = () => {
  const timelineSteps = [
    {
      title: "Submission",
      description: "Submit your grievance with relevant details, budget codes, and supporting documents.",
      icon: <FileText className="w-5 h-5" />,
      status: "complete"
    },
    {
      title: "Verification",
      description: "Our department verifies the complaint and assigns a unique Tracking ID (TID) via SMS.",
      icon: <ShieldCheck className="w-5 h-5" />,
      status: "pending"
    },
    {
      title: "Investigation",
      description: "Concerned authorities conduct a site visit or financial audit of the project in question.",
      icon: <Clock className="w-5 h-5" />,
      status: "pending"
    },
    {
      title: "Resolution",
      description: "A final action report is published and the case is resolved within 15 working days.",
      icon: <CheckCircle2 className="w-5 h-5" />,
      status: "pending"
    }
  ];

  return (
    <Layout>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-12 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 text-primary font-semibold mb-2">
              <AlertCircle className="w-5 h-5" />
              <span>Citizen Empowerment Portal</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Public Expenditure <span className="text-primary">Grievance Redressal</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mt-4 leading-relaxed">
              The Public Expenditure Transparency & Monitoring System (PETMS) provides a platform for citizens to report delays, quality concerns, or financial irregularities in government-funded projects.
            </p>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Form Column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-card rounded-2xl border border-border/50 shadow-xl shadow-primary/5 overflow-hidden"
            >
              <div className="p-6 sm:p-10">
                <div className="flex items-center gap-4 mb-10">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    <Info className="w-7 h-7" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Submit New Grievance</h2>
                    <p className="text-sm text-muted-foreground">Fill in the details below to initiate an official enquiry</p>
                  </div>
                </div>
                
                <ComplaintForm />
              </div>
            </motion.div>
          </div>

          {/* Sidebar: Information & Help */}
          <div className="space-y-8">
            {/* Process Timeline Card */}
            <motion.section
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-secondary/30 rounded-2xl p-6 border border-border/50"
            >
              <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent" />
                Workflow Timeline
              </h3>
              <div className="space-y-10 relative">
                <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-border/50" />
                {timelineSteps.map((step, idx) => (
                  <div key={idx} className="relative flex gap-5">
                    <div className={`z-10 flex items-center justify-center w-10 h-10 rounded-full border-2 border-background shadow-sm transition-colors ${
                      idx === 0 ? 'bg-primary text-primary-foreground shadow-primary/20' : 'bg-muted text-muted-foreground'
                    }`}>
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-foreground text-sm">{step.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed font-medium">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

            {/* Support Contact Card */}
            <motion.section
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-card rounded-2xl p-8 border border-border shadow-sm ring-1 ring-border/5"
            >
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                Direct Support
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-accent/10 text-accent">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Toll-Free Helpline</p>
                    <p className="text-base font-mono font-bold">1800-419-PETMS</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Email Support</p>
                    <p className="text-sm font-semibold">support.redressal@petms.gov.in</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-border">
                  <div className="bg-muted/50 p-4 rounded-xl">
                    <p className="text-[10px] leading-relaxed text-muted-foreground">
                      <span className="font-bold block mb-1 text-foreground">CONFIDENTIALITY NOTICE:</span>
                      All information shared is protected under the Right to Information and Whistleblower Protection guidelines. Your identity will remain anonymous if requested in the form.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>
          </div>
        </div>

        {/* Footer Help Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 pt-10 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left"
        >
          <div>
            <p className="text-sm text-muted-foreground">
              © 2026 PETMS Monitoring Unit. All grievances are monitored by the Central Vigilance Commission.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm font-semibold text-primary hover:underline">Privacy Policy</a>
            <a href="#" className="text-sm font-semibold text-primary hover:underline">FAQ Section</a>
            <a href="#" className="text-sm font-semibold text-primary hover:underline">Status Tracker</a>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Complaints;