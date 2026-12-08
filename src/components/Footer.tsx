export function Footer() {
  return (
    <footer className="site-footer">
      <p>
        &copy; {new Date().getFullYear()} Axyl Carefoot-Schulz ·{' '}
        <a href="mailto:axylschulz0@gmail.com" className="hover:underline">
          axylschulz0@gmail.com
        </a>{' '}
        ·{' '}
        <a
          href="https://www.linkedin.com/in/axyl-carefoot-schulz-7b3024200/"
          target="_blank"
          rel="noreferrer"
          className="hover:underline"
        >
          LinkedIn
        </a>{' '}
        ·{' '}
        <a
          href="https://github.com/axyl-casc"
          target="_blank"
          rel="noreferrer"
          className="hover:underline"
        >
          GitHub
        </a>
      </p>
    </footer>
  );
}
