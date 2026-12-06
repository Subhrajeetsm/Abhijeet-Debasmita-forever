import { useState } from "react";
import OpeningInvitation from "./components/OpeningInvitation";
import Home from "./sections/Home";
import BackToTop from "./components/BackToTop";

function App() {
  const [invitationOpened, setInvitationOpened] = useState(false);

  const handleOpenInvitation = () => {
    setInvitationOpened(true);
  };

  return (
    <>
      {!invitationOpened ? (
        <OpeningInvitation onOpen={handleOpenInvitation} />
      ) : (
        <>
          <Home />
          <BackToTop />
        </>
      )}
    </>
  );
}

export default App;