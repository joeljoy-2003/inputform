
import React, { useState } from "react";
import "./App.css";

function App() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    event: "",
    location: "",
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, phone, event, location } = formData;

    if (!name || !email || !phone || !event || !location) {
      alert("Please fill all the fields!");
      return;
    }

    alert(`Event Registration Details:
Name: ${name}
Email: ${email}
Phone: ${phone}
Event: ${event}
Location: ${location}`);
  };

  const handleClear = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      event: "",
      location: "",
    });
  };


  return (
    <div className="form-container">
      <h2>College Event Registration Form</h2>
      <form onSubmit={handleSubmit}>
        {/* Full Name */}
        <div className="form-group">
          <label>Full Name</label>
          <input type="text" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleChange} />
        </div>

        {/* Email */}
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} />
        </div>

        {/* Phone */}
        <div className="form-group">
          <label>Phone Number</label>
          <input type="tel" name="phone" placeholder="Enter your phone number" value={formData.phone} onChange={handleChange} />
        </div>

        {/* Event Name */}
        <div className="form-group">
          <label>Event Name</label>
          <input type="text" name="event" placeholder="Enter event name" value={formData.event} onChange={handleChange} />
        </div>

        {/* location */}
        <div className="form-group">
          <label>Location</label>
          <input type="text" name="location" placeholder="Enter your location" value={formData.location} onChange={handleChange} />
        </div>

        {/* Buttons */}
        <div className="button-group">
          <button type="submit" className="btn-submit">
            Submit
          </button>
          <button type="button" className="btn-clear" onClick={handleClear}>
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}

export default App;
