import React, { useState } from "react";
import CelciusInput from "./CelciusInput";
import FahrenheitInput from "./FahrenheitInput";

export default function TemperatureConverter() {
  const [temperature, setTemperature] = useState({
    celcius: "",
    fahrenheit: "",
  });
  // handle celcius change
  function handleCelciusChange(value) {
    const celcius = parseFloat(value);
    const fahrenheit = (9 / 5) * celcius + 32;
    setTemperature({
      celcius: value,
      fahrenheit: fahrenheit.toFixed(2),
    });
  }

  // handle fahrenheit change
  function handlefahrenheitChange(value) {
    const fahrenheit = parseFloat(value);
    const celcius = ((fahrenheit - 32) * 5) / 9;
    setTemperature({
      fahrenheit: value,
      celcius: celcius.toFixed(2),
    });
  }
  return (
    <div className="max-w-sm mx-auto mt-10 p-4 border border-white rounded shadow-lg bg-yellow-50">
      <h1 className="text-2xl font-semibold text-center mb-6">
        Temperature Converter App
      </h1>
      <CelciusInput
        celcius={temperature.celcius}
        onTemperatureChange={handleCelciusChange}
      />
      <FahrenheitInput
        fahrenheit={temperature.fahrenheit}
        onTemperatureChange={handlefahrenheitChange}
      />
    </div>
  );
}
