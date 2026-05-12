import { Link } from 'react-router';

export default function Header() {
  return (
    <header className="w-full px-2 mb-3 text-center border-b border-(--border) bg-(--accent-bg)">
      <Link to="/">
        <h1 className="my-4 font-[FinkHeavy] text-5xl tracking-[-1.68px]">NookPages</h1>
      </Link>
    </header>
  );
}
