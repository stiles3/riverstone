import { useState } from "react";
import Container from "../../components/Container";

const Faq = () => {
  const [activeItem, setActiveItem] = useState(0);
  const faqItems = [
    {
      id: 1,
      question: "How do I pay my HOA fees online?",
      answer:
        'To pay your HOA fees online, log in to your HOA platform account, navigate to the "Payments" section, and choose your preferred payment method.',
    },
    {
      id: 2,
      question:
        "Can I submit a request for a maintenance and work order issue through the platform?",
      answer:
        'Absolutely! You can easily submit work order requests by logging into your account and accessing the "Work Order Requests" section. Fill out the necessary details, and our team will address the issue promptly.',
    },
    {
      id: 3,
      question: "How do I update my contact information in the system?",
      answer:
        'To update your contact information, log in to your account, navigate to the "Profile" section, and make the necessary changes. Don\'t forget to save your updated information.',
    },
    {
      id: 4,
      question:
        "Is there a community calendar where I can find upcoming events?",
      answer:
        "Yes, there's a community calendar available on the platform. You can access it from the main dashboard to stay informed about upcoming events and activities.",
    },
    {
      id: 5,
      question:
        "What's the process for requesting permission to make exterior modifications to my property?",
      answer:
        "If you're planning modifications to your unit, you'll need to submit an Architectural Review Request through the platform. Navigate to the \"Architectural Requests (ACC Request)\" section, fill out the form, and our architectural committee will review your proposal.",
    },
    {
      id: 6,
      question: "How can I view the latest HOA meeting minutes?",
      answer:
        'You can access the latest HOA meeting minutes by logging in and going to the "Documents" section. Look for the "Meeting Minutes" folder to find the information you need.',
    },
    {
      id: 7,
      question: "How do I report a violation within the community?",
      answer:
        'To report a violation, visit the "Report Violation" section in your account. Provide details about the violation, and our enforcement team will address it accordingly.',
    },
    {
      id: 8,
      question: "Are there any upcoming community projects or improvements?",
      answer:
        'Yes, information about upcoming community projects and improvements can be found under the "Calendar" section of the platform.',
    },
    {
      id: 9,
      question: "How can I communicate with other homeowners in the community?",
      answer:
        "You can engage with other homeowners through the “Directories” section of the platform.",
    },
    {
      id: 10,
      question: "Can I set up automatic payments for my HOA fees?",
      answer:
        'Yes, you can set up automatic payments for your HOA fees by going to the "Payment Preferences" section. Choose your payment method and set a recurring schedule.',
    },
    {
      id: 11,
      question:
        "How can I find important community documents like CC&R and bylaws?",
      answer:
        'You can access essential community documents such as CC&Rs and bylaws in the "Documents" section of the platform. Look for the folder labeled "Governing Documents" for these documents.',
    },
  ];

  // Add more FAQ items as needed

  return (
    <div className="bg-[#ffffff] pt-[110px] pb-[80px] flex justify-center">
      <Container>
        <h4 className="font-Inter text-[40px] font-bold text-center text-[#2C404B]">
          Frequently Asked Questions
        </h4>
        <div className="text-[#2C404B] mt-[85px]  grid grid-cols-1 md:grid-cols-2 gap-5">
          {faqItems.map((item) => (
            <div key={item.id} className="border-b border-black pt-5 pb-8">
              {/* Render the question */}
              <button
                className="flex items-center justify-between w-full text-left focus:outline-none "
                onClick={() =>
                  setActiveItem(activeItem === item.id ? 0 : item.id)
                }
              >
                <span className="text-xl font-normal font-Inter">
                  {item.question}
                </span>
                <h4 className={`w-6 h-6 transition-transform`}>
                  {activeItem === item.id ? "-" : "+"}
                </h4>
              </button>
              {/* Render the answer */}
              {activeItem === item.id && (
                <div className="mt-2 text-[#686868] text-base font-Inter text-normal">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Faq;
