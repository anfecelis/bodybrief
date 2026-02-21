export default function Footer() {
  return (
    <footer className="hidden md:block border-t border-textSecondary/10 bg-surface py-6 px-4 md:px-8">
      <div className="text-sm text-textSecondary text-center">
        BodyBrief &copy; {new Date().getFullYear()} &mdash; Tu salud, un d&iacute;a a la vez
      </div>
    </footer>
  );
}
