import React from 'react';
import './Contact.css';

const Contact = () => {

  const onSubmit = async (event) => {
    event.preventDefault();

    // Collect form data
    const formData = new FormData(event.target);
    formData.append("access_key", "959aacf0-f3da-4228-84bd-d3fc2f369fe9");

    // Convert to JSON
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      // Send to Web3Forms API
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      });

      const res = await response.json();

      if (res.success) {
        alert("✅ Message sent successfully!");
        event.target.reset(); // Clear form after success
      } else {
        alert("❌ Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("⚠️ Network error. Please try again later.");
    }
  };

  return (
    <div id='contact' className='contact'>
      <div className='contact-title'>
        <h1>Get in touch</h1>
      </div>

      <div className='contact-section'>
        {/* Left Side */}
        <div className='contact-left'>
          <h2>Let's talk</h2>
          <p>
            If you'd like to discuss a project, collaboration, or just want to say hello,
            feel free to reach out!
          </p>

          <h3>Profiles</h3>
          <div className='contact-details'>
            <a href="mailto:soundariyapvs@gmail.com" target="_blank" rel="noopener noreferrer" className='contact-detail'>
              <i className="devicon-google-plain colored"></i>
            </a>

            <a href="https://github.com/soundariyapvs/" target="_blank" rel="noopener noreferrer" className='contact-detail'>
              <i className="devicon-github-original colored"></i>
            </a>

            <a href="https://www.linkedin.com/in/soundariya-v-17a7b8298/" target="_blank" rel="noopener noreferrer" className='contact-detail'>
              <i className="devicon-linkedin-plain colored"></i>
            </a>

            <a href="https://leetcode.com/u/soundariya2004/" target="_blank" rel="noopener noreferrer" className='contact-detail'>
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png"
                alt="LeetCode"
                className="leetcode-icon"
              />
            </a>
          </div>
        </div>

        {/* Right Side */}
        <div className='contact-right'>
          <form className='contact-form' onSubmit={onSubmit}>
            <label htmlFor="name">Your Name</label>
            <input type="text" id="name" placeholder='Your Name' name='name' required />

            <label htmlFor="email">Your Email</label>
            <input type="email" id="email" placeholder='Your Email' name='email' required />

            <label htmlFor="message">Message</label>
            <textarea id="message" rows="6" placeholder='Your Message' name='message' required></textarea>

            <button type='submit' className='contact-button'>Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;




