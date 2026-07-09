import { useState } from "react";
import api from "../api";

function LogInteraction() {

  const [doctor, setDoctor] = useState("");
  const [hospital, setHospital] = useState("");
  const [date, setDate] = useState("");
  const [product, setProduct] = useState("");
  const [discussion, setDiscussion] = useState("");

  const saveInteraction = async () => {

    try {

      await api.post("/save", {
        doctor,
        hospital,
        date,
        product,
        discussion,
      });

      alert("Interaction Saved Successfully");

      setDoctor("");
      setHospital("");
      setDate("");
      setProduct("");
      setDiscussion("");

    } catch (error) {

      console.log(error);
      alert("Unable to save");

    }

  };

  return (

    <div className="form">

      <h1>➕ Log Interaction</h1>

      <label>Doctor Name</label>

      <input
        type="text"
        value={doctor}
        onChange={(e) => setDoctor(e.target.value)}
      />

      <label>Hospital</label>

      <input
        type="text"
        value={hospital}
        onChange={(e) => setHospital(e.target.value)}
      />

      <label>Meeting Date</label>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <label>Product</label>

      <input
        type="text"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
      />

      <label>Discussion</label>

      <textarea
        rows="5"
        value={discussion}
        onChange={(e) => setDiscussion(e.target.value)}
      />

      <br />
      <br />

      <button className="saveBtn" onClick={saveInteraction}>
        Save Interaction
      </button>

    </div>

  );

}

export default LogInteraction;
