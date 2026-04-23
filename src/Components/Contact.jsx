function Contact() {
  return (
    <div className="bg-light p-5 text-center">
      <h2>Contact Me</h2>

      <div className="container mt-3">
        <input className="form-control mb-2" placeholder="Your Name" />
        <input className="form-control mb-2" placeholder="Email" />
        <textarea className="form-control mb-2" placeholder="Message"></textarea>
        <button className="btn btn-dark">Send</button>
      </div>
    </div>
  );
}

export default Contact;