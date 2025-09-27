'use client'
import { Collapse } from "antd";
const { Panel } = Collapse;
import './faq.css';
import { IoMdAdd } from "react-icons/io";

// FAQ content object for easy management
const faqContent = [
  {
    key: "1",
    question: "How do I create an account?",
    answer: (
      <p className="paragraph">
        Click on the "Sign Up" button at the top right corner, fill in your details, and verify your email address to start using our services.
      </p>
    ),
  },
  {
    key: "2",
    question: "How can I contact customer support?",
    answer: (
      <p className="paragraph">
        Contact customer support through email, phone, or live chat.
      </p>
    ),
  },
  {
    key: "3",
    question: "How do I rent a car or bike from your platform?",
    answer: (
      <p className="paragraph">
        Simply browse available rentals, select your preferred vehicle, choose the rental duration, and complete the booking online.
      </p>
    ),
  },
  {
    key: "4",
    question: "What should I do if I face any issues with a transaction?",
    answer: (
      <p className="paragraph">
        If you face any issues, please contact our support team immediately for assistance.
      </p>
    ),
  },
  {
    key: "5",
    question: "Can I rent a vehicle for long-term use?",
    answer: (
      <p className="paragraph">
        Yes, we offer daily, weekly, and monthly rental plans based on your needs.
      </p>
    ),
  },
];

// Custom expand icon function
const customExpandIcon = ({ isActive }) => (
  <IoMdAdd
    style={{
      transform: isActive ? 'rotate(90deg)' : 'rotate(0deg)',
      transition: 'transform 0.3s ease',
      width: '23px',
      height: '23px',
    }}
  />
);

function FAQ() {
  return (
    <main className="faqMain">
      <div className="block faqPage">
        <div className="container">
          <h2 className="faq-title">Frequently Asked Questions</h2>
          <Collapse
            className="collapsebg my-5"
            accordion
            defaultActiveKey={["0"]}
            expandIcon={customExpandIcon}
          >
            {faqContent.map(({ key, question, answer }) => (
              <Panel className="panel" header={question} key={key}>
                {answer}
              </Panel>
            ))}
          </Collapse>
        </div>
      </div>
    </main>
  );
}

export default FAQ;