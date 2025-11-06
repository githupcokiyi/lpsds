import ServerCard from '../ServerCard';

export default function ServerCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <ServerCard
        serverId="a1b2c3d4-e5f6-7890"
        ipAddress="192.168.1.42"
        region="US-EAST"
        status="active"
        playerCount={12}
      />
      <ServerCard
        serverId="f6e5d4c3-b2a1-0987"
        ipAddress="10.0.0.156"
        region="EU-WEST"
        status="attacking"
        playerCount={8}
      />
      <ServerCard
        serverId="9876543210-abcd"
        ipAddress="172.16.0.99"
        region="ASIA-SE"
        status="idle"
      />
    </div>
  );
}
