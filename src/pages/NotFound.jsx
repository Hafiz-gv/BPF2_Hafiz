export default function NotFound(){
  return (
    <div className="not-found-page">
      <div className="not-found-card">
        <h1 className="error-code">404</h1>
        <h2 className="error-title">Halaman Tidak Ditemukan</h2>
        <p className="error-msg">
          Maaf, halaman yang Anda cari mungkin sudah dihapus atau tidak tersedia saat ini.
        </p>
        <Link to="/" className="back-btn">
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}