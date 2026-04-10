import { motion } from "motion/react";
import { Languages, Mic, Volume2, Copy, ArrowRightLeft } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { AnimatedButton } from "../components/AnimatedButton";
import { useState } from "react";

const supportedLanguages = [
  "English",
  "Hindi",
  "Bengali",
  "Tamil",
  "Marathi",
  "French",
  "Spanish",
  "German",
  "Mandarin",
];

const translationMap: Record<string, Record<string, Record<string, string>>> = {
  English: {
    Hindi: {
      "where is the bathroom?": "बाथरूम कहाँ है?",
      "how much does this cost?": "यह कितना है?",
      "i need help": "मुझे मदद की ज़रूरत है",
      "call the police": "पुलिस को बुलाओ",
      "where is the hospital?": "अस्पताल कहाँ है?",
      "i don't understand": "मुझे समझ नहीं आया",
      "hi": "नमस्ते",
      "hello": "नमस्ते",
      "thank you": "धन्यवाद",
      "please": "कृपया",
      "yes": "हां",
      "no": "नहीं",
      "help": "मदद",
    },
    Bengali: {
      "where is the bathroom?": "বাথরুম কোথায়?",
      "how much does this cost?": "এটির দাম কত?",
      "i need help": "আমার সাহায্য দরকার",
      "call the police": "পুলিশকে ডেকো",
      "where is the hospital?": "হাসপাতাল কোথায়?",
      "i don't understand": "আমি বুঝতে পারিনি",
      "hi": "হ্যালো",
      "hello": "হ্যালো",
      "thank you": "ধন্যবাদ",
      "please": "অনুগ্রহ করে",
      "yes": "হ্যাঁ",
      "no": "না",
      "help": "সাহায্য",
    },
    Tamil: {
      "where is the bathroom?": "கழிவறை எಲ್ಲಿ இருக்கிறது?",
      "how much does this cost?": "இதற்கான வாங்க?",
      "i need help": "எனக்கு உதவி வேண்டும்",
      "call the police": "போலீஸை அழைக்கவும்",
      "where is the hospital?": "மருத்துவமனை எங்கே?",
      "i don't understand": "எனக்கு புரியவில்லை",
      "hi": "வணக்கம்",
      "hello": "வணக்கம்",
      "thank you": "நன்றி",
      "please": "தயவு செய்து",
      "yes": "ஆமாம்",
      "no": "இல்லை",
      "help": "உதவி",
    },
    Marathi: {
      "where is the bathroom?": "बाथरूम कुठे आहे?",
      "how much does this cost?": "हे किती आहे?",
      "i need help": "मला मदत हवी आहे",
      "call the police": "पोलीसांना कॉल करा",
      "where is the hospital?": "रुग्णालय कुठे आहे?",
      "i don't understand": "मला समजले नाही",
      "hi": "नमस्कार",
      "hello": "नमस्कार",
      "thank you": "धन्यवाद",
      "please": "कृपया",
      "yes": "हो",
      "no": "नाही",
      "help": "मदत",
    },
    French: {
      "where is the bathroom?": "Où sont les toilettes?",
      "how much does this cost?": "Combien ça coûte?",
      "i need help": "J'ai besoin d'aide",
      "call the police": "Appelez la police",
      "where is the hospital?": "Où est l'hôpital?",
      "i don't understand": "Je ne comprends pas",
      "hi": "Salut",
      "hello": "Bonjour",
      "thank you": "Merci",
      "please": "S'il vous plaît",
      "yes": "Oui",
      "no": "Non",
      "help": "Aidez-moi",
    },
    Spanish: {
      "where is the bathroom?": "¿Dónde está el baño?",
      "how much does this cost?": "¿Cuánto cuesta esto?",
      "i need help": "Necesito ayuda",
      "call the police": "Llama a la policía",
      "where is the hospital?": "¿Dónde está el hospital?",
      "i don't understand": "No entiendo",
    },
    German: {
      "where is the bathroom?": "Wo ist die Toilette?",
      "how much does this cost?": "Wie viel kostet das?",
      "i need help": "Ich brauche Hilfe",
      "call the police": "Rufen Sie die Polizei",
      "where is the hospital?": "Wo ist das Krankenhaus?",
      "i don't understand": "Ich verstehe nicht",
    },
    Mandarin: {
      "where is the bathroom?": "洗手间在哪里?",
      "how much does this cost?": "这个多少钱?",
      "i need help": "我需要帮助",
      "call the police": "打电话给警察",
      "where is the hospital?": "医院在哪里?",
      "i don't understand": "我不明白",
    },
  },
  Hindi: {
    English: {
      "बाथरूम कहाँ है?": "Where is the bathroom?",
      "यह कितना है?": "How much does this cost?",
      "मुझे मदद की ज़रूरत है": "I need help",
      "पुलिस को बुलाओ": "Call the police",
      "अस्पताल कहाँ है?": "Where is the hospital?",
      "मुझे समझ नहीं आया": "I don't understand",
    },
  },
  Bengali: {
    English: {
      "বাথরুম কোথায়?": "Where is the bathroom?",
      "এটির দাম কত?": "How much does this cost?",
      "আমার সাহায্য দরকার": "I need help",
      "পুলিশকে ডেকো": "Call the police",
      "হাসপাতাল কোথায়?": "Where is the hospital?",
      "আমি বুঝতে পারিনি": "I don't understand",
    },
  },
  Tamil: {
    English: {
      "கழிவறை எங்கு இருக்கிறது?": "Where is the bathroom?",
      "இதற்கான வாங்க?": "How much does this cost?",
      "எனக்கு உதவி வேண்டும்": "I need help",
      "போலீஸை அழைக்கவும்": "Call the police",
      "மருத்துவமனை எங்கே?": "Where is the hospital?",
      "எனக்கு புரியவில்லை": "I don't understand",
    },
  },
  Marathi: {
    English: {
      "बाथरूम कुठे आहे?": "Where is the bathroom?",
      "हे किती आहे?": "How much does this cost?",
      "मला मदत हवी आहे": "I need help",
      "पोलीसांना कॉल करा": "Call the police",
      "रुग्णालय कुठे आहे?": "Where is the hospital?",
      "मला समजले नाही": "I don't understand",
    },
  },
};

