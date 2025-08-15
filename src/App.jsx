import { useState, useCallback, useEffect } from 'react';
import './App.css';

function App() {
  const [len, setLen] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [lowercaseAllowed, setLowercaseAllowed] = useState(false);
  const [uppercaseAllowed, setUppercaseAllowed] = useState(false);
  const [symbolsAllowed, setSymbolsAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:',.<>?/";

    if (!numberAllowed) str = str.replace(/[0-9]/g, '');
    if (!lowercaseAllowed) str = str.replace(/[a-z]/g, '');
    if (!uppercaseAllowed) str = str.replace(/[A-Z]/g, '');
    if (!symbolsAllowed) str = str.replace(/[^0-9a-zA-Z]/g, '');

    if (str.length === 0) {
      setPassword("");
      return;
    }

    for (let i = 0; i < len; i++) {
      let charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }
    setPassword(pass);
    setCopied(false);
  }, [len, numberAllowed, lowercaseAllowed, uppercaseAllowed, symbolsAllowed]);

  useEffect(() => {
    passwordGenerator();
  }, [len, numberAllowed, lowercaseAllowed, uppercaseAllowed, symbolsAllowed, passwordGenerator]);

  const copyToClipboard = () => {
    if (!password) return; // prevent copying empty
    navigator.clipboard.writeText(password).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <>
      <h1 className="text-4xl text-center text-white">Password Generator</h1>

      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 text-white bg-gray-700 p-4">
        {/* Password display + buttons */}
        <div className="flex shadow rounded-lg overflow-hidden mb-4 bg-gray-800">
          <input
            type="text"
            value={password}
            readOnly
            placeholder="Your password will appear here"
            className="w-full p-2 text-black placeholder-gray-500"
          />
          <button
            onClick={passwordGenerator}
            className="bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
          >
            Generate
          </button>
          <button
            onClick={copyToClipboard}
            className={`px-4 py-2 ${copied ? 'bg-green-500' : 'bg-gray-500'} text-white hover:bg-green-600`}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        {/* Length Slider */}
        <div className="mb-4">
          <label className="block mb-1">Length: {len}</label>
          <input
            type="range"
            min="4"
            max="100"
            value={len}
            onChange={(e) => setLen(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* Options */}
        <div className="flex flex-col gap-2">
          <label>
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed(!numberAllowed)}
            /> Numbers
          </label>

          <label>
            <input
              type="checkbox"
              checked={lowercaseAllowed}
              onChange={() => setLowercaseAllowed(!lowercaseAllowed)}
            /> Lowercase
          </label>

          <label>
            <input
              type="checkbox"
              checked={uppercaseAllowed}
              onChange={() => setUppercaseAllowed(!uppercaseAllowed)}
            /> Uppercase
          </label>

          <label>
            <input
              type="checkbox"
              checked={symbolsAllowed}
              onChange={() => setSymbolsAllowed(!symbolsAllowed)}
            /> Symbols
          </label>
        </div>
      </div>
    </>
  );
}

export default App;
