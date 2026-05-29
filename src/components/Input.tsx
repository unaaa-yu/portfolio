import { forwardRef } from 'react';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  prompt: string;
}

const Input = forwardRef<HTMLInputElement, Props>(
  ({ value, onChange, onKeyDown, prompt }, ref) => {
    return (
      <div className="input-row">
        <span className="prompt">{prompt}</span>
        <input
          ref={ref}
          className="terminal-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="terminal input"
          style={{ width: value.length > 0 ? `${value.length}ch` : '2px' }}
        />
        <span className="cursor-block" aria-hidden />
      </div>
    );
  },
);

Input.displayName = 'Input';
export default Input;
