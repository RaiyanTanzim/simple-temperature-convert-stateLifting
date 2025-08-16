export default function CelciusInput({ celcius, onTemperatureChange }) {
  return (
    <div className="mb-4">
      <label className="block font-semibold mb-1">Celcius</label>
      <input
        value={celcius}
        onChange={(e) => onTemperatureChange(e.target.value)}
        type="number"
        name="celcius"
        id="celcius"
        placeholder="0° c"
        className="border border-gray-300 rounded-md p-2 w-full"
      />
    </div>
  );
}
