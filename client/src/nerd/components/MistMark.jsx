// The stepped diamonds echo the studio's woven Mist pattern.
export default function MistMark({Icon, className = ''}) {
  return <svg viewBox="0 0 64 56" className={'mist-mark '+className} width="1em" height="1em" fill="none" aria-hidden="true">
    <path d="M7 29 28 8l21 21-21 21Z" fill="var(--studio-em)" opacity=".11"/>
    <path d="m51 3 3 5h4v4l5 3-5 3v4h-4l-3 5-3-5h-4v-4l-5-3 5-3V8h4Z" fill="var(--ndx-accent)"/>
    <path d="m51 10 5 5-5 5-5-5Z" fill="var(--ndx-bg)"/>
    <path d="m4 41 5 5-5 5-4-5Zm49-6 3 3-3 3-3-3Z" fill="var(--studio-em)"/>
    <g transform="translate(7 10)" color="var(--ndx-text)">
      <Icon size={40} strokeWidth={1.65} style={{color:'var(--ndx-text)'}}/>
    </g>
  </svg>;
}
