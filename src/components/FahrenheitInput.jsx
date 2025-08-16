export default function FahrenheitInput({ fahrenheit, onTemperatureChange }) {
  return (
    <div className="mb-4">
      <label className="block font-semibold mb-1">Fahrenheit</label>
      <input
        value={fahrenheit}
        onChange={(e) => onTemperatureChange(e.target.value)}
        type="number"
        name="fahrenheit"
        id="fahrenheit"
        placeholder="32° F"
        className="border border-gray-300 rounded-md p-2 w-full"
      />
    </div>
  );
}
