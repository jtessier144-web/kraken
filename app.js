// KRAKEN CORE SYSTEM
const KRAKEN = {
  name: "KRAKEN",
  version: "0.1",

  mode: "normal",

  memory: JSON.parse(
    localStorage.getItem("kraken_memory") || "[]"
  ),

  remember(message) {
    this.memory.push({
      message,
      date: new Date().toISOString()
    });

    localStorage.setItem(
      "kraken_memory",
      JSON.stringify(this.memory)
    );
  },

speak(message) {
  window.speechSynthesis.cancel();

  const voice = new SpeechSynthesisUtterance(message);
  voice.lang = "fr-FR";
  voice.rate = 1;
  voice.pitch = 1;
  voice.volume = 1;

  window.speechSynthesis.speak(voice);
},

  status() {
    return {
      system: "ONLINE",
      memory: this.memory.length,
      mode: this.mode
    };
  }
};

console.log("KRAKEN CORE INITIALIZED");