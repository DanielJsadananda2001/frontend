import React from "react";
import JobOpportunities from "../components/JobOpportunities";
import ApplyPosition from "../components/ApplyPosition";

interface ButtonField {
  title: string;               // Button text
  legend?: string;             // Optional legend
  bgGradient: string;          // Background gradient
  topLeftRadius?: string;      // optional top-left radius
  bottomRightRadius?: string;  // optional bottom-right radius
}

interface CardField {
  title: string;
  content?: string;           // optional paragraph content
  bullets?: string[];         // optional bullet points
}

interface CarriersProps {
  buttons: ButtonField[];      
  cards?: CardField[];         
  bulletCards?: CardField[];   // 4 cards with bullet points
  marginTop?: string;           
}

const Carriers: React.FC<CarriersProps> = ({
  buttons,
  cards = [
    { title: "About Us", content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
    { title: "Job Description", content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  ],
  bulletCards = [
    {
      title: "Key Responsibility",
      bullets: [
        "Manage daily operations",
        "Coordinate with teams",
        "Ensure timely delivery",
      ],
    },
    {
      title: "Qualifications",
      bullets: [
        "Bachelor's degree in relevant field",
        "2+ years experience",
        "Strong communication skills",
      ],
    },
    {
      title: "Nice to Have",
      bullets: [
        "Knowledge of React and Node.js",
        "Experience with Agile methodologies",
        "Familiarity with cloud services",
      ],
    },
    {
      title: "Must Have",
      bullets: [
        "Proactive mindset",
        "Problem-solving skills",
        "Team collaboration",
      ],
    },
  ],
  marginTop = "75px",
}) => {
  const gradientStyle = "linear-gradient(90deg, #052187 0%, #00C8FF 100%)";

  return (
    <>
    <div className="w-full min-h-screen relative" style={{ marginTop }}>
      {/* First Section: Buttons */}
      <section className="py-10 px-4 bg-gray-50">
        <div className="flex flex-wrap gap-4 justify-start">
          {buttons.map((btn, idx) => {
            if (!btn.legend) {
              return (
                <button
                  key={idx}
                  className="flex-1 min-w-[200px]  px-2 py-4 rounded-md text-white font-semibold text-center mt-9"
                  style={{
                    background: btn.bgGradient,
                    borderTopLeftRadius: btn.topLeftRadius || "24px",
                    borderBottomRightRadius: btn.bottomRightRadius || "24px",
                  }}
                >
                  {btn.title}
                </button>
              );
            } else {
              return (
                <fieldset
                  key={idx}
                  className="flex-1 min-w-[200px] border-0 p-0 relative mt-9"
                >
                  <legend className="text-xs text-gray-700 bg-white px-2 py-1 rounded-md absolute -top-3 left-3">
                    {btn.legend}
                  </legend>
                  <button
                    className="w-full py-4 px-6 rounded-lg text-white font-semibold text-center"
                    style={{ background: btn.bgGradient }}
                  >
                    {btn.title}
                  </button>
                </fieldset>
              );
            }
          })}
        </div>
      </section>

      {/* Second Section: Paragraph Cards */}
      <section className="py-16 px-4 ">
        <div className="max-w-7xl  mx-auto flex flex-col md:flex-row gap-8">
          {cards.map((card, idx) => (
            <div key={idx} className="flex-1 bg-white rounded-lg shadow-md relative">
              <div className="h-[30px] w-full rounded-t" style={{ background: gradientStyle }} />
              <h3 className="text-xl font-semibold mt-4 relative text-center">
                {card.title}
                <span
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-[2px] rounded-full"
                  style={{ width: "50%", background: gradientStyle }}
                />
              </h3>
              {card.content && <p className="mt-6 text-gray-700 text-center">{card.content}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Third Section: Bullet Cards */}
      <section className="py-16 px-4 bg-gray-50">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
    {bulletCards.map((card, idx) => (
      <div key={idx} className="bg-white rounded-lg shadow-md relative p-6">
        {/* Top gradient line */}
        <div className="h-[30px] w-full rounded-t" style={{ background: gradientStyle }} />

        {/* Card title */}
        <h3 className="text-xl font-semibold mt-4 relative text-center">
          {card.title}
          <span
            className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-[2px] rounded-full"
            style={{ width: "50%", background: gradientStyle }}
          />
        </h3>

        {/* Bullet points with right arrow image */}
        {card.bullets && (
          <ul className="mt-6 text-gray-700">
            {card.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-2 mb-2">
                {/* Right arrow image */}
                <img src="/images/rightarrow.png" alt="arrow" className="w-4 h-4 mt-[2px] flex-shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    ))}
  </div>
</section>


    </div>

      <br/>
        <ApplyPosition/>
    <JobOpportunities/>
    </>
  );
};

export default Carriers;
