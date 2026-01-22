
export type LanguageCode = 'en' | 'ta' | 'hi' | 'te' | 'kn' | 'ml';

export interface UIStrings {
  title: string;
  subtitle: string;
  step1: string;
  step2: string;
  openCamera: string;
  uploadPhoto: string;
  voiceHint: string;
  getPlan: string;
  analyzing: string;
  weatherTitle: string;
  temp: string;
  humidity: string;
  conditions: string;
  proTipTitle: string;
  proTipText: string;
  detectedCrop: string;
  severityRisk: string;
  damage: string;
  whatHappening: string;
  weatherImpact: string;
  stepsTitle: string;
  naturalTitle: string;
  fertilizerTitle: string;
  chemicalTitle: string;
  checkAnother: string;
  listening: string;
}

export const translations: Record<LanguageCode, UIStrings> = {
  en: {
    title: "AgroShield AI",
    subtitle: "Smart Farmer Assistant",
    step1: "Step 1: Crop Image",
    step2: "Step 2: Voice Input",
    openCamera: "Open Camera",
    uploadPhoto: "Upload Photo",
    voiceHint: "Click the microphone to describe the problem in your language.",
    getPlan: "Get Treatment Plan",
    analyzing: "Analyzing Crop...",
    weatherTitle: "Local Field Status",
    temp: "Temperature",
    humidity: "Humidity",
    conditions: "Conditions",
    proTipTitle: "Pro Tip",
    proTipText: "Early detection saves crops! Take clear photos of the leaf top and bottom.",
    detectedCrop: "Detected Crop",
    severityRisk: "Risk",
    damage: "Damage",
    whatHappening: "What is happening?",
    weatherImpact: "Weather Impact",
    stepsTitle: "Recommended Steps",
    naturalTitle: "Natural Remedy (Recommended)",
    fertilizerTitle: "Soil & Fertilizer",
    chemicalTitle: "Chemical Warning",
    checkAnother: "Check Another Crop",
    listening: "Listening..."
  },
  ta: {
    title: "அக்ரோஷீல்ட் AI",
    subtitle: "விவசாயி உதவியாளர்",
    step1: "படி 1: பயிர் படம்",
    step2: "படி 2: குரல் பதிவு",
    openCamera: "கேமராவைத் திற",
    uploadPhoto: "படம் பதிவேற்று",
    voiceHint: "உங்கள் மொழியில் சிக்கலை விவரிக்க மைக்ரோஃபோனை அழுத்தவும்.",
    getPlan: "சிகிச்சை திட்டத்தைப் பெறுங்கள்",
    analyzing: "ஆராய்ச்சி செய்கிறது...",
    weatherTitle: "உள்ளூர் நிலைமை",
    temp: "வெப்பநிலை",
    humidity: "ஈரப்பதம்",
    conditions: "வானிலை",
    proTipTitle: "குறிப்பு",
    proTipText: "ஆரம்பத்திலேயே கண்டறிவது பயிர்களைக் காப்பாற்றும்! இலைகளின் தெளிவான படங்களை எடுக்கவும்.",
    detectedCrop: "கண்டறியப்பட்ட பயிர்",
    severityRisk: "ஆபத்து",
    damage: "சேதம்",
    whatHappening: "என்ன நடக்கிறது?",
    weatherImpact: "வானிலை தாக்கம்",
    stepsTitle: "பரிந்துரைக்கப்பட்ட படிகள்",
    naturalTitle: "இயற்கை மருத்துவம்",
    fertilizerTitle: "உரம்",
    chemicalTitle: "ரசாயன எச்சரிக்கை",
    checkAnother: "மற்றொரு பயிரைச் சரிபார்க்கவும்",
    listening: "கேட்கிறது..."
  },
  hi: {
    title: "एग्रोशील्ड AI",
    subtitle: "किसान सहायक",
    step1: "चरण 1: फसल की तस्वीर",
    step2: "चरण 2: वॉइस इनपुट",
    openCamera: "कैमरा खोलें",
    uploadPhoto: "फोटो अपलोड करें",
    voiceHint: "अपनी भाषा में समस्या बताने के लिए माइक पर क्लिक करें।",
    getPlan: "उपचार योजना प्राप्त करें",
    analyzing: "जांच जारी है...",
    weatherTitle: "स्थानीय स्थिति",
    temp: "तापमान",
    humidity: "नमी",
    conditions: "मौसम",
    proTipTitle: "सुझाव",
    proTipText: "समय पर पहचान फसल बचाती है! पत्तियों की साफ फोटो लें।",
    detectedCrop: "पहचानी गई फसल",
    severityRisk: "जोखिम",
    damage: "नुकसान",
    whatHappening: "क्या हो रहा है?",
    weatherImpact: "मौसम का प्रभाव",
    stepsTitle: "अनुशंसित कदम",
    naturalTitle: "प्राकृतिक उपचार",
    fertilizerTitle: "मिट्टी और खाद",
    chemicalTitle: "रासायनिक चेतावनी",
    checkAnother: "दूसरी फसल जांचें",
    listening: "सुन रहा हूँ..."
  },
  te: {
    title: "అగ్రోషీల్డ్ AI",
    subtitle: "రైతు సహాయకుడు",
    step1: "దశ 1: పంట చిత్రం",
    step2: "దశ 2: వాయిస్ ఇన్‌పుట్",
    openCamera: "కెమెరాను తెరువు",
    uploadPhoto: "ఫోటోను అప్‌లోడ్ చేయండి",
    voiceHint: "సమస్యను వివరించడానికి మైక్రోఫోన్‌ను క్లిక్ చేయండి.",
    getPlan: "చికిత్స ప్రణాళికను పొందండి",
    analyzing: "విశ్లేషిస్తోంది...",
    weatherTitle: "స్థానిక క్షేత్ర స్థితి",
    temp: "ఉష్ణోగ్రత",
    humidity: "తేమ",
    conditions: "వాతావరణం",
    proTipTitle: "చిట్కా",
    proTipText: "ముందస్తు గుర్తింపు పంటలను రక్షిస్తుంది!",
    detectedCrop: "గుర్తించిన పంట",
    severityRisk: "ప్రమాదం",
    damage: "నష్టం",
    whatHappening: "ఏం జరుగుతోంది?",
    weatherImpact: "వాతావరణ ప్రభావం",
    stepsTitle: "సిఫార్సు చేసిన చర్యలు",
    naturalTitle: "ప్రకృతి వైద్యం",
    fertilizerTitle: "ఎరువులు",
    chemicalTitle: "రసాయన హెచ్చరిక",
    checkAnother: "మరో పంటను తనిఖీ చేయండి",
    listening: "వింటున్నాను..."
  },
  kn: {
    title: "ಅಗ್ರೋಶೀಲ್ಡ್ AI",
    subtitle: "ರೈತ ಸಹಾಯಕ",
    step1: "ಹಂತ 1: ಬೆಳೆ ಚಿತ್ರ",
    step2: "ಹಂತ 2: ಧ್ವನಿ ಇನ್ಪುಟ್",
    openCamera: "ಕ್ಯಾಮೆರಾ ತೆರೆಯಿರಿ",
    uploadPhoto: "ಫೋಟೋ ಅಪ್ಲೋಡ್ ಮಾಡಿ",
    voiceHint: "ಸಮಸ್ಯೆಯನ್ನು ವಿವರಿಸಲು ಮೈಕ್ರೊಫೋನ್ ಕ್ಲಿಕ್ ಮಾಡಿ.",
    getPlan: "ಚಿಕಿತ್ಸಾ ಯೋಜನೆ ಪಡೆಯಿರಿ",
    analyzing: "ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    weatherTitle: "ಸ್ಥಳೀಯ ಹವಾಮಾನ",
    temp: "ತಾಪಮಾನ",
    humidity: "ಆರ್ದ್ರತೆ",
    conditions: "ಸ್ಥಿತಿ",
    proTipTitle: "ಸಲಹೆ",
    proTipText: "ಸಕಾಲಿಕ ಪತ್ತೆ ಬೆಳೆ ಉಳಿಸುತ್ತದೆ!",
    detectedCrop: "ಪತ್ತೆಯಾದ ಬೆಳೆ",
    severityRisk: "ಅಪಾಯ",
    damage: "ಹಾನಿ",
    whatHappening: "ಏನಾಗುತ್ತಿದೆ?",
    weatherImpact: "ಹವಾಮಾನ ಪ್ರಭಾವ",
    stepsTitle: "ಶಿಫಾರಸು ಮಾಡಿದ ಹಂತಗಳು",
    naturalTitle: "ನೈಸರ್ಗಿಕ ಪರಿಹಾರ",
    fertilizerTitle: "ಗೊಬ್ಬರ",
    chemicalTitle: "ರಾಸಾಯನಿಕ ಎಚ್ಚರಿಕೆ",
    checkAnother: "ಮತ್ತೊಂದು ಬೆಳೆ ಪರೀಕ್ಷಿಸಿ",
    listening: "ಕೇಳುತ್ತಿದೆ..."
  },
  ml: {
    title: "അഗ്രോഷീൽഡ് AI",
    subtitle: "കർഷക സഹായി",
    step1: "ഘട്ടം 1: വിള ചിത്രം",
    step2: "ഘട്ടം 2: വോയിസ് ഇൻപുട്ട്",
    openCamera: "ക്യാമറ തുറക്കുക",
    uploadPhoto: "ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക",
    voiceHint: "പ്രശ്നം വിവരിക്കാൻ മൈക്രോഫോൺ അമർത്തുക.",
    getPlan: "ചികിത്സാ പദ്ധതി നേടുക",
    analyzing: "പരിശോധിക്കുന്നു...",
    weatherTitle: "കാലാവസ്ഥ",
    temp: "താപനില",
    humidity: "ഈർപ്പം",
    conditions: "സ്ഥിതി",
    proTipTitle: "സൂചന",
    proTipText: "നേരത്തെയുള്ള കണ്ടെത്തൽ വിളകളെ സംരക്ഷിക്കുന്നു!",
    detectedCrop: "തിരിച്ചറിഞ്ഞ വിള",
    severityRisk: "അപകടസാധ്യത",
    damage: "നാശനഷ്ടം",
    whatHappening: "എന്താണ് സംഭവിക്കുന്നത്?",
    weatherImpact: "കാലാവസ്ഥാ സ്വാധീനം",
    stepsTitle: "ശുപാർശ ചെയ്യുന്ന നടപടികൾ",
    naturalTitle: "പ്രകൃതിദത്ത ചികിത്സ",
    fertilizerTitle: "വളം",
    chemicalTitle: "രാസ മുന്നറിയിപ്പ്",
    checkAnother: "മറ്റൊരു വിള പരിശോധിക്കുക",
    listening: "ശ്രദ്ധിക്കുന്നു..."
  }
};
