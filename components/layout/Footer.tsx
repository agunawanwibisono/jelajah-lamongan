export function Footer() {
  return (
    <footer className="mt-24 border-t border-subtle bg-surface pb-24 pt-10 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-secondary md:flex-row">
          <p>© {new Date().getFullYear()} Jelajah Lamongan — Website edukasi interaktif.</p>
          <p>Dibuat untuk pelajar & masyarakat umum. Konten sebagian masih menunggu verifikasi.</p>
        </div>
      </div>
    </footer>
  );
}
