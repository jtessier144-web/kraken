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
    if ("speechSynthesis" in window) {
      const voice = new SpeechSynthesisUtterance(message);
      voice.lang = "fr-FR";
      voice.rate = 1;
      speechSynthesis.speak(voice);
    }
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