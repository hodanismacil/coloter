import React, { useState } from 'react';

type Operation = '+' | '-' | '*' | '/' | null;

const App = () => {
  const [current, setCurrent] = useState<string>("0");
  const [previous, setPrevious] = useState<string>("");
  const [operation, setOperation] = useState<Operation>(null);

  const addNumber = (num: string) => {
    if (num === "." && current.includes(".")) return;
    
    if (current === "0" && num !== ".") {
      setCurrent(num);
    } else {
      setCurrent(current + num);
    }
  };

  const chooseOperation = (op: Operation) => {
    if (current === "") return;
    setOperation(op);
    setPrevious(current);
    setCurrent("0");
  };

  const calculate = () => {
    const prev = parseFloat(previous);
    const curr = parseFloat(current);
    if (isNaN(prev) || isNaN(curr)) return;

    let result: number;
    switch (operation) {
      case '+': result = prev + curr; break;
      case '-': result = prev - curr; break;
      case '*': result = prev * curr; break;
      case '/': 
        result = curr === 0 ? 0 : prev / curr; 
        break;
      default: return;
    }

    setCurrent(result.toString());
    setOperation(null);
    setPrevious("");
  };

  const clear = () => {
    setCurrent("0");
    setPrevious("");
    setOperation(null);
  };

  const deleteLast = () => {
    if (current.length === 1) {
      setCurrent("0");
    } else {
      setCurrent(current.slice(0, -1));
    }
  }; // Halkan ayaad qowska ka hilmaantay horay!

  return (
    <div className="flex flex-col items-center justify-center p-10 bg-gray-400 min-h-screen">
      <div className="bg-slate-800 p-6 rounded-2xl shadow-2xl w-72">
        
        {/* Screen-ka Calculator-ka */}
        <div className="bg-slate-900 p-4 rounded-none mb-4 text-right">
          <div className="text-gray-400 text-sm h-5">{previous} {operation}</div>
          <div className="text-white text-3xl font-mono truncate">{current}</div>
        </div>

        {/* Badannada (Buttons) */}
        <div className="grid grid-cols-4 gap-2">
          {['7','8','9','/','4','5','6','*','1','2','3','-','0','.','=','+'].map((char) => (
            <button
              key={char}
              onClick={() => {
                if (char === '=') calculate();
                else if (['+','-','*','/'].includes(char)) chooseOperation(char as Operation);
                else addNumber(char);
              }}
              className={`p-4 rounded-lg font-bold text-white transition-colors 
                ${char === '=' ? 'bg-orange-500 hover:bg-orange-600' : 'bg-slate-700 hover:bg-slate-600'}`}
            >
              {char}
            </button>
          ))}
          
          {/* Badanka DEL (Delete) */}
          <button 
            onClick={deleteLast}
            className="col-span-2 bg-yellow-600 hover:bg-yellow-700 text-white p-3 rounded-lg font-bold mt-2"
          >
            DEL
          </button>

          {/* Badanka AC (Clear) */}
          <button 
            onClick={clear}
            className="col-span-2 bg-red-500 hover:bg-red-600 text-white p-3 rounded-lg font-bold mt-2"
          >
            AC
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;