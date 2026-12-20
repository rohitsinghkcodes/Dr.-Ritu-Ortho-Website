"use client";

import { useRef, useState } from "react";
import { ArrowIcon, StarIcon } from "../../../components/ButtonIcons/ButtonIcons";

// Appointment request form. Not connected to a backend yet: sending shows a
// thank-you message and clears the form.
const AppointmentForm = () => {
  const nameRef = useRef(null);
  const [thanks, setThanks] = useState("");

  const onSubmit = (event) => {
    event.preventDefault();
    const name = nameRef.current.value.trim();
    setThanks(
      `Thanks, ${name || "friend"}! This form isn't connected yet. Once the clinic's phone or email is added, requests will go straight to Dr. Ritu.`
    );
    event.currentTarget.reset();
  };

  return (
    <form id="f" onSubmit={onSubmit}>
      <h3>Request an appointment</h3>
      <label>
        Your name
        <input ref={nameRef} id="nm" name="name" required autoComplete="name" />
      </label>
      <label>
        Phone number
        <input id="ph" name="phone" type="tel" required autoComplete="tel" />
      </label>
      <label>
        Who is it for?
        <select id="who" name="who">
          <option>My child</option>
          <option>A teenager</option>
          <option>Me (adult)</option>
          <option>A grandparent</option>
        </select>
      </label>
      <label>
        What's bothering you?
        <textarea id="msg" name="msg" placeholder="Crowded teeth, gaps, bite problems, aligner questions…" />
      </label>
      <button className="btn" type="submit">
        <StarIcon />
        <span>Send request</span>
        <ArrowIcon />
      </button>
      <div className="thanks" id="ty" role="status" style={thanks ? { display: "block" } : undefined}>
        {thanks}
      </div>
    </form>
  );
};

export default AppointmentForm;
