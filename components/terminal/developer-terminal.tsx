'use client';

import { FormEvent, useMemo, useRef, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { ArrowUpRight, Terminal as TerminalIcon } from 'lucide-react';
import { projects, site } from '@/lib/site';
import { handsOnSkills, learningSkills } from '@/lib/skills';

type Entry = { command: string; lines: string[] };
const help = ['Available commands:', '  help       Show available commands', '  about      A short introduction', '  skills     Explore verified skills and learning areas', '  projects   List selected projects', '  education  Show academic background', '  contact    Show professional contact links', '  clear      Clear terminal history'];

function runCommand(raw: string): string[] {
  const command = raw.trim().toLowerCase();
  if (!command) return [];
  if (command === 'help') return help;
  if (command === 'about') return [`${site.name} — ${site.role}.`, 'Computer Science student focused on full-stack engineering and applied AI learning.'];
  if (command === 'skills') return [`Hands-on: ${handsOnSkills.map((skill) => skill.name).join(', ')}.`, `Currently learning: ${learningSkills.map((skill) => skill.name).join(', ')}.`];
  if (command === 'projects') return projects.map((project) => `${project.number}  ${project.title} — ${project.category}`);
  if (command === 'education') return ['BSCS — Mohammad Ali Jinnah University', 'Currently in 5th semester.'];
  if (command === 'contact') return [`GitHub: ${site.github}`, `LinkedIn: ${site.linkedin}`, `Email: ${site.email}`];
  return [`Command not found: ${raw.trim()}.`, 'Type "help" to see available commands.'];
}

export default function DeveloperTerminal() {
  const [entries, setEntries] = useState<Entry[]>([
    { command: 'welcome', lines: ['Interactive portfolio terminal initialized.', 'Type "help" to explore verified portfolio information.'] },
  ]);
  const [value, setValue] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestions = useMemo(() => ['help', 'about', 'skills', 'projects', 'education', 'contact', 'clear'], []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = value.trim();
    if (!command) return;
    if (command.toLowerCase() === 'clear') {
      setEntries([]);
      setValue('');
      return;
    }
    setEntries((current) => [...current, { command, lines: runCommand(command) }]);
    setValue('');
  }

  return (
    <section className="section container terminal-section" aria-labelledby="terminal-title">
      <div className="terminal-intro">
        <span className="eyebrow"><i /> INTERACTIVE DEVELOPER CONSOLE</span>
        <h2 id="terminal-title">A little terminal.<br /><span>A lot about my work.</span></h2>
        <p>Explore the portfolio using simple commands. Everything shown here comes from the current portfolio content.</p>
      </div>
      <div className="dev-terminal" onClick={() => inputRef.current?.focus()}>
        <div className="terminal-bar"><div className="terminal-dots" aria-hidden="true"><i /><i /><i /></div><span><TerminalIcon size={14} /> sohail@portfolio:~</span><span className="terminal-live">INTERACTIVE</span></div>
        <div className="terminal-output" aria-live="polite" aria-relevant="additions text">
          <AnimatePresence initial={false}>
            {entries.map((entry, index) => (
              <m.div className="terminal-entry" key={`${entry.command}-${index}`} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
                {entry.command !== 'welcome' && <p className="terminal-command"><span>sohail@portfolio:~$</span> {entry.command}</p>}
                {entry.lines.map((line, lineIndex) => <p className="terminal-line" key={`${line}-${lineIndex}`}>{line}</p>)}
              </m.div>
            ))}
          </AnimatePresence>
          <form className="terminal-input-row" onSubmit={submit}>
            <label htmlFor="terminal-command"><span>sohail@portfolio:~$</span><span className="sr-only">Enter a terminal command</span></label>
            <input ref={inputRef} id="terminal-command" value={value} onChange={(event) => setValue(event.target.value)} autoComplete="off" spellCheck={false} aria-describedby="terminal-hints" placeholder="type a command and press Enter" />
            <span className="terminal-cursor" aria-hidden="true" />
          </form>
        </div>
        <div className="terminal-hints" id="terminal-hints"><span>TRY</span>{suggestions.map((item) => <button type="button" key={item} onClick={() => { setValue(item); inputRef.current?.focus(); }}>{item}</button>)}</div>
      </div>
    </section>
  );
}
