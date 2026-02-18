import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  MapPin, 
  AlertTriangle, 
  Clock, 
  CheckCircle2, 
  Layers, 
  ChevronRight 
} from 'lucide-react';
import { Layout } from '@/components/Layout';
import { MapView } from '@/components/MapView';
import { mockProjects } from '@/data/index';
import { PROJECT_STATUS, DEPARTMENTS, Project } from '@/lib/index';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function MapPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [deptFilter, setDeptFilter] = useState<string>('all');

  const filteredProjects = useMemo(() => {
    return mockProjects.filter((project) => {
      const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           project.location.district.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
      const matchesDept = deptFilter === 'all' || project.department === deptFilter;
      
      return matchesSearch && matchesStatus && matchesDept;
    });
  }, [searchTerm, statusFilter, deptFilter]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case PROJECT_STATUS.ON_TIME: return <CheckCircle2 className="w-4 h-4 text-chart-2" />;
      case PROJECT_STATUS.DELAYED: return <Clock className="w-4 h-4 text-chart-1" />;
      case PROJECT_STATUS.HIGH_RISK: return <AlertTriangle className="w-4 h-4 text-destructive" />;
      default: return null;
    }
  };

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row h-[calc(100vh-100px)] gap-6 overflow-hidden">
        {/* Sidebar Filters & Results */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-96 flex flex-col gap-4 overflow-y-auto pr-2"
        >
          <Card className="border-border/50 bg-card/50 backdrop-blur-md sticky top-0 z-10">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Filter className="w-5 h-5 text-primary" />
                Project Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="Search projects or districts..."
                  className="pl-9 bg-background/50"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</label>
                <div className="flex flex-wrap gap-2">
                  {['all', ...Object.values(PROJECT_STATUS)].map((status) => (
                    <Button
                      key={status}
                      variant={statusFilter === status ? 'default' : 'outline'}
                      size="sm"
                      className="capitalize h-8"
                      onClick={() => setStatusFilter(status)}
                    >
                      {status.replace(/_/g, ' ').toLowerCase()}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Department</label>
                <select 
                  className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background/50 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  value={deptFilter}
                  onChange={(e) => setDeptFilter(e.target.value)}
                >
                  <option value="all">All Departments</option>
                  {DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
            </CardContent>
          </Card>

          <div className="flex-1 space-y-3">
            <div className="flex items-center justify-between px-2">
              <span className="text-sm text-muted-foreground font-medium">
                Found {filteredProjects.length} Projects
              </span>
              <Badge variant="outline" className="font-mono">
                Live Data 2026
              </Badge>
            </div>

            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group p-4 rounded-xl border border-border/50 bg-card hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(project.status)}
                      <span className="text-xs font-mono text-muted-foreground">{project.id}</span>
                    </div>
                    <Badge 
                      variant="secondary" 
                      className={`
                        ${project.status === PROJECT_STATUS.HIGH_RISK ? 'bg-destructive/10 text-destructive border-destructive/20' : ''}
                        ${project.status === PROJECT_STATUS.DELAYED ? 'bg-chart-1/10 text-chart-1 border-chart-1/20' : ''}
                        ${project.status === PROJECT_STATUS.ON_TIME ? 'bg-chart-2/10 text-chart-2 border-chart-2/20' : ''}
                      `}
                    >
                      {project.status.replace(/_/g, ' ')}
                    </Badge>
                  </div>
                  <h4 className="text-sm font-semibold group-hover:text-primary transition-colors line-clamp-2 mb-2">
                    {project.name}
                  </h4>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {project.location.district}, {project.location.state}
                    </div>
                    <div className="flex items-center gap-1 font-mono font-medium">
                      ₹{(project.budget / 10000000).toFixed(1)} Cr
                    </div>
                  </div>
                  <div className="mt-3 w-full bg-muted h-1 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      className={`h-full ${
                        project.status === PROJECT_STATUS.HIGH_RISK ? 'bg-destructive' : 
                        project.status === PROJECT_STATUS.DELAYED ? 'bg-chart-1' : 'bg-chart-2'
                      }`}
                    />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Main Map View */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 rounded-2xl border border-border/50 overflow-hidden shadow-2xl relative bg-muted"
        >
          <div className="absolute top-4 left-4 z-50 flex items-center gap-2 pointer-events-none">
             <div className="bg-background/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-border/50 flex items-center gap-2 shadow-sm pointer-events-auto">
                <Layers className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold uppercase tracking-wider">Interactive Geographic View</span>
             </div>
          </div>
          
          <div className="absolute bottom-6 right-6 z-50 pointer-events-none">
             <div className="bg-background/90 backdrop-blur-md p-4 rounded-xl border border-border/50 shadow-xl pointer-events-auto flex flex-col gap-2">
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Map Legend</div>
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-chart-2 animate-pulse" />
                  <span className="text-xs font-medium">On Time Projects</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-chart-1" />
                  <span className="text-xs font-medium">Delayed (Review Required)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-destructive animate-ping shadow-[0_0_8px_rgba(255,0,0,0.5)]" />
                  <span className="text-xs font-medium">High Risk (Immediate Audit)</span>
                </div>
             </div>
          </div>

          <MapView 
            projects={filteredProjects} 
            className="w-full h-full"
          />
        </motion.div>
      </div>
    </Layout>
  );
}
