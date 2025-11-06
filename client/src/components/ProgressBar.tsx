import { useEffect, useState } from 'react';

interface ProgressBarProps {
  label: string;
  value: number;
  maxValue: number;
  unit?: string;
  animated?: boolean;
}

export default function ProgressBar({ label, value, maxValue, unit = '', animated = true }: ProgressBarProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const percentage = Math.min((value / maxValue) * 100, 100);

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
    <div className="space-y-2" data-testid={`container-progress-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-widest uppercase text-muted-foreground">
          {label}
        </span>
        <span className="text-xs font-mono text-primary" data-testid={`text-value-${label.toLowerCase().replace(/\s+/g, '-')}`}>
          {displayValue.toLocaleString()}{unit} / {maxValue.toLocaleString()}{unit}
        </span>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden border border-border">
        <div
          className="h-full bg-primary transition-all duration-500 ease-out relative overflow-hidden"
          style={{ width: `${percentage}%` }}
          data-testid={`bar-progress-${label.toLowerCase().replace(/\s+/g, '-')}`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-foreground/20 to-transparent animate-pulse" />
        </div>
      </div>
    </div>
  );
}
