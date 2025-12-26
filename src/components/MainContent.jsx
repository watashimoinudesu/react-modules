import Button from "./common/Button";

export function MainContent() {
  return (
    <main>
      <div className="company-detail-left">
        <h1>Welcome to XYZ Corp</h1>
        <p>Your Trusted Partner in Excellence</p>
        <img src="https://placehold.co/300x300" alt="Company" />
      </div>

      <div className="company-detail-right">
        <h2>About Our Company</h2>
        <p>
          Welcome to XYZ Corp, where excellence meets innovation. We are a
          passionate team dedicated to providing high-quality solutions for the
          technology industry.
        </p>
        <p>
          Our mission is to empower businesses through cutting-edge technology.
          We believe in integrity, collaboration, and innovation.
        </p>
        <p>
          Our team of experts is ready to collaborate with you to tackle your
          most complex challenges and drive your success.
        </p>

        <Button buttonText="Learn More" buttonStyle="learn-button" />
      </div>
    </main>
  );
}
