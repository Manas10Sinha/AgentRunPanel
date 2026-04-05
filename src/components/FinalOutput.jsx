function FinalOutput({ output }) {
  if (!output) return null;

  return (
    <div className="bg-green-100 border-2 border-green-400 p-6 rounded-xl shadow-lg">
      <h2 className="text-lg font-bold text-green-700 mb-2">✅ Final Result</h2>

      <p className="text-gray-800 leading-relaxed">{output}</p>
    </div>
  );
}

export default FinalOutput;