const phraseList = [
  "Where is the bathroom?",
  "How much does this cost?",
  "I need help",
  "Call the police",
  "Where is the hospital?",
  "I don't understand",
];

const pageBackgroundStyle = {
  backgroundImage: `linear-gradient(135deg, rgba(25,55,109,0.88) 0%, rgba(45,85,140,0.72) 50%, rgba(65,105,160,0.85) 100%), url('/images/palace1.jpg')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  backgroundAttachment: 'fixed',
};

const translatorCardBackgroundStyle = {
  backgroundImage: `linear-gradient(135deg, rgba(30,70,120,0.82) 0%, rgba(50,90,145,0.75) 50%, rgba(75,115,170,0.88) 100%), url('/images/palace2.jpg')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
};

function normalizeText(text: string) {
  return text.trim().toLowerCase();
}

function translateText(text: string, source: string, target: string) {
  if (!text.trim()) return "";
  if (source === target) return text;

  const normalized = normalizeText(text);

  if (translationMap[source] && translationMap[source][target]) {
    const mapping = translationMap[source][target];
    if (mapping[normalized]) {
      return mapping[normalized];
    }

    const words = normalized.split(/\s+/);
    const translatedWords = words.map((word) => {
      if (mapping[word]) return mapping[word];
      return null;
    });

    if (translatedWords.every((word) => word !== null)) {
      return translatedWords.join(" ");
    }
  }

  if (source !== "English" && target !== "English") {
    const english = translateText(text, source, "English");
    if (english && english !== "Translation not available for this phrase yet.") {
      return translateText(english, "English", target);
    }
  }

  return "Translation not available for this phrase yet.";
}

const translationsByPhrase = phraseList.map((phrase) => ({
  english: phrase,
  hindi: translateText(phrase, "English", "Hindi"),
  bengali: translateText(phrase, "English", "Bengali"),
  tamil: translateText(phrase, "English", "Tamil"),
  marathi: translateText(phrase, "English", "Marathi"),
  french: translateText(phrase, "English", "French"),
  spanish: translateText(phrase, "English", "Spanish"),
  german: translateText(phrase, "English", "German"),
  mandarin: translateText(phrase, "English", "Mandarin"),
}));

