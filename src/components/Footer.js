import { Col, Container, Row } from "react-bootstrap";
import { MailchimpForm } from "./MailchimpForm";
import logo from "../assets/img/logo.svg";
import navIcon1 from "../assets/img/nav-icon1.svg";
import navIcon2 from "../assets/img/nav-icon2.svg";
import navIcon3 from "../assets/img/nav-icon3.svg";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-itenm-center">
          <MailchimpForm />
          <Col sm={6}>
            <img src={logo} alt="Logo"></img>
          </Col>
          <Col sm={6} className="text-center text-sm-end">
            <div className="social-icon">
              <a href="https://www.linkedin.com/in/lucas-valadares-3b89931b6/">
                <img src={navIcon1} />
              </a>
              <a href="https://www.facebook.com/lucas.valadares.92?locale=pt_BR">
                <img src={navIcon2} />
              </a>
              <a href="https://www.instagram.com/lucas.valadares.92/">
                <img src={navIcon3} />
              </a>
            </div>
            <p>CopyRight 2026. All Right Reserved</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};
