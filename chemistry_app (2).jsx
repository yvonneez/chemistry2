// package.json
{
  "name": "chemistry-app",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.39",
    "tailwindcss": "^3.4.13",
    "vite": "^5.4.0"
  }
}

// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});

// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};

// postcss.config.js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

// vercel.json
{
  "builds": [{ "src": "vite.config.js", "use": "@vercel/static-build" }],
  "routes": [{ "src": "/(.*)", "dest": "/index.html" }]
}

// index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Chemistry App</title>
  </head>
  <body class="bg-gray-50">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// src/index.css
@tailwind base;
@tailwind components;
@tailwind utilities;

// src/App.jsx
import React, { useState } from 'react';

const modules = {
  'State of Matter': {
    topics: {
      'Solids, Liquids and Gases': {
        summary:
          'Matter exists in three states: solid, liquid, and gas. Solids have definite shape and volume, liquids have definite volume but take the shape of their container, and gases have neither definite shape nor volume.',
        questions: [
          { q: 'Which state of matter has a definite shape?', options: ['Liquid', 'Solid', 'Gas'], answer: 'Solid' },
          { q: 'Which state of matter takes the shape of its container?', options: ['Solid', 'Gas', 'Liquid'], answer: 'Liquid' },
          { q: 'Which state of matter can be compressed easily?', options: ['Solid', 'Gas', 'Liquid'], answer: 'Gas' },
          { q: 'Which has particles packed closely together?', options: ['Gas', 'Solid', 'Liquid'], answer: 'Solid' },
        ],
      },
      'The Kinetic Particle Theory of Matter': {
        summary:
          'The kinetic particle theory explains the properties of matter by describing the movement and arrangement of particles. Particles in solids vibrate in fixed positions, while in liquids they move freely but remain close, and in gases they move rapidly in all directions.',
        questions: [
          { q: 'What do particles in solids do?', options: ['Move freely', 'Vibrate in place', 'Move randomly'], answer: 'Vibrate in place' },
          { q: 'Which state of matter has the fastest moving particles?', options: ['Solid', 'Liquid', 'Gas'], answer: 'Gas' },
          { q: 'Which theory explains particle behavior?', options: ['Relativity', 'Kinetic particle theory', 'Atomic theory'], answer: 'Kinetic particle theory' },
          { q: 'Which state of matter has particles arranged in a fixed pattern?', options: ['Gas', 'Liquid', 'Solid'], answer: 'Solid' },
        ],
      },
      'Changes of State': {
        summary:
          'Changes of state occur when matter transitions between solid, liquid, and gas forms. Melting, freezing, condensation, evaporation, and sublimation are examples of changes of state.',
        questions: [
          { q: 'What change occurs when a solid becomes a liquid?', options: ['Freezing', 'Melting', 'Condensation'], answer: 'Melting' },
          { q: 'What change occurs when a gas becomes a liquid?', options: ['Evaporation', 'Condensation', 'Sublimation'], answer: 'Condensation' },
          { q: 'What is it called when a solid changes directly to gas?', options: ['Freezing', 'Evaporation', 'Sublimation'], answer: 'Sublimation' },
          { q: 'What process turns liquid water into vapor?', options: ['Freezing', 'Evaporation', 'Melting'], answer: 'Evaporation' },
        ],
      },
      'Effects of Temperature or Pressure on Gas Volume': {
        summary:
          'Temperature and pressure affect gas volume. Increasing temperature increases volume, while increasing pressure decreases volume if the temperature remains constant.',
        questions: [
          { q: 'What happens to gas volume when temperature increases?', options: ['Increases', 'Decreases', 'Stays same'], answer: 'Increases' },
          { q: 'What happens to gas volume when pressure increases?', options: ['Increases', 'Decreases', 'Remains constant'], answer: 'Decreases' },
          { q: 'Which law relates pressure and volume?', options: ['Boyle’s Law', 'Ohm’s Law', 'Newton’s Law'], answer: 'Boyle’s Law' },
          { q: 'Which variable increases gas movement?', options: ['Pressure', 'Temperature', 'Density'], answer: 'Temperature' },
        ],
      },
      Diffusion: {
        summary:
          'Diffusion is the movement of particles from an area of higher concentration to an area of lower concentration. It occurs fastest in gases due to wider particle spacing.',
        questions: [
          { q: 'What is diffusion?', options: ['Mixing by stirring', 'Movement from high to low concentration', 'Evaporation'], answer: 'Movement from high to low concentration' },
          { q: 'In which state does diffusion happen fastest?', options: ['Solid', 'Liquid', 'Gas'], answer: 'Gas' },
          { q: 'What causes diffusion?', options: ['Particle movement', 'Temperature drop', 'Evaporation'], answer: 'Particle movement' },
          { q: 'Which factor increases diffusion rate?', options: ['Lower temperature', 'Higher temperature', 'Pressure'], answer: 'Higher temperature' },
        ],
      },
    },
  },
  'Atoms, Elements and Compounds': {
    topics: {
      Elements: {
        summary:
          'An element is a pure substance made up of only one type of atom. Each element is represented by a chemical symbol and listed on the periodic table.',
        questions: [
          { q: 'What is an element?', options: ['A compound', 'A mixture', 'A pure substance of one atom type'], answer: 'A pure substance of one atom type' },
          { q: 'Where are elements listed?', options: ['Periodic table', 'Density chart', 'Atomic diagram'], answer: 'Periodic table' },
          { q: 'What represents an element?', options: ['Chemical symbol', 'Equation', 'Formula'], answer: 'Chemical symbol' },
          { q: 'Which of these is an element?', options: ['Water', 'Oxygen', 'Salt'], answer: 'Oxygen' },
        ],
      },
      Compounds: {
        summary:
          'A compound is formed when two or more elements combine chemically in fixed proportions. They have different properties from their elements.',
        questions: [
          { q: 'How are compounds formed?', options: ['By physical means', 'By chemical bonding', 'By mixing'], answer: 'By chemical bonding' },
          { q: 'Which of these is a compound?', options: ['Oxygen', 'Hydrogen', 'Water'], answer: 'Water' },
          { q: 'Do compounds have same properties as elements?', options: ['Yes', 'No', 'Sometimes'], answer: 'No' },
          { q: 'What represents compounds?', options: ['Symbols', 'Formulas', 'Charts'], answer: 'Formulas' },
        ],
      },
      Mixtures: {
        summary:
          'A mixture contains two or more substances physically combined. Components can be separated by physical methods like filtration or distillation.',
        questions: [
          { q: 'What is a mixture?', options: ['Pure substance', 'Physical combination', 'Chemical compound'], answer: 'Physical combination' },
          { q: 'How can mixtures be separated?', options: ['By chemical reaction', 'By physical methods', 'By burning'], answer: 'By physical methods' },
          { q: 'Which of these is a mixture?', options: ['Air', 'Salt', 'Oxygen'], answer: 'Air' },
          { q: 'Are mixtures chemically bonded?', options: ['Yes', 'No', 'Sometimes'], answer: 'No' },
        ],
      },
      'Inside Atoms': {
        summary:
          'Atoms consist of protons, neutrons, and electrons. Protons and neutrons are in the nucleus, while electrons orbit around it.',
        questions: [
          { q: 'Where are protons found?', options: ['Orbit', 'Nucleus', 'Shell'], answer: 'Nucleus' },
          { q: 'What is the charge of electrons?', options: ['Positive', 'Negative', 'Neutral'], answer: 'Negative' },
          { q: 'Which particle has no charge?', options: ['Neutron', 'Electron', 'Proton'], answer: 'Neutron' },
          { q: 'Which particle determines element type?', options: ['Neutron', 'Electron', 'Proton'], answer: 'Proton' },
        ],
      },
    },
  },
};

