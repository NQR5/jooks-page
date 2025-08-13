import { useState } from "react";
import './index.css';

function App() {
  const [data, setData] = useState('');

  const fetchdata = async () => {
    const req = await fetch("https://v2.jokeapi.dev/joke/Programming?type=twopart&safe-mode");
    const d = await req.json();
    setData(`${d.setup} — ${d.delivery}`);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-gray-700 via-gray-800 to-black flex justify-center items-center">
      <div className="bg-white shadow-2xl rounded-2xl p-6 w-[90%] max-w-md flex flex-col items-center text-center">
        
        {data ? (
          <h2 className="text-lg font-semibold text-gray-800">{data}</h2>
        ) : (
          <h2 className="text-gray-600 font-medium">
            Click the button to see a random jook😂
          </h2>
        )}

        <button
          className="mt-8 bg-yellow-600 hover:bg-yellow-700 transition-colors duration-200 text-white px-6 py-2 rounded-full shadow-lg"
          onClick={fetchdata}
        >
          Click Here
        </button>
      </div>
    </div>
  );
}

export default App;
