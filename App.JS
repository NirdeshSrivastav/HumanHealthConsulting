// Simple backend logic using dictionary
const botResponses = {
  stress: "Try deep breathing, meditation, or a short walk to reduce stress.",
  headache:
    "Drink water, rest in a quiet place, and avoid screen time for a while.",
  diet: "A balanced diet with fruits, vegetables, proteins, and enough water is important.",
  exercise: "Aim for at least 30 minutes of physical activity daily.",
  sleep: "Try to sleep 7-8 hours daily and avoid using your phone before bed.",
  water: "Drink at least 8 glasses of water daily to stay hydrated.",
  yoga: "Yoga improves flexibility, reduces stress, and boosts overall health.",
  "mental health":
    "Take breaks, talk to friends/family, and practice mindfulness for mental health.",
  fever:
    "If you have mild fever, take rest and drink fluids. If it persists, consult a doctor.",
  cold: "Drink warm fluids, rest, and consider steam inhalation for relief from cold.",
};

function getBotResponse(userInput) {
  userInput = userInput.toLowerCase();

  for (let key in botResponses) {
    if (userInput.includes(key)) {
      return botResponses[key];
    }
  }
  return "I'm your health & wellness companion. Please ask about stress, diet, exercise, sleep, etc.";
}
