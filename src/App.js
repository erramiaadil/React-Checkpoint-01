import "bootstrap/dist/css/bootstrap.min.css";
import { Button, Card, Container } from "react-bootstrap";

import Description from "./Description";
import Image from "./Image";
import Name from "./Name";
import Price from "./Price";

const firstName = "Adil";

function App() {
  return (
    <Container className="d-flex flex-column align-items-center py-5">
      <Card style={{ width: "22rem" }} className="shadow-lg border-0">
        <Card.Body className="text-center">
          <Image />

          <div className="mt-3">
            <Name />
            <Price />
            <Description />

            <Button variant="primary" className="mt-2">
              Add to Cart
            </Button>
          </div>
        </Card.Body>
      </Card>

      {/* Greeting */}
      <h3 className="mt-4">
        {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
      </h3>

      {/* Display image only if firstName exists */}
      {firstName && (
        <img
          src="https://i.pravatar.cc/150"
          alt="Profile"
          className="rounded-circle mt-3 shadow"
          width="100"
          height="100"
        />
      )}
    </Container>
  );
}

export default App;
