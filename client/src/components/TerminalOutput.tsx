import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';

interface TerminalLine {
  timestamp: string;
  message: string;
}

interface TerminalOutputProps {
  lines: TerminalLine[];
  isActive?: boolean;
}

export default function TerminalOutput({ lines, isActive = false }: TerminalOutputProps) {
  const [displayedLines, setDisplayedLines] = useState<TerminalLine[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!isActive || currentIndex >= lines.length) return;

    const timer = setTimeout(() => {
      setDisplayedLines(prev => [...prev, lines[currentIndex]]);
      setCurrentIndex(prev => prev + 1);
    }, 150);

    return () => clearTimeout(timer);
  }, [currentIndex, lines, isActive]);

  useEffect(() => {
    if (isActive) {
      setDisplayedLines([]);
      setCurrentIndex(0);
    }
  }, [isActive]);

  return (
    <Card className="p-6 bg-card border-2 border-card-border overflow-hidden" data-testid="card-terminal">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold tracking-widest uppercase text-muted-foreground">
          SYSTEM LOG
        </h3>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-destructive" data-testid="indicator-status-1" />
          <div className="w-3 h-3 rounded-full bg-chart-5" data-testid="indicator-status-2" />
          <div className="w-3 h-3 rounded-full bg-primary" data-testid="indicator-status-3" />
        </div>
      </div>
      <div className="max-h-96 overflow-y-auto space-y-1 font-mono text-xs leading-relaxed" data-testid="container-terminal-output">
        {displayedLines.map((line, index) => (
          <div key={index} className="flex gap-3">
            <span className="text-muted-foreground shrink-0" data-testid={`text-timestamp-${index}`}>
              [{line.timestamp}]
            </span>
            <span className="text-primary" data-testid={`text-message-${index}`}>
              {line.message}
            </span>
          </div>
        ))}
        {isActive && currentIndex < lines.length && (
          <div className="flex gap-3">
            <span className="text-muted-foreground shrink-0">...</span>
            <span className="text-primary animate-pulse" data-testid="cursor-blink">▊</span>
          </div>
        )}
      </div>
    </Card>
  );
}
