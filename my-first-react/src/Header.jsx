function Header() {
  const nama = "Zain";
  const tagline = "Mahasiswa SI sek suka melakukan hal baru";

  return (
    <header className="hero-card">
      <div
        className="profile-photo"
        role="img"
        aria-label={`Placeholder foto ${nama}`}
      >
        {nama.charAt(0)}
      </div>
      <div>
        <p className="eyebrow">Hello, lurr</p>
        <h1>{nama}</h1>
        <p className="tagline">{tagline}</p>
      </div>
    </header>
  );
}

export default Header;
