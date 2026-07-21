import { Card, Container } from "react-bootstrap";

import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

import "./App.css";

const firstName = "Jessi"; // Change this if needed

function App() {
  return (
    <div className="app-shell">
      <Container className="py-5 d-flex flex-column justify-content-center align-items-center">
        <Card className="shadow card" style={{ width: "22rem" }}>
          <Image />

          <Card.Body>
            <Name />

            <Price />

            <Description />
          </Card.Body>
        </Card>

        <div className="text-center mt-4">
          <h3>Hello, {firstName ? firstName : "there!"}</h3>

          {firstName && (
            <img
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43?w=300"
              alt="Profile"
              className="profile"
            />
          )}
        </div>
      </Container>
    </div>
  );
}

export default App;
