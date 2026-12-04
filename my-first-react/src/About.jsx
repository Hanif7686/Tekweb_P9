function About() {
  const bio =
    "Saya Zain, mahasiswa SI semester 3. Sek suka mempelajari hal-hal yang nyleneh";
  const skills = ["HTML & CSS", "JavaScript", "React", "UI dasar"];
  const sedangBelajar = true;

  return (
    <section className="card about-card">
      <p className="eyebrow">Salken Lur</p>
      <h2>Tentang Saya</h2>
      <p className="bio">{bio}</p>
      {sedangBelajar && (
        <p className="learning-note">Sekarang seh nyoba React.</p>
      )}
      <h3>Skills</h3>
      <ul className="skill-list">
        {skills.map((skill) => (
          <li className="skill-pill" key={skill}>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default About;
