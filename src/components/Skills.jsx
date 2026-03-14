export default function Skills() {
  return (
    <section id="skills" className="bg-light">

      <div className="container">

        <h2 className="text-center accent-underline">Skills</h2>

        <p className="text-center text-secondary mt-3 mb-5">
          A snapshot of my toolkit.
        </p>

        <div className="row g-4">

          <div className="col-md-6">

            <div className="mb-3">

              <div className="d-flex justify-content-between">
                <span className="fw-semibold">HTML & CSS</span>
                <span className="text-secondary">90%</span>
              </div>

              <div className="progress">
                <div className="progress-bar bg-primary" style={{width:"90%"}}></div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}
