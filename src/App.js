import "./App.css";
import { Home } from "./Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Reels } from "./Reels/Reels";

import { Explore } from "./Explore";
import { Messages } from "./messages/messages";
import MailProvider from "./messages/messageMails/dataOfmessageMail";

function App() {
  return (
    <MailProvider>
      <div className="App bg-[#000000] text-white">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="Reels/*" element={<Reels />} />
            <Route path="Explore/*" element={<Explore />} />

            <Route path="Messages/*" element={<Messages />} />

            {/* <Route path="Profile/*" element={<Profile />} />
              <Route path="Profile/*" element={<Threads />} />
              <Route path="Profile/*" element={<More />} /> */}
          </Routes>
        </BrowserRouter>
      </div>
    </MailProvider>
  );
}

export default App;
