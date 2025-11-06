import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Server, Activity, Users } from 'lucide-react';

interface ServerCardProps {
  serverId: string;
  region: string;
  status: 'active' | 'idle' | 'attacking';
  playerCount?: number;
}

export default function ServerCard({ serverId, region, status, playerCount }: ServerCardProps) {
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
      
      <div className="space-y-3 font-mono text-sm">
        <div className="flex items-start gap-2">
          <Activity className="w-3 h-3 text-primary shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <div className="text-xs text-muted-foreground mb-1">JOB ID</div>
            <span className="text-foreground break-all" data-testid={`text-serverid-${serverId}`}>
              {serverId}
            </span>
          </div>
        </div>
        
        {playerCount !== undefined && (
          <div className="flex items-center gap-2 pt-2 border-t border-border">
            <Users className="w-3 h-3 text-primary shrink-0" />
            <span className="text-muted-foreground text-xs">Players:</span>
            <span className="text-primary font-semibold text-lg ml-auto" data-testid={`text-players-${serverId}`}>
              {playerCount}
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}
