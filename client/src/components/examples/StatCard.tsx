import StatCard from '../StatCard';
import { Zap, HardDrive, Clock } from 'lucide-react';

export default function StatCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <StatCard label="PACKETS SENT" value={8547231} unit="total" icon={Zap} animated={true} />
      <StatCard label="BANDWIDTH" value={987} unit="MB/s" icon={HardDrive} animated={true} />
      <StatCard label="DURATION" value={142} unit="seconds" icon={Clock} animated={true} />
    </div>
  );
}