const App = () => {
  const [module, setModule] = useState('');
  const [topic, setTopic] = useState('');
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);

  const handleAnswer = (correct) => {
    if (correct) setScore(score + 1);
    setAnswered(answered + 1);
  };

  const currentModule = modules[module];
  const currentTopic = currentModule?.topics[topic];

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-blue-100 to-blue-200">
      <h1 className="text-3xl font-bold text-center mb-6">Chemistry App</h1>

      <div className="flex flex-col md:flex-row justify-center gap-4 mb-6">
        <select
          className="p-2 border rounded"
          onChange={(e) => {
            setModule(e.target.value);
            setTopic('');
            setScore(0);
            setAnswered(0);
          }}
        >
          <option value="">Select Module</option>
          {Object.keys(modules).map((mod) => (
            <option key={mod} value={mod}>
              {mod}
            </option>
          ))}
        </select>

        {module && (
          <select
            className="p-2 border rounded"
            onChange={(e) => {
              setTopic(e.target.value);
              setScore(0);
              setAnswered(0);
            }}
          >
            <option value="">Select Topic</option>
            {Object.keys(currentModule.topics).map((top) => (
              <option key={top} value={top}>
                {top}
              </option>
            ))}
          </select>
        )}
      </div>

      {currentTopic && (
        <div className="bg-white shadow-md rounded-lg p-6 max-w-3xl mx-auto">
          <h2 className="text-xl font-semibold mb-4">{topic}</h2>
          <p className="mb-4 text-gray-700">{currentTopic.summary}</p>
          {currentTopic.questions.map((q, idx) => (
            <div key={idx} className="mb-4">
              <p className="font-medium">{q.q}</p>
              {q.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt === q.answer)}
                  className="block w-full text-left p-2 mt-2 border rounded hover:bg-blue-100"
                >
                  {opt}
                </button>
              ))}
            </div>
          ))}
          <div className="mt-6 font-semibold text-center">
            Score: {score}/{currentTopic.questions.length}
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
