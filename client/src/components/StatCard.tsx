import { Card } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StatCardProps {
  label: string;
  value: number;
  unit?: string;
  icon: LucideIcon;
  animated?: boolean;
}

export default function StatCard({ label, value, unit = '', icon: Icon, animated = true }: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!animated) {
      setDisplayValue(value);
      return;
    }

    const duration = 2000;
    const steps = 60;
    const stepValue = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += stepValue;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value, animated]);

  return (
    <Card 
      className="p-6 border-2 border-card-border hover-elevate" 
      data-testid={`card-stat-${label.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-center gap-3 mb-3">
        <Icon className="w-5 h-5 text-primary" />
        <span className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
          {label}
        </span>
      </div>
      <div className="font-mono">
        <div className="text-4xl font-bold text-primary mb-1" data-testid={`text-stat-value-${label.toLowerCase().replace(/\s+/g, '-')}`}>
          {displayValue.toLocaleString()}
        </div>
        <div className="text-xs text-muted-foreground uppercase tracking-wide">
          {unit}
        </div>
      </div>
    </Card>
  );
}
