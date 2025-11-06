import ServerCard from '../ServerCard';

export default function ServerCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <ServerCard
        serverId="a1b2c3d4-e5f6-7890-1234"
        region="GLOBAL"
        status="active"
        playerCount={12}
      />
      <ServerCard
        serverId="f6e5d4c3-b2a1-0987-5678"
        region="GLOBAL"
        status="attacking"
        playerCount={8}
      />
      <ServerCard
        serverId="9876543210-abcd-efgh"
        region="GLOBAL"
        status="idle"
        playerCount={3}
      />
    </div>
  );
}
