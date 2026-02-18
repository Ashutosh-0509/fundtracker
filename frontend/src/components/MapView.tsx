import React, { useMemo } from 'react';
import { 
  MapContainer as LeafletMapContainer, 
  TileLayer as LeafletTileLayer, 
  Marker as LeafletMarker, 
  Popup as LeafletPopup, 
  ZoomControl as LeafletZoomControl 
} from 'react-leaflet';
// @ts-ignore
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  Project, 
  PROJECT_STATUS, 
  formatCurrency, 
  getStatusColor, 
  ROUTE_PATHS 
} from '@/lib/index';
import { mockProjects } from '@/data/index';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  MapPin, 
  Building2, 
  Calendar, 
  ArrowRight, 
  AlertCircle 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

// Type-safe workarounds for missing Leaflet types and component mismatches
const MapContainer = LeafletMapContainer as any;
const TileLayer = LeafletTileLayer as any;
const Marker = LeafletMarker as any;
const Popup = LeafletPopup as any;
const ZoomControl = LeafletZoomControl as any;

interface MapViewProps {
  projects?: Project[];
  className?: string;
}

// Custom marker creator using design system tokens
const createProjectIcon = (status: Project['status']) => {
  const color = getStatusColor(status);
  const isHighRisk = status === PROJECT_STATUS.HIGH_RISK;
  
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div class="relative flex items-center justify-center">
        ${isHighRisk ? '<div class="absolute w-8 h-8 rounded-full bg-destructive/30 animate-ping"></div>' : ''}
        <div 
          style="background-color: ${color}; border: 2px solid white; box-shadow: 0 4px 12px rgba(0,0,0,0.15);"
          class="w-5 h-5 rounded-full relative z-10"
        ></div>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

export function MapView({ projects = mockProjects, className }: MapViewProps) {
  // Default center point for India
  const center: [number, number] = [20.5937, 78.9629];
  const zoom = 5;

  const markers = useMemo(() => {
    return projects.map((project) => (
      <Marker
        key={project.id}
        position={[project.location.lat, project.location.lng]}
        icon={createProjectIcon(project.status)}
      >
        <Popup className="custom-leaflet-popup" minWidth={280}>
          <Card className="border-none shadow-none bg-transparent">
            <CardHeader className="p-0 pb-3">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-sm font-bold leading-tight">
                  {project.name}
                </CardTitle>
                <Badge 
                  variant={project.status === PROJECT_STATUS.HIGH_RISK ? "destructive" : "outline"}
                  className={cn(
                    "whitespace-nowrap shrink-0 text-[10px]",
                    project.status === PROJECT_STATUS.ON_TIME && "bg-chart-2/10 text-chart-2 border-chart-2/20",
                    project.status === PROJECT_STATUS.DELAYED && "bg-chart-1/10 text-chart-1 border-chart-1/20"
                  )}
                >
                  {project.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-0 space-y-3">
              <div className="space-y-1.5">
                <div className="flex items-center text-xs text-muted-foreground">
                  <Building2 className="w-3 h-3 mr-1.5" />
                  {project.department}
                </div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3 mr-1.5" />
                  {project.location.district}, {project.location.state}
                </div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3 mr-1.5" />
                  Est. {new Date(project.estimatedCompletion).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-medium">
                  <span className="text-muted-foreground">Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-1.5" />
              </div>

              <div className="pt-2 border-t flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Budget</p>
                  <p className="text-sm font-mono font-bold text-primary">
                    {formatCurrency(project.budget)}
                  </p>
                </div>
                <Link 
                  to={`${ROUTE_PATHS.PROJECTS}?id=${project.id}`}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {project.status === PROJECT_STATUS.HIGH_RISK && (
                <div className="mt-2 p-2 bg-destructive/5 rounded-md border border-destructive/20 flex items-start gap-2 animate-pulse">
                  <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                  <p className="text-[10px] text-destructive leading-tight font-medium">
                    Critical oversight required. Audit flagged for fiscal discrepancies.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </Popup>
      </Marker>
    ));
  }, [projects]);

  return (
    <div className={cn("relative w-full h-full rounded-xl overflow-hidden border border-border bg-muted/30", className)}>
      <style dangerouslySetInnerHTML={{ __html: `
        .leaflet-container {
          background: transparent !important;
          width: 100%;
          height: 100%;
          font-family: var(--font-sans);
        }
        .leaflet-popup-content-wrapper {
          background: var(--card) !important;
          color: var(--card-foreground) !important;
          border-radius: var(--radius) !important;
          padding: 8px !important;
          border: 1px solid var(--border) !important;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1) !important;
        }
        .leaflet-popup-tip {
          background: var(--card) !important;
          border: 1px solid var(--border) !important;
        }
        .custom-leaflet-popup .leaflet-popup-content {
          margin: 12px !important;
          width: auto !important;
        }
        .leaflet-control-zoom {
          border: 1px solid var(--border) !important;
          box-shadow: none !important;
        }
        .leaflet-control-zoom-in, .leaflet-control-zoom-out {
          background: var(--card) !important;
          color: var(--foreground) !important;
          border-bottom: 1px solid var(--border) !important;
        }
        .leaflet-bar a:hover {
          background: var(--secondary) !important;
        }
      `}} />
      
      <MapContainer
        center={center}
        zoom={zoom}
        zoomControl={false}
        className="z-0"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />
        <ZoomControl position="bottomright" />
        <React.Fragment>{markers}</React.Fragment>
      </MapContainer>

      {/* Map Legend */}
      <div className="absolute bottom-6 left-6 z-[1000] p-4 bg-background/80 backdrop-blur-md border border-border rounded-lg shadow-lg hidden md:block">
        <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Project Status</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-chart-2 border border-white"></div>
            <span className="text-xs font-medium">On Time</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-chart-1 border border-white"></div>
            <span className="text-xs font-medium">Delayed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive border border-white animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
            <span className="text-xs font-medium">High Risk</span>
          </div>
        </div>
      </div>
    </div>
  );
}
