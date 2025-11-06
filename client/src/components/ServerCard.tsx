import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Server, Globe, Activity } from 'lucide-react';

interface ServerCardProps {
  serverId: string;
  ipAddress: string;
  region: string;
  status: 'active' | 'idle' | 'attacking';
  playerCount?: number;
}

export default function ServerCard({ serverId, ipAddress, region, status, playerCount }: ServerCardProps) {
  const statusColors = {
    active: 'bg-primary text-primary-foreground',
    idle: 'bg-muted text-muted-foreground',
    attacking: 'bg-destructive text-destructive-foreground',
  };

  return (
    <Card 
      className="p-4 border-2 border-card-border hover-elevate transition-all" 
      data-testid={`card-server-${serverId}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
            SERVER
          </span>
        </div>
        <Badge className={`text-xs ${statusColors[status]}`} data-testid={`badge-status-${serverId}`}>
          {status.toUpperCase()}
        </Badge>
      </div>
      
      <div className="space-y-2 font-mono text-sm">
        <div className="flex items-center gap-2">
          <Activity className="w-3 h-3 text-primary shrink-0" />
          <span className="text-foreground truncate" data-testid={`text-serverid-${serverId}`}>
            {serverId}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <Globe className="w-3 h-3 text-primary shrink-0" />
          <span className="text-muted-foreground" data-testid={`text-ip-${serverId}`}>
            {ipAddress}
          </span>
        </div>
        
        <div className="flex items-center justify-between text-xs pt-2 border-t border-border">
          <span className="text-muted-foreground">Region:</span>
          <span className="text-foreground font-semibold" data-testid={`text-region-${serverId}`}>
            {region}
          </span>
        </div>
        
        {playerCount !== undefined && (
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Players:</span>
            <span className="text-primary font-semibold" data-testid={`text-players-${serverId}`}>
              {playerCount}
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}
