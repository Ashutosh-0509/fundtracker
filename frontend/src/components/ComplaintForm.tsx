import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Upload, 
  AlertCircle, 
  CheckCircle2, 
  FileText, 
  ShieldAlert, 
  Clock, 
  Construction 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { springPresets, fadeInUp } from '@/lib/motion';

const complaintSchema = z.object({
  projectName: z.string().min(3, 'Project name must be at least 3 characters'),
  category: z.enum(['Corruption', 'Quality Issue', 'Delay', 'Safety', 'Environmental', 'Other']),
  priority: z.enum(['Low', 'Medium', 'High', 'Urgent']),
  description: z.string().min(20, 'Please provide a more detailed description (min 20 characters)'),
  location: z.string().optional(),
});

type ComplaintFormValues = z.infer<typeof complaintSchema>;

export function ComplaintForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<ComplaintFormValues>({
    resolver: zodResolver(complaintSchema),
    defaultValues: {
      category: 'Other',
      priority: 'Medium',
    },
  });

  const onSubmit = async (data: ComplaintFormValues) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log('Complaint Submitted:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setFileName(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="max-w-2xl mx-auto py-12"
      >
        <Card className="border-2 border-chart-2/20 bg-card/50 backdrop-blur-md text-center py-10">
          <CardContent className="flex flex-col items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-chart-2/10 flex items-center justify-center text-chart-2">
              <CheckCircle2 size={48} />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight text-foreground">Complaint Registered</h2>
              <p className="text-muted-foreground text-lg">
                Your grievance has been successfully submitted to the PETMS Monitoring Cell.
              </p>
            </div>
            <div className="bg-muted/50 p-4 rounded-lg border border-border w-full max-w-sm">
              <p className="text-sm font-mono text-muted-foreground">Tracking ID: <span className="text-foreground font-bold">PETMS-2026-X8B2Z</span></p>
            </div>
            <Button 
              onClick={() => setIsSuccess(false)} 
              variant="outline" 
              className="mt-4"
            >
              Submit Another Report
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      className="max-w-3xl mx-auto"
    >
      <Card className="border-border/50 shadow-xl overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-primary via-accent to-destructive" />
        <CardHeader className="space-y-1 pb-8">
          <div className="flex items-center gap-2 text-primary mb-2">
            <ShieldAlert size={20} />
            <span className="text-xs font-bold tracking-widest uppercase">Citizen Vigilance Portal</span>
          </div>
          <CardTitle className="text-3xl font-bold">Public Expenditure Grievance Form</CardTitle>
          <CardDescription className="text-base">
            Report discrepancies, delays, or quality issues in ongoing public infrastructure projects. 
            Your identity can remain confidential.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form id="complaint-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Project Name */}
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="projectName" className="flex items-center gap-2">
                  <Construction size={16} /> Project Name / ID
                </Label>
                <Input
                  id="projectName"
                  placeholder="e.g., Smart City Drainage System Phase II"
                  className={errors.projectName ? 'border-destructive' : ''}
                  {...register('projectName')}
                />
                {errors.projectName && (
                  <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.projectName.message}
                  </p>
                )}
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label htmlFor="category">Issue Category</Label>
                <Select 
                  onValueChange={(value) => setValue('category', value as any)}
                  defaultValue="Other"
                >
                  <SelectTrigger className={errors.category ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Corruption">Corruption / Bribery</SelectItem>
                    <SelectItem value="Quality Issue">Poor Construction Quality</SelectItem>
                    <SelectItem value="Delay">Unexplained Delays</SelectItem>
                    <SelectItem value="Safety">Public Safety Hazard</SelectItem>
                    <SelectItem value="Environmental">Environmental Violation</SelectItem>
                    <SelectItem value="Other">Other Discrepancy</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Priority */}
              <div className="space-y-2">
                <Label htmlFor="priority">Severity / Priority</Label>
                <Select 
                  onValueChange={(value) => setValue('priority', value as any)}
                  defaultValue="Medium"
                >
                  <SelectTrigger className={errors.priority ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low (Observation)</SelectItem>
                    <SelectItem value="Medium">Medium (Standard Issue)</SelectItem>
                    <SelectItem value="High">High (Serious Impact)</SelectItem>
                    <SelectItem value="Urgent">Urgent (Critical Risk)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Description */}
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="description" className="flex items-center gap-2">
                  <FileText size={16} /> Detailed Description
                </Label>
                <Textarea
                  id="description"
                  placeholder="Provide specific details including dates, locations, and observed discrepancies..."
                  className={`min-h-[150px] resize-none ${errors.description ? 'border-destructive' : ''}`}
                  {...register('description')}
                />
                <div className="flex justify-between items-center mt-1">
                  {errors.description ? (
                    <p className="text-xs text-destructive flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.description.message}
                    </p>
                  ) : (
                    <p className="text-xs text-muted-foreground">Minimum 20 characters required.</p>
                  )}
                  <p className="text-xs text-muted-foreground">{watch('description')?.length || 0} characters</p>
                </div>
              </div>

              {/* File Upload Mock */}
              <div className="space-y-2 md:col-span-2">
                <Label>Supporting Evidence (Photos/Docs)</Label>
                <div 
                  className="border-2 border-dashed border-border rounded-lg p-8 flex flex-col items-center justify-center gap-3 bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer relative"
                  onClick={() => document.getElementById('file-upload')?.click()}
                >
                  <Upload className="text-muted-foreground" size={32} />
                  <div className="text-center">
                    <p className="text-sm font-medium">{fileName || 'Click or drag files to upload'}</p>
                    <p className="text-xs text-muted-foreground mt-1">PNG, JPG, PDF up to 10MB</p>
                  </div>
                  <input 
                    id="file-upload" 
                    type="file" 
                    className="hidden" 
                    onChange={handleFileChange} 
                  />
                </div>
              </div>
            </div>

            <Alert variant="default" className="bg-primary/5 border-primary/20">
              <Clock className="h-4 w-4 text-primary" />
              <AlertTitle className="text-primary font-semibold">Processing Timeline</AlertTitle>
              <AlertDescription className="text-xs text-muted-foreground">
                All submitted reports are typically reviewed within 48 business hours. 
                Urgent matters are prioritized by the District Vigilance Officer.
              </AlertDescription>
            </Alert>
          </form>
        </CardContent>

        <CardFooter className="bg-muted/30 border-t border-border flex flex-col sm:flex-row gap-4 items-center justify-between p-6">
          <p className="text-xs text-muted-foreground max-w-[400px]">
            By submitting this form, you certify that the information provided is true to the best of your knowledge. 
            False reporting is subject to legal action.
          </p>
          <Button 
            type="submit" 
            form="complaint-form"
            className="w-full sm:w-auto min-w-[180px] h-11 bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex items-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                >
                  <Clock size={18} />
                </motion.div>
                Processing...
              </div>
            ) : (
              <div className="flex items-center gap-2 font-semibold">
                <Send size={18} />
                Submit Grievance
              </div>
            )}
          </Button>
        </CardFooter>
      </Card>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 opacity-80">
        {[ 
          { icon: <ShieldAlert className="text-primary" />, title: "Secure Encryption", desc: "Your data is protected with 256-bit encryption" },
          { icon: <Clock className="text-accent" />, title: "Real-time Tracking", desc: "Track your complaint status via the dashboard" },
          { icon: <CheckCircle2 className="text-chart-2" />, title: "Direct Action", desc: "Directly escalated to relevant department heads" }
        ].map((feature, i) => (
          <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50">
            <div className="mt-1">{feature.icon}</div>
            <div>
              <h4 className="font-bold text-sm">{feature.title}</h4>
              <p className="text-xs text-muted-foreground">{feature.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
