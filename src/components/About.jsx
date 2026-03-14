export default function About() {
  return (
    <section id="about">

      <div className="container">

        <div className="row align-items-center g-4">

          <div className="col-lg-6">
            <img
              className="img-fluid rounded-4 shadow-sm"
              src="https://picsum.photos/800/500"
              alt="Coding desk"
            />
          </div>

          <div className="col-lg-6">

            <h2 className="accent-underline">About Me</h2>

            <p className="mt-3 text-secondary">
              I build elegant, accessible web apps with a focus on performance
              and great user experience. "EME!!"
            </p>

            <ul className="list-unstyled text-secondary">

              <li className="mb-2">
                <i className="bi bi-check-circle text-primary me-2"></i>
                2+ years building front-end apps
              </li>

              <li className="mb-2">
                <i className="bi bi-check-circle text-primary me-2"></i>
                Strong in React and Bootstrap
              </li>

              <li className="mb-2">
                <i className="bi bi-check-circle text-primary me-2"></i>
                Passionate about teamwork
              </li>

            </ul>

          </div>

        </div>

      </div>

    </section>
  )
}
