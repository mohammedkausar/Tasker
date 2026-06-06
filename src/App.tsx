import "./App.css";
import ToastMessage from "./components/ToastMessage";

import TodoDisplay from "./components/TodoDisplay";
import { ToastProvider } from "./context/ToastContext";

function App() {
  return (
    <div className="flex justify-center items-center align-middle p-11">
      <ToastProvider>
        <TodoDisplay />
        <ToastMessage />
      </ToastProvider>
    </div>
  );
}

export default App;
