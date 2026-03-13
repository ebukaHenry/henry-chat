import { useState } from "react";

export default function Chatbot() {
    const [step, setStep] = useState("welcome");
    const [userData, setUserData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
    });
    const [messages, setMessages] = useState([
        { text: "Hello! I'm your chatbot.\nWelcome to Henry-Success Tech.\n How can I assist you?", from: "bot" }
    ]);
    const addBotMessage = (text) => {
        setMessages((prev) => [...prev, { text, from: "bot" }]);
    };
    const handleServiceChoice = (service) => {
        setUserData((prev) => ({...prev, service}));
        addBotMessage(`You selected: ${service}. Can you provide your data below?`);
        setStep("details");
    }
    const handleDirectContact = () => {
        addBotMessage("Sure! Please provide your contact details below and we will reachout quickly.");
        setStep("details");
    }
    const handleInfo = () => {
        addBotMessage(
            "We are a tech company that provides various services to help businesses succeed. We offer:\n- web development\n- mobile app development\n- digital marketing\n and more. How can we assist you today?"

        );
    }
    const cancel = () => {
                setStep("welcome");
                setUserData({
                    name: "",
                    email: "",
                    phone: "",
                    service: "",
                });
    }
    const handleSubmitDetails = () => {
        if (!userData.name || !userData.email || !userData.phone) {
            addBotMessage("Please fill all the required fields.");
            return;
        }
        const message = userData.services 
        ? `Hi, I'm interested in: ${userData.services}.\n\n Name: ${userData.name},\n Email: ${userData.email},\n Phone: ${userData.phone}.` 
        : `I request direct contact.\n\n Name: ${userData.name},\n Email: ${userData.email},\n Phone: ${userData.phone}.`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappLink = `https://wa.me/2349039116706?text=${encodedMessage}`;
        window.open(whatsappLink, "_blank");
        addBotMessage('Thank you for your interest! We will contact you shortly.');
        setTimeout(() => {
            window.open(whatsappLink, "_blank");
            setStep("done");
            addBotMessage("We have sent your details to our team. They will reach out to you soon.");
            setStep("welcome");
        }, 1500);
    }

    return (
        <div className="flex flex-col h-screen w-full max-w-md mx-auto border border-gray-300 rounded-2xl overflow-hidden bg-gray-50 shadow-xl">
      <div className="bg-blue-600 text-white p-4 text-center font-semibold shadow-md">
        Henry Tech Chat
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-100 border-t-sm">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.from === 'bot' ? 'justify-start' : 'justify-end'
            }`}
          >
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl shadow-sm ${
                msg.from === 'bot'
                  ? 'bg-white text-gray-800 rounded-tl-none'
                  : 'bg-blue-600 text-white rounded-tr-none'
              }`}
            >
              <div dangerouslySetInnerHTML={{ __html: msg.text }} />
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-white border-t">
        {step === 'welcome' && (
          <div className="grid grid-cols-1 gap-3">
            <button
              onClick={() => {
                addBotMessage("Awesome! Choose a service below:");
                setStep('services');
              }}
              className="btn-primary"
              >
              View Services
            </button>
            <button onClick={handleInfo} className="btn-secondary">
              More Info
            </button>
            <button onClick={handleDirectContact} className="btn-accent">
              Speak with Representative (WhatsApp)
            </button>
          </div>
        )}

        {step === 'services' && (
          <div className="grid grid-cols-1 gap-3 rounded-t-sm">
            {[
              'Website Development',
              'Mobile App Development',
              'UI/UX Design',
              'Digital Marketing',
              'Google SEO',
              'Tech Consultancy',
            ].map((service) => (
              <button
                key={service}
                onClick={() => handleServiceChoice(service)}
                className="btn-primary py-2 hover:bg-blue-500 hover:rounded-sm hover:text-white"
              >
                {service}
              </button>
            ))}
          </div>
        )}
        {step === 'details' && (
          <div className="flex flex-col space-y-3">
            <input
              type="text"
              placeholder="Your full name"
              value={userData.name}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, name: e.target.value }))
              }
              className="input placeholder:text-gray-500 placeholder:italic bg-gray-100 py-3 px-2 focus:border-blue-500 focus:outline-hidden"
            />
            <input
              type="email"
              placeholder="Email address"
              value={userData.email}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, email: e.target.value }))
              }
              className="input placeholder:text-gray-500 placeholder:italic bg-gray-100 py-3 px-2 focus:border-blue-500 focus:outline-hidden"
            />
            <input
              type="tel"
              placeholder="Phone number (e.g. 08012345678)"
              value={userData.phone}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, phone: e.target.value }))
              }
              className="input placeholder:text-gray-500 placeholder:italic bg-gray-100 py-3 px-2 focus:border-blue-500 focus:outline-hidden"
            />
            <button onClick={handleSubmitDetails} className="btn-accent w-full border-0 rounded-sm py-4 text-white bg-blue-600 hover:bg-blue-500">
              Send & Open WhatsApp
            </button>
          </div>
        )}
        {step === 'done' && (
          <p className="text-center text-gray-600 text-sm">
            Thank you! Redirect should have opened WhatsApp.
          </p>
        )}
      </div>
      {step === 'welcome' ? null : (
        <button onClick={cancel} className="btn-danger border-0 rounded-sm bg-red-600 hover:bg-red-500 hover:text-lg text-white py-2 mb-4 mx-4">
          Cancel
        </button>
      )}
    </div>
  );
}
    