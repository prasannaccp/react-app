"use client";

import { useState } from "react";
import { useQuotes } from "@/context/QuoteContext";

export default function CreateQuotePage() {
  const { addQuote } = useQuotes();
  const [premium, setPremium] = useState("")
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [vehicle, setVehicle] = useState("");

  

const handleSubmit = async () => {
    const ageNum = Number(age);

    const calculatedPremium  = ageNum < 25 ? 500 : 300;

    setPremium(calculatedPremium.toString());

    await addQuote({
        name,
        age: ageNum,
        vehicle,
        premium: calculatedPremium 
    });

    setName("");
    setAge("");
    setVehicle("");
};


  return (
    <>
    <div>
      <h1>Create Quote</h1>

      <input style={{marginRight:"20px"}}
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input style={{marginRight:"20px"}}
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <input style={{marginRight:"20px"}}
        placeholder="Vehicle"
        value={vehicle}
        onChange={(e) => setVehicle(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Submit Quote
      </button>
    </div>
    <div>
        <h3>Your premium would be : {premium}</h3>
    </div>
    </>
  );
}