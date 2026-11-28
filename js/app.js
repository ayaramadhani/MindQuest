
import { initNavigation, showView } from "./navigation.js";
import { initQuiz } from "./features/quiz.js";
import { initMood } from "./features/mood.js";
import { initChallenge } from "./features/challenge.js";
import { initAudio } from "./features/audio.js";

function bootstrapApp() {
  initQuiz();
  initMood();
  initChallenge();
  initAudio();
  initNavigation();

  const initialHash = window.location.hash.replace("#", "").trim();
  showView(initialHash || "home");
}

document.addEventListener("DOMContentLoaded", bootstrapApp);
