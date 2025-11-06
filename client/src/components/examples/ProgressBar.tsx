import ProgressBar from '../ProgressBar';

export default function ProgressBarExample() {
  return (
    <div className="space-y-6 p-6 bg-background">
      <ProgressBar label="PACKETS SENT" value={7543210} maxValue={10000000} unit="" animated={true} />
      <ProgressBar label="BANDWIDTH USAGE" value={847} maxValue={1000} unit="MB/s" animated={true} />
      <ProgressBar label="ATTACK PROGRESS" value={68} maxValue={100} unit="%" animated={true} />
      <ProgressBar label="CPU UTILIZATION" value={92} maxValue={100} unit="%" animated={true} />
    </div>
  );
}
