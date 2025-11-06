import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import MatrixRain from '@/components/MatrixRain';
import TerminalOutput from '@/components/TerminalOutput';
import ServerCard from '@/components/ServerCard';
import ProgressBar from '@/components/ProgressBar';
import StatCard from '@/components/StatCard';
import { Play, Square, Trash2, Zap, HardDrive, Clock } from 'lucide-react';

interface TerminalLine {
  timestamp: string;
  message: string;
}

interface ServerData {
  serverId: string;
  region: string;
  status: 'active' | 'idle' | 'attacking';
  playerCount?: number;
}

export default function Home() {
  const [targetUrl, setTargetUrl] = useState('');
  const [isAttacking, setIsAttacking] = useState(false);
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>([]);
  const [servers, setServers] = useState<ServerData[]>([]);
  const [stats, setStats] = useState({
    packets: 0,
    bandwidth: 0,
    duration: 0,
  });
  const [statsInterval, setStatsInterval] = useState<NodeJS.Timeout | null>(null);

  const getTimestamp = () => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { hour12: false });
  };


  const startAttack = async () => {
    if (!targetUrl.trim()) return;
    
    setIsAttacking(true);
    setTerminalLines([]);
    setServers([]);
    setStats({ packets: 0, bandwidth: 0, duration: 0 });

    const logs: TerminalLine[] = [
      { timestamp: getTimestamp(), message: '> CHES protokolü başlatılıyor...' },
      { timestamp: getTimestamp(), message: `> Hedef URL: ${targetUrl}` },
      { timestamp: getTimestamp(), message: '> Domain çözümleniyor...' },
      { timestamp: getTimestamp(), message: '> Place ID ayıklanıyor...' },
    ];
    setTerminalLines([...logs]);

    try {
      const response = await fetch('/api/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: targetUrl }),
      });

      const data = await response.json();

      if (!response.ok) {
        logs.push({ 
          timestamp: getTimestamp(), 
          message: `> HATA: ${data.error || 'Sunucular taranamadı'}` 
        });
        logs.push({ 
          timestamp: getTimestamp(), 
          message: `> Link geçersiz veya oyun özel olabilir` 
        });
        setTerminalLines([...logs]);
        setIsAttacking(false);
        return;
      }

      logs.push({ 
        timestamp: getTimestamp(), 
        message: `> Place ID: ${data.placeId}` 
      });
      logs.push({ 
        timestamp: getTimestamp(), 
        message: `> Aktif job instance'lar taranıyor...` 
      });
      logs.push({ 
        timestamp: getTimestamp(), 
        message: `> ${data.serverCount} aktif sunucu bulundu` 
      });

      const realServers: ServerData[] = data.servers.map((server: any) => ({
        serverId: server.serverId,
        region: 'GLOBAL',
        status: 'active' as const,
        playerCount: server.playerCount,
      }));

      setServers(realServers);

      realServers.forEach((server) => {
        logs.push({
          timestamp: getTimestamp(),
          message: `> Job ID: ${server.serverId} | Players: ${server.playerCount}`,
        });
      });

      if (realServers.length === 0) {
        logs.push({ 
          timestamp: getTimestamp(), 
          message: '> Uyarı: Şu anda aktif sunucu bulunamadı' 
        });
        setTerminalLines([...logs]);
        setIsAttacking(false);
        return;
      }

      logs.push({ timestamp: getTimestamp(), message: '> Saldırı başlatılıyor...' });
      logs.push({ timestamp: getTimestamp(), message: '> Bağlantı kuruldu' });
      logs.push({ timestamp: getTimestamp(), message: '> Saldırı aktif' });
      
      setTerminalLines([...logs]);

      let duration = 0;
      const interval = setInterval(() => {
        duration++;
        setStats({
          packets: Math.floor(Math.random() * 1000000) + duration * 50000,
          bandwidth: Math.floor(Math.random() * 500) + 400,
          duration: duration,
        });

        setServers(prev => prev.map(s => ({
          ...s,
          status: Math.random() > 0.3 ? 'attacking' : 'active',
        })));
      }, 1000);

      setStatsInterval(interval);

    } catch (error) {
      logs.push({ 
        timestamp: getTimestamp(), 
        message: `> HATA: Bağlantı hatası - Sunucuya ulaşılamıyor` 
      });
      logs.push({ 
        timestamp: getTimestamp(), 
        message: `> İnternet bağlantınızı kontrol edin` 
      });
      setTerminalLines([...logs]);
      setIsAttacking(false);
    }
  };

  const stopAttack = () => {
    console.log('Attack stopped');
    
    if (statsInterval) {
      clearInterval(statsInterval);
      setStatsInterval(null);
    }
    
    setTerminalLines(prev => [
      ...prev,
      { timestamp: getTimestamp(), message: '> Saldırı durduruldu' },
      { timestamp: getTimestamp(), message: '> Tüm bağlantılar kapatıldı' },
    ]);
    
    setServers(prev => prev.map(s => ({ ...s, status: 'idle' })));
    
    setTimeout(() => {
      setIsAttacking(false);
    }, 100);
  };

  const clearAll = () => {
    console.log('Clearing all data');
    
    if (statsInterval) {
      clearInterval(statsInterval);
      setStatsInterval(null);
    }
    
    setTargetUrl('');
    setIsAttacking(false);
    setTerminalLines([]);
    setServers([]);
    setStats({ packets: 0, bandwidth: 0, duration: 0 });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <MatrixRain />
      
      <div className="relative z-10">
        <header className="h-16 border-b-2 border-border flex items-center justify-between px-6 bg-background/80 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl md:text-4xl font-bold tracking-widest text-primary" data-testid="text-title">
              CHES SOFTWARE
            </h1>
            <div className="hidden md:flex items-center gap-2 text-xs font-mono">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-primary" data-testid="text-status">ONLINE</span>
            </div>
          </div>
          <div className="text-xs font-mono text-muted-foreground tracking-wider" data-testid="text-version">
            v2.4.7
          </div>
        </header>

        <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
          <Card className="p-6 md:p-8 border-2 border-card-border">
            <div className="space-y-4">
              <div>
                <label 
                  htmlFor="target-url" 
                  className="block text-sm font-semibold tracking-widest uppercase text-muted-foreground mb-2"
                >
                  HEDEF URL
                </label>
                <Input
                  id="target-url"
                  type="text"
                  placeholder="https://www.roblox.com/games/..."
                  value={targetUrl}
                  onChange={(e) => setTargetUrl(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !isAttacking && targetUrl.trim()) {
                      startAttack();
                    }
                  }}
                  className="h-14 px-4 text-base font-mono border-2 bg-background"
                  disabled={isAttacking}
                  data-testid="input-target-url"
                />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={startAttack}
                  disabled={isAttacking || !targetUrl.trim()}
                  className="h-14 flex-1 text-base font-semibold tracking-wider uppercase"
                  data-testid="button-start-attack"
                >
                  <Play className="w-5 h-5 mr-2" />
                  SALDIRI BAŞLAT
                </Button>
                
                <Button
                  onClick={stopAttack}
                  disabled={!isAttacking}
                  variant="destructive"
                  className="h-14 sm:w-auto px-8 text-base font-semibold tracking-wider uppercase"
                  data-testid="button-stop-attack"
                >
                  <Square className="w-5 h-5 mr-2" />
                  DURDUR
                </Button>
                
                <Button
                  onClick={clearAll}
                  variant="secondary"
                  className="h-14 sm:w-auto px-8 text-base font-semibold tracking-wider uppercase"
                  data-testid="button-clear"
                >
                  <Trash2 className="w-5 h-5 mr-2" />
                  TEMİZLE
                </Button>
              </div>
            </div>
          </Card>

          {terminalLines.length > 0 && (
            <TerminalOutput lines={terminalLines} isActive={isAttacking} />
          )}

          {servers.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold tracking-widest uppercase text-foreground">
                AKTİF SUNUCULAR
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {servers.map((server) => (
                  <ServerCard key={server.serverId} {...server} />
                ))}
              </div>
            </div>
          )}

          {isAttacking && (
            <>
              <div className="space-y-6">
                <h2 className="text-xl font-bold tracking-widest uppercase text-foreground">
                  SALDIRI METRİKLERİ
                </h2>
                <div className="space-y-4">
                  <ProgressBar 
                    label="PACKETS SENT" 
                    value={stats.packets} 
                    maxValue={10000000} 
                    unit="" 
                    animated={false}
                  />
                  <ProgressBar 
                    label="BANDWIDTH USAGE" 
                    value={stats.bandwidth} 
                    maxValue={1000} 
                    unit="MB/s" 
                    animated={false}
                  />
                  <ProgressBar 
                    label="ATTACK PROGRESS" 
                    value={(stats.duration * 10) % 100} 
                    maxValue={100} 
                    unit="%" 
                    animated={false}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-xl font-bold tracking-widest uppercase text-foreground">
                  İSTATİSTİKLER
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <StatCard 
                    label="TOTAL PACKETS" 
                    value={stats.packets} 
                    unit="sent" 
                    icon={Zap} 
                    animated={false}
                  />
                  <StatCard 
                    label="BANDWIDTH" 
                    value={stats.bandwidth} 
                    unit="MB/s" 
                    icon={HardDrive} 
                    animated={false}
                  />
                  <StatCard 
                    label="DURATION" 
                    value={stats.duration} 
                    unit="seconds" 
                    icon={Clock} 
                    animated={false}
                  />
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
