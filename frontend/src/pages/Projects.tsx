import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, LayoutGrid, List, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { ProjectCard } from '@/components/ProjectCard';
import { mockProjects } from '@/data/index';
import { 
  PROJECT_STATUS, 
  DEPARTMENTS, 
  Project, 
  ProjectStatus, 
  Department 
} from '@/lib/index';
import { Input } from '@/components/ui/input';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const springTransition = {
  type: "spring",
  stiffness: 300,
  damping: 30
};

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState<Department | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<ProjectStatus | 'all'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProjects = useMemo(() => {
    return mockProjects.filter((project) => {
      const matchesSearch = 
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.id.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesDept = selectedDept === 'all' || project.department === selectedDept;
      const matchesStatus = selectedStatus === 'all' || project.status === selectedStatus;

      return matchesSearch && matchesDept && matchesStatus;
    });
  }, [searchQuery, selectedDept, selectedStatus]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedDept('all');
    setSelectedStatus('all');
  };

  const isFiltered = searchQuery !== '' || selectedDept !== 'all' || selectedStatus !== 'all';

  return (
    <Layout>
      <div className="space-y-8 pb-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Infrastructure Projects</h1>
            <p className="text-muted-foreground mt-1">
              Real-time monitoring of {mockProjects.length} active government initiatives across India.
            </p>
          </div>
          
          <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-lg border border-border/50">
            <Button 
              variant={viewMode === 'grid' ? 'secondary' : 'ghost'} 
              size="sm"
              onClick={() => setViewMode('grid')}
              className="h-8 w-8 p-0"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button 
              variant={viewMode === 'list' ? 'secondary' : 'ghost'} 
              size="sm"
              onClick={() => setViewMode('list')}
              className="h-8 w-8 p-0"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-card border border-border/50 rounded-xl p-4 shadow-sm backdrop-blur-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Search */}
            <div className="md:col-span-5 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by project name or ID..."
                className="pl-10 h-10 border-border/50 bg-background/50"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Department Filter */}
            <div className="md:col-span-3">
              <Select 
                value={selectedDept} 
                onValueChange={(value) => setSelectedDept(value as any)}
              >
                <SelectTrigger className="h-10 border-border/50 bg-background/50">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-muted-foreground" />
                    <SelectValue placeholder="Department" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {DEPARTMENTS.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Status Filter */}
            <div className="md:col-span-3">
              <Select 
                value={selectedStatus} 
                onValueChange={(value) => setSelectedStatus(value as any)}
              >
                <SelectTrigger className="h-10 border-border/50 bg-background/50">
                  <div className="flex items-center gap-2">
                    <Filter className="h-3.5 w-3.5 text-muted-foreground" />
                    <SelectValue placeholder="Status" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value={PROJECT_STATUS.ON_TIME}>On Time</SelectItem>
                  <SelectItem value={PROJECT_STATUS.DELAYED}>Delayed</SelectItem>
                  <SelectItem value={PROJECT_STATUS.HIGH_RISK}>High Risk</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Clear Button */}
            <div className="md:col-span-1">
              <Button 
                variant="ghost" 
                className="w-full h-10 text-muted-foreground hover:text-foreground"
                disabled={!isFiltered}
                onClick={clearFilters}
              >
                <X className="h-4 w-4 mr-2 md:mr-0 lg:mr-2" />
                <span className="md:hidden lg:inline">Clear</span>
              </Button>
            </div>
          </div>

          {isFiltered && (
            <div className="mt-4 pt-4 border-t border-border/50 flex flex-wrap gap-2">
              <span className="text-xs font-medium text-muted-foreground flex items-center h-6">
                Active Filters:
              </span>
              {searchQuery && (
                <Badge variant="secondary" className="gap-1 px-2 py-0 h-6">
                  "{searchQuery}"
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchQuery('')} />
                </Badge>
              )}
              {selectedDept !== 'all' && (
                <Badge variant="secondary" className="gap-1 px-2 py-0 h-6">
                  {selectedDept}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedDept('all')} />
                </Badge>
              )}
              {selectedStatus !== 'all' && (
                <Badge variant="secondary" className="gap-1 px-2 py-0 h-6">
                  {selectedStatus}
                  <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedStatus('all')} />
                </Badge>
              )}
              <span className="text-xs text-muted-foreground ml-auto">
                Showing {filteredProjects.length} of {mockProjects.length} projects
              </span>
            </div>
          )}
        </div>

        {/* Project Results Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProjects.length > 0 ? (
            <motion.div 
              layout
              className={viewMode === 'grid' 
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                : "flex flex-col gap-4"
              }
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ ...springTransition, delay: index * 0.05 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-24 px-4 text-center"
            >
              <div className="h-20 w-20 bg-muted/50 rounded-full flex items-center justify-center mb-4">
                <Search className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold">No projects found</h3>
              <p className="text-muted-foreground mt-2 max-w-xs mx-auto">
                We couldn't find any projects matching your search criteria. Try adjusting your filters.
              </p>
              <Button variant="link" onClick={clearFilters} className="mt-4 text-primary">
                Reset all filters
              </Button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Summary Footer */}
        <div className="flex items-center justify-between border-t border-border/50 pt-8 mt-12">
          <div className="flex items-center gap-6">
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">On Track</span>
              <span className="text-lg font-mono font-bold text-chart-2">
                {mockProjects.filter(p => p.status === PROJECT_STATUS.ON_TIME).length}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Delayed</span>
              <span className="text-lg font-mono font-bold text-chart-1">
                {mockProjects.filter(p => p.status === PROJECT_STATUS.DELAYED).length}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">High Risk</span>
              <span className="text-lg font-mono font-bold text-destructive">
                {mockProjects.filter(p => p.status === PROJECT_STATUS.HIGH_RISK).length}
              </span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <Button variant="ghost" size="sm" className="gap-2 text-xs font-semibold">
              Budget <ArrowUpDown className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