export default function Translation() {
  const [sourceText, setSourceText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [sourceLanguage, setSourceLanguage] = useState("English");
  const [targetLanguage, setTargetLanguage] = useState("Hindi");

  const handleTranslate = () => {
    setTranslatedText(translateText(sourceText, sourceLanguage, targetLanguage));
  };

  const popularPhrases = translationsByPhrase.map((phrase) => ({
    english: phrase.english,
    translation: phrase[targetLanguage.toLowerCase() as keyof typeof phrase] || "Translation unavailable",
  }));

  return (
    <div className="space-y-6 relative overflow-hidden min-h-screen" style={pageBackgroundStyle}>
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/70 via-blue-900/50 to-cyan-950/60 pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10"
      >
        <h1 className="text-4xl font-bold mb-2">Multilingual Translation</h1>
        <p className="text-white/70">Instant translation in supported languages</p>
      </motion.div>

      {/* Main Translator */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="relative z-10"
      >
        <GlassCard className="p-6" style={translatorCardBackgroundStyle}>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Source */}
            <div>
              <div className="flex items-center justify-between mb-3 gap-3">
                <select
                  value={sourceLanguage}
                  onChange={(e) => setSourceLanguage(e.target.value)}
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white w-full"
                >
                  {supportedLanguages.map((language) => (
                    <option key={language} value={language}>
                      {language}
                    </option>
                  ))}
                </select>
                <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10">
                  <Mic className="w-5 h-5 text-cyan-400" />
                </button>
              </div>
              <textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder="Type or speak to translate..."
                className="w-full h-48 bg-white/5 border border-white/10 rounded-xl p-4 text-white resize-none focus:outline-none focus:border-cyan-400/50"
              />
              <div className="flex flex-wrap gap-2 mt-3">
                <AnimatedButton
                  variant="secondary"
                  icon={<Volume2 />}
                  className="text-sm px-4 py-2"
                >
                  Listen
                </AnimatedButton>
                <AnimatedButton
                  variant="secondary"
                  icon={<Copy />}
                  className="text-sm px-4 py-2"
                >
                  Copy
                </AnimatedButton>
                <AnimatedButton
                  variant="primary"
                  className="text-sm px-4 py-2"
                  onClick={handleTranslate}
                >
                  Translate
                </AnimatedButton>
              </div>
            </div>

            {/* Swap Button */}
            <div className="hidden md:flex items-center justify-center">
              <button
                className="p-3 rounded-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:scale-110 transition-transform"
                onClick={() => {
                  const nextSource = targetLanguage;
                  const nextTarget = sourceLanguage;
                  setSourceLanguage(nextSource);
                  setTargetLanguage(nextTarget);
                  setSourceText(translatedText);
                  setTranslatedText(translateText(translatedText, nextSource, nextTarget));
                }}
              >
                <ArrowRightLeft className="w-6 h-6 text-white" />
              </button>
            </div>

            {/* Target */}
            <div>
              <div className="flex items-center justify-between mb-3 gap-3">
                <select
                  value={targetLanguage}
                  onChange={(e) => setTargetLanguage(e.target.value)}
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white w-full"
                >
                  {supportedLanguages.map((language) => (
                    <option key={language} value={language}>
                      {language}
                    </option>
                  ))}
                </select>
                <button className="p-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10">
                  <Mic className="w-5 h-5 text-emerald-400" />
                </button>
              </div>
              <div className="w-full h-48 bg-white/5 border border-white/10 rounded-xl p-4 text-white overflow-y-auto">
                {translatedText ? (
                  <p>{translatedText}</p>
                ) : (
                  <span className="text-white/40">Translation will appear here...</span>
                )}
              </div>
              <div className="flex gap-2 mt-3">
                <AnimatedButton variant="secondary" icon={<Volume2 />} className="text-sm px-4 py-2">
                  Listen
                </AnimatedButton>
                <AnimatedButton variant="secondary" icon={<Copy />} className="text-sm px-4 py-2">
                  Copy
                </AnimatedButton>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Popular Phrases */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative z-10"
      >
        <h2 className="text-2xl font-bold mb-4">Popular Emergency Phrases</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularPhrases.map((phrase, index) => (
            <GlassCard key={index} className="p-4 cursor-pointer" hover>
              <div className="flex items-start gap-3">
                <Languages className="w-5 h-5 text-cyan-400 mt-1" />
                <div className="flex-1">
                  <p className="font-medium mb-1">{phrase.english}</p>
                  <p className="text-emerald-400 text-sm">{phrase.translation}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* Voice Translation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="relative z-10"
      >
        <GlassCard className="p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4">
            <Mic className="w-10 h-10 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-2">Real-Time Voice Translation</h3>
          <p className="text-white/70 mb-6">
            Hold the button and speak for instant voice-to-voice translation
          </p>
          <AnimatedButton icon={<Mic />}>
            Start Voice Translation
          </AnimatedButton>
        </GlassCard>
      </motion.div>
    </div>
  );
}
