import type { TerminalLine } from '../types';

interface Props {
  line: TerminalLine;
}

export default function OutputLine({ line }: Props) {
  const style: React.CSSProperties = {
    animationDelay: `${line.delay}ms`,
  };

  // ascii lines preserve whitespace and use a smaller font
  if (line.type === 'ascii') {
    return (
      <pre className="output-line output-ascii" style={style}>
        {line.content}
      </pre>
    );
  }

  return (
    <div className={`output-line output-${line.type}`} style={style}>
      {line.content === '' ? <span>&nbsp;</span> : line.content}
    </div>
  );
}
