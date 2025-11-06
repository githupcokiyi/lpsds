import TerminalOutput from '../TerminalOutput';

export default function TerminalOutputExample() {
  const mockLines = [
    { timestamp: '14:23:01', message: '> Initializing connection...' },
    { timestamp: '14:23:02', message: '> Resolving target URL...' },
    { timestamp: '14:23:03', message: '> Scanning for active servers...' },
    { timestamp: '14:23:04', message: '> Found 12 active job instances' },
  ];

  return <TerminalOutput lines={mockLines} isActive={true} />;
}
