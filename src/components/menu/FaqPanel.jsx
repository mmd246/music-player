import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "../../constants/faqItems";
import { PRESSABLE } from "../../helpers/touchStyles";

export function FaqPanel() {
  const [openIndex, setOpenIndex] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [isSent, setIsSent] = useState(false);

  function sendFeedback() {
    setFeedback("");
    setIsSent(true);
  }

  return (
    <div>
      <ul>
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <li key={item.question} className="border-b border-gray-100">
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-3 py-4 text-left text-lg font-medium"
              >
                <span>{item.question}</span>
                <ChevronDown
                  size={22}
                  className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
              {isOpen && <p className="pb-4 text-gray-600">{item.answer}</p>}
            </li>
          );
        })}
      </ul>

      <h3 className="mt-6 text-lg font-semibold">Send feedback</h3>
      <textarea
        value={feedback}
        onChange={(e) => {
          setFeedback(e.target.value);
          setIsSent(false);
        }}
        rows={4}
        placeholder="Tell us what you think"
        className="mt-2 w-full resize-none rounded-2xl bg-gray-100 p-4 outline-none transition-all duration-300 focus:bg-white focus:shadow-lg focus:ring-2 focus:ring-red-200"
      />
      <button
        onClick={sendFeedback}
        disabled={!feedback.trim()}
        className={`mt-3 rounded-full bg-red-500 px-6 py-3 font-medium text-white shadow-md disabled:opacity-40 ${PRESSABLE}`}
      >
        Send
      </button>
      {isSent && (
        <p className="mt-3 text-gray-500">
          Thanks! This demo doesn't send feedback anywhere yet.
        </p>
      )}
    </div>
  );
}
