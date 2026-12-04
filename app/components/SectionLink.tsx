import Link from 'next/link';

/* A body link out of a homepage section to its full page. The nav carries the
   same destinations, but Google weighs links in content, and these are what
   make each tab reachable in one click from the homepage body. */
export default function SectionLink({ href, label }: { href: string; label: string }) {
  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 32px 72px' }}>
      <Link
        href={href}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '12px',
          fontWeight: 600,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.55)',
          textDecoration: 'none',
          borderBottom: '1px solid rgba(255,255,255,0.18)',
          paddingBottom: '4px',
        }}
      >
        {label} <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
