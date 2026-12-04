function Projects() {
  const projects = [
    {
      id: 1,
      nama: "Profil Mahasiswa",
      kategori: "React",
      deskripsi: "Aplikasi web sederhana",
    },
    {
      id: 2,
      nama: "Daftar Tugas",
      kategori: "JavaScript",
      deskripsi: "Aplikasi buat me-automatisasikan sistem sekolah",
    },
    {
      id: 3,
      nama: "Eksplorasi UI",
      kategori: "UI Design",
      deskripsi: "Latihan menyusun tampilan web",
    },
  ];

  return (
    <section className="card projects-card">
      <p className="eyebrow">Seh tak garap</p>
      <h2>Proyek</h2>
      <div className="project-list">
        {projects.map((project) => (
          <article className="project-item" key={project.id}>
            <div className="project-heading">
              <h3>{project.nama}</h3>
              <span className="project-category">{project.kategori}</span>
            </div>
            <p>{project.deskripsi}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
