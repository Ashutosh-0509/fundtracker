import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Building2, User, Clock, AlertCircle, IndianRupee, TrendingUp } from 'lucide-react';
import { 
  Project, 
  PROJECT_STATUS, 
  formatCurrency, 
  getStatusColor 
} from '@/lib/index';
import { IMAGES } from '@/assets/images';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface ProjectCardProps {
  project: Project;
}

/**
 * ProjectCard Component
 * Displays a detailed overview of a government project with budget, progress, and status indicators.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  // Deterministic image selection based on project ID
  const imagePool = [
    IMAGES.CONSTRUCTION_PROJECT_1,
    IMAGES.CONSTRUCTION_PROJECT_2,
    IMAGES.CONSTRUCTION_PROJECT_4,
  ];
  const projectImage = imagePool[project.id.length % imagePool.length];

  const isHighRisk = project.status === PROJECT_STATUS.HIGH_RISK;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="h-full"
    >
      <Card className="overflow-hidden h-full border-border/50 bg-card/50 backdrop-blur-sm transition-all hover:shadow-lg hover:shadow-primary/5">
        {/* Project Image & Status Overlay */}
        <div className="relative h-48 w-full overflow-hidden">
          <img
            src={projectImage}
            alt={project.name}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute top-3 right-3 flex flex-col gap-2 items-end">
            <Badge
              style={{ 
                backgroundColor: getStatusColor(project.status), 
                color: 'white', 
                border: 'none'
              }}
              className="shadow-sm font-semibold tracking-wide px-3 py-1"
            >
              {project.status}
            </Badge>
            {isHighRisk && (
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="bg-destructive p-1 rounded-full text-white"
              >
                <AlertCircle className="h-4 w-4" />
              </motion.div>
            )}
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <p className="text-xs font-medium text-white/80 flex items-center gap-1 uppercase tracking-wider">
              <Building2 className="h-3 w-3" />
              {project.department}
            </p>
          </div>
        </div>

        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-lg font-bold line-clamp-1 text-foreground leading-tight">
                {project.name}
              </CardTitle>
              <CardDescription className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                {project.location.district}, {project.location.state}
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Progress Section */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-mono">{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-1.5" />
          </div>

          {/* Financials */}
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="space-y-0.5">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Budget</p>
              <p className="font-mono text-sm font-bold text-foreground">
                {formatCurrency(project.budget)}
              </p>
            </div>
            <div className="space-y-0.5">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Spent</p>
              <div className="flex items-center gap-1.5">
                <p className="font-mono text-sm font-bold text-primary">
                  {formatCurrency(project.spent)}
                </p>
                <TrendingUp className="h-3 w-3 text-primary" />
              </div>
            </div>
          </div>

          {/* Details & Metadata */}
          <div className="pt-2 border-t border-border/50 grid grid-cols-1 gap-2">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <User className="h-3.5 w-3.5 text-primary/70" />
              <span className="truncate">{project.contractor}</span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                <span>Starts: {new Date(project.startDate).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" />
                <span>Est: {new Date(project.estimatedCompletion).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
