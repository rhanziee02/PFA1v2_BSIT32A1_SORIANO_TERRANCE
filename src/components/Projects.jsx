export default function Projects() {
  return (
    <section id="projects" className="py-5">
      <div className="container">

        <h2 className="text-center mb-4">Projects</h2>

        <div className="row">

          <div className="col-md-4">
            <div className="card">
              <img src="https://picsum.photos/300" className="card-img-top"/>
              <div className="card-body">
                <h5 className="card-title">Clinic System</h5>
                <p>Distributed clinic management system project.</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card">
              <img src="https://picsum.photos/301" className="card-img-top"/>
              <div className="card-body">
                <h5 className="card-title">React Portfolio</h5>
                <p>Personal portfolio website using React.</p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card">
              <img src="https://picsum.photos/302" className="card-img-top"/>
              <div className="card-body">
                <h5 className="card-title">Bowling Scoring App</h5>
                <p>JavaScript bowling scoring system.</p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
