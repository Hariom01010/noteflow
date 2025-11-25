import { Link } from "react-router";
import "./App.css";
import { Button } from "./components/ui/button";

function App() {
  return (
    <>
      <div className="h-[50vh] flex flex-col items-center justify-center">
        <h1 className="font-bold text-7xl my-4">NoteFlow</h1>
        <p className=" text-xl mt-4 text-ring">
          Your private notes, locally stored.
        </p>
        <p className="text-xl my-1 text-ring">
          Write instantly. No signup. Everything stays on your device.
        </p>
        <Link to="notes"><Button className="mt-20 px-16 py-6 text-lg cursor-pointer">Start Noting</Button></Link>
      </div>
    </>
  );
}

export default App;
