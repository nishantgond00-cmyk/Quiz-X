
import React from 'react';
import { Subject, Question } from './types';

export const SUBJECT_CONFIGS = [
  { id: Subject.GK, icon: '🌍', color: 'bg-zinc-900', description: 'General Knowledge & Current Affairs' },
  { id: Subject.GS, icon: '📜', color: 'bg-zinc-800', description: 'History, Polity, and Geography' },
  { id: Subject.Physics, icon: '⚛️', color: 'bg-zinc-700', description: 'Scientific Concepts & Physics' },
  { id: Subject.Math, icon: '📐', color: 'bg-zinc-600', description: 'Quantitative Aptitude & Logic' },
  { id: Subject.SSC, icon: '🏆', color: 'bg-zinc-500', description: 'SSC & One Day Exam Prep' }
];

const QUESTION_BANK: Record<string, Omit<Question, 'id'>[]> = {
  [Subject.GK]: [
    { text: "Who was the first woman PM of India?", options: ["Indira Gandhi", "Sarojini Naidu", "Sushma Swaraj", "Pratibha Patil"], correctAnswerIndex: 0, explanation: "Indira Gandhi served as the PM from 1966-77 and 1980-84." },
    { text: "Which is the largest fresh water lake in India?", options: ["Wular Lake", "Chilika Lake", "Dal Lake", "Vembanad Lake"], correctAnswerIndex: 0, explanation: "Wular Lake in Jammu & Kashmir is one of the largest fresh water lakes in Asia." },
    { text: "The currency of Japan is?", options: ["Yuan", "Won", "Yen", "Dollar"], correctAnswerIndex: 2, explanation: "The Japanese Yen is the official currency." },
    { text: "World Health Day is celebrated on?", options: ["April 7", "June 5", "May 1", "Dec 1"], correctAnswerIndex: 0, explanation: "It commemorates the founding of the WHO in 1948." },
    { text: "Who is the author of 'Wings of Fire'?", options: ["A.P.J. Abdul Kalam", "R.K. Narayan", "Vikram Seth", "Arundhati Roy"], correctAnswerIndex: 0, explanation: "Dr. Kalam wrote this autobiography with Arun Tiwari." },
    { text: "Which planet is known as the Morning Star?", options: ["Mars", "Venus", "Mercury", "Jupiter"], correctAnswerIndex: 1, explanation: "Venus is called the morning star when visible in the east before sunrise." },
    { text: "The headquarters of UNESCO is in?", options: ["Paris", "Geneva", "New York", "London"], correctAnswerIndex: 0, explanation: "UNESCO is headquartered in Paris, France." },
    { text: "Who discovered Penicillin?", options: ["Alexander Fleming", "Louis Pasteur", "Isaac Newton", "Madam Curie"], correctAnswerIndex: 0, explanation: "Discovered in 1928, it revolutionized medicine." },
    { text: "Largest desert in the world?", options: ["Sahara", "Gobi", "Thar", "Antarctica"], correctAnswerIndex: 3, explanation: "Antarctica is the largest cold desert in the world." },
    { text: "Ramsar Convention is related to?", options: ["Wetlands", "Wildlife", "Ozone Layer", "Forests"], correctAnswerIndex: 0, explanation: "Signed in 1971 for the conservation of wetlands." }
  ],
  [Subject.GS]: [
    { text: "The Battle of Plassey was fought in?", options: ["1757", "1764", "1857", "1748"], correctAnswerIndex: 0, explanation: "Fought between East India Company and Nawab of Bengal." },
    { text: "Fundamental Duties were added by which amendment?", options: ["42nd", "44th", "52nd", "73rd"], correctAnswerIndex: 0, explanation: "Added in 1976 during the Emergency." },
    { text: "Who was the first Governor-General of Bengal?", options: ["Warren Hastings", "Robert Clive", "Lord William Bentinck", "Lord Cornwallis"], correctAnswerIndex: 0, explanation: "Warren Hastings became the first GG in 1773." },
    { text: "Highest peak of Peninsular India?", options: ["Anamudi", "Doddabetta", "Mahendragiri", "Kalsubai"], correctAnswerIndex: 0, explanation: "Anamudi (2695m) is in Kerala." },
    { text: "Which article deals with Untouchability?", options: ["Article 14", "Article 15", "Article 17", "Article 18"], correctAnswerIndex: 2, explanation: "Article 17 abolishes untouchability in any form." },
    { text: "Swaraj is my birthright and I shall have it, who said this?", options: ["Bal Gangadhar Tilak", "Lala Lajpat Rai", "Subhash Bose", "Bipin Chandra Pal"], correctAnswerIndex: 0, explanation: "Tilak was a prominent leader of the extremist phase." },
    { text: "The Rowlatt Act was passed in?", options: ["1919", "1920", "1917", "1921"], correctAnswerIndex: 0, explanation: "It authorized the government to imprison people without trial." },
    { text: "The capital of Vijayanagar Empire was?", options: ["Hampi", "Mysore", "Kanchi", "Belur"], correctAnswerIndex: 0, explanation: "Hampi is located on the banks of Tungabhadra." },
    { text: "National Song 'Vande Mataram' is from?", options: ["Anandamath", "Gitanjali", "Godan", "Discovery of India"], correctAnswerIndex: 0, explanation: "Written by Bankim Chandra Chattopadhyay." },
    { text: "The deepest point on Earth is?", options: ["Mariana Trench", "Java Trench", "Puerto Rico", "Sunda"], correctAnswerIndex: 0, explanation: "Located in the Pacific Ocean." }
  ],
  [Subject.Physics]: [
    { text: "Unit of luminous intensity is?", options: ["Candela", "Mole", "Ampere", "Kelvin"], correctAnswerIndex: 0, explanation: "Candela (cd) is one of the 7 SI base units." },
    { text: "Working of Washing Machine is based on?", options: ["Centrifugation", "Dialysis", "Reverse Osmosis", "Diffusion"], correctAnswerIndex: 0, explanation: "It uses centrifugal force to separate water from clothes." },
    { text: "Who defined the Law of Inertia first?", options: ["Galileo", "Newton", "Aristotle", "Kepler"], correctAnswerIndex: 0, explanation: "Galileo first conceived it; Newton later formalized it." },
    { text: "Optical Fiber works on the principle of?", options: ["Total Internal Reflection", "Refraction", "Interference", "Scattering"], correctAnswerIndex: 0, explanation: "TIR allows light to travel long distances with minimal loss." },
    { text: "Primary colors in light are?", options: ["Red, Blue, Green", "Red, Yellow, Blue", "Red, White, Black", "Yellow, Cyan, Magenta"], correctAnswerIndex: 0, explanation: "RGB are the additive primary colors." },
    { text: "Escape velocity from Earth is?", options: ["11.2 km/s", "9.8 km/s", "7.9 km/s", "15 km/s"], correctAnswerIndex: 0, explanation: "Speed needed to break free from gravitational pull." },
    { text: "Device used to convert AC to DC?", options: ["Rectifier", "Inverter", "Transformer", "Generator"], correctAnswerIndex: 0, explanation: "Rectifiers allow current in only one direction." },
    { text: "Sound travels fastest in?", options: ["Steel", "Water", "Air", "Vacuum"], correctAnswerIndex: 0, explanation: "Sound needs a medium and travels fastest in solids." },
    { text: "Unit of Power is?", options: ["Watt", "Joule", "Newton", "Pascal"], correctAnswerIndex: 0, explanation: "Watt = Joule per second." },
    { text: "Theory of Relativity was given by?", options: ["Albert Einstein", "Stephen Hawking", "Niels Bohr", "Max Planck"], correctAnswerIndex: 0, explanation: "E=mc² is the most famous part of this theory." }
  ],
  [Subject.Math]: [
    { text: "Smallest 3-digit prime number?", options: ["101", "103", "107", "109"], correctAnswerIndex: 0, explanation: "101 is the first prime number after 100." },
    { text: "Sum of first 100 natural numbers?", options: ["5050", "5000", "5100", "4950"], correctAnswerIndex: 0, explanation: "Formula: n(n+1)/2 = 100*101/2 = 5050." },
    { text: "Ratio of area of circle to square with same perimeter?", options: ["14:11", "11:14", "1:1", "4:π"], correctAnswerIndex: 0, explanation: "Circle has more area than square for same perimeter." },
    { text: "What is 25% of 10% of 400?", options: ["10", "20", "5", "1"], correctAnswerIndex: 0, explanation: "10% of 400 = 40. 25% of 40 = 10." },
    { text: "Value of sin 90°?", options: ["1", "0", "1/2", "Undefined"], correctAnswerIndex: 0, explanation: "Sin starts at 0 and reaches 1 at 90 degrees." },
    { text: "Two numbers are 3:4. Their HCF is 4. Find LCM?", options: ["48", "36", "24", "12"], correctAnswerIndex: 0, explanation: "Numbers are 12 and 16. LCM(12, 16) = 48." },
    { text: "Angle sum of a Pentagon is?", options: ["540°", "360°", "720°", "180°"], correctAnswerIndex: 0, explanation: "Formula: (n-2)*180 = (5-2)*180 = 540." },
    { text: "Smallest composite number?", options: ["4", "2", "1", "6"], correctAnswerIndex: 0, explanation: "1 is neither prime nor composite. 2 and 3 are prime. 4 is composite." },
    { text: "Probability of sure event is?", options: ["1", "0", "0.5", "Infinite"], correctAnswerIndex: 0, explanation: "A sure event always happens, so its probability is 1." },
    { text: "The value of 0! is?", options: ["1", "0", "Infinite", "-1"], correctAnswerIndex: 0, explanation: "By definition, zero factorial is 1." }
  ],
  [Subject.SSC]: [
    { text: "Find correctly spelt word:", options: ["Entrepreneur", "Enterpreneur", "Entreprenure", "Entrepreneure"], correctAnswerIndex: 0, explanation: "Entrepreneur is the correct spelling." },
    { text: "Antonym of 'Eloquent'?", options: ["Inarticulate", "Fluent", "Vivid", "Expressive"], correctAnswerIndex: 0, explanation: "Eloquent means speaking clearly; inarticulate means the opposite." },
    { text: "Which river is called the 'Sorrow of Bihar'?", options: ["Kosi", "Ganga", "Damodar", "Yamuna"], correctAnswerIndex: 0, explanation: "Kosi frequently causes floods in Bihar." },
    { text: "First Battle of Panipat was fought in?", options: ["1526", "1556", "1761", "1527"], correctAnswerIndex: 0, explanation: "Babur defeated Ibrahim Lodi in 1526." },
    { text: "Who is the Father of Indian Renaissance?", options: ["Raja Ram Mohan Roy", "Swami Vivekananda", "Ishwar Chandra Vidyasagar", "Dayanand Saraswati"], correctAnswerIndex: 0, explanation: "He fought for social reforms like Sati abolition." }
  ]
};

export const generateQuestions = (subject: Subject, level: number): Question[] => {
  const basePool = QUESTION_BANK[subject] || QUESTION_BANK[Subject.GK];
  
  // We simulate more levels by cycling and shuffling
  return Array.from({ length: 10 }).map((_, i) => {
    const poolIndex = (i + (level * 3)) % basePool.length;
    const template = basePool[poolIndex];
    
    return {
      id: `${subject}-${level}-${i}`,
      ...template,
      text: level > 1 ? `[Level ${level}] ${template.text}` : template.text
    };
  });
};

export const LOGO_SVG = (
  <svg viewBox="0 0 100 100" className="w-12 h-12 md:w-16 md:h-16">
    <rect width="100" height="100" rx="24" fill="black" />
    <path d="M30 30 L70 70 M70 30 L30 70" stroke="white" strokeWidth="12" strokeLinecap="round" />
    <text x="50" y="88" fontSize="16" fontWeight="900" fill="white" textAnchor="middle" style={{ fontFamily: 'Inter', letterSpacing: '1px' }}>
      QUIZ X
    </text>
  </svg>
);
