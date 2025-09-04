'use client'
import { Collapse } from "antd";
const { Panel } = Collapse;
import './faq.css';
import plus from './assets/image 177.png';
import { IoMdAdd } from "react-icons/io";

function FAQ() {
  // Custom expand icon function
  const customExpandIcon = ({ isActive }) => (
    <IoMdAdd
      src={plus}
      alt="expand icon"
      style={{
        transform: isActive ? 'rotate(90deg)' : 'rotate(0deg)',
        transition: 'transform 0.3s ease',
        width: '23px', // Adjust size as needed
        height: '23px', // Adjust size as needed
      }}
    />
  );

  return (
    <main className="faqMain">

      <div className="block faqPage">
        <div className="container">
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <Collapse
            className="collapsebg my-5"
            accordion
            defaultActiveKey={["0"]}
            expandIcon={customExpandIcon} // Use the custom expand icon
          >
            <Panel className="panel" header="How do I create an account?" key="1">
              <p className="paragraph">
                Click on the "Sign Up" button at the top right corner, fill in
                your details, and verify your email address to start using our
                services
              </p>
            </Panel>
            <Panel className="panel" header="How can I contact customer support?" key="2">
              <p className="paragraph">
                Contact customer support through email, phone, or live chat.
              </p>
            </Panel>
            <Panel className="panel" header="How do I rent a car or bike from your platform?" key="3">
              <p className="paragraph">
                Simply browse available rentals, select your preferred vehicle, choose the rental duration, and complete the booking online.
              </p>
            </Panel>
            <Panel className="panel" header="What should I do if I face any issues with a transaction?" key="4">
              <p className="paragraph">
                Simply browse available rentals, select your preferred vehicle, choose the rental duration, and complete the booking online.
              </p>
            </Panel>
            <Panel className="panel" header="Can I rent a vehicle for long-term use?" key="5">
              <p className="paragraph">
                Yes, we offer daily, weekly, and monthly rental plans based on your needs.
              </p>
            </Panel>
          </Collapse>
        </div>
      </div>
    </main>

  );
}

export default FAQ;