export type FamilyLang = "en" | "hi";

export interface FamilyStrings {
  pageTag: string;
  title: string;
  subtitle: string;
  toggleLabel: string;
  scoreHeading: string;
  scoreOutOf: string;
  statusActive: string;
  statusPending: string;
  summaryTitle: string;
  summaryBody: string;
  summaryBodyPending: string;
  coverLabel: string;
  monthlyLabel: string;
  nomineeLabel: string;
  nomineeValue: string;
  runwayLabel: string;
  runwayUnit: string;
  reassuranceTitle: string;
  reassurancePoints: string[];
  whatIfTitle: string;
  whatIfBody: string;
  contactTitle: string;
  contactBody: string;
  callMockBtn: string;
  callMockDone: string;
  disclaimer: string;
  backLink: string;
}

export const FAMILY_COPY: Record<FamilyLang, FamilyStrings> = {
  en: {
    pageTag: "Shared family view",
    title: "A simple look at how your family is protected",
    subtitle:
      "Created so parents can see the plan clearly, in plain words, without forms or financial jargon.",
    toggleLabel: "Language",
    scoreHeading: "Protection score",
    scoreOutOf: "out of 100",
    statusActive: "Starter cover active",
    statusPending: "Starter cover not started yet",
    summaryTitle: "What this means for home",
    summaryBody:
      "has set aside a modest monthly cover so household bills, parents' essentials, and pending loans stay calm if income ever stops.",
    summaryBodyPending:
      "has started checking how much protection the household needs. Once a starter plan begins, this page shows the exact safety net.",
    coverLabel: "Protection kept aside (Illustrative)",
    monthlyLabel: "Monthly contribution (Illustrative)",
    nomineeLabel: "Named nominee",
    nomineeValue: "Parents (50% each)",
    runwayLabel: "Household buffer",
    runwayUnit: "months",
    reassuranceTitle: "Three things worth knowing",
    reassurancePoints: [
      "The family never owes a fee just to read this page or ask a question.",
      "Cover can rise gently as salary, loans, or family size change.",
      "In an emergency, one clear checklist guides what documents to keep handy.",
    ],
    whatIfTitle: "Why this starts small",
    whatIfBody:
      "Most young earners put off life cover because big policies feel heavy early on. A small starter cover protects parents today and grows quietly at each milestone.",
    contactTitle: "Have a question for the family?",
    contactBody:
      "Send a gentle note back to ask about nominee details or talk through the plan over dinner.",
    callMockBtn: "Request a call back",
    callMockDone: "Note saved for the demo. No real call was placed.",
    disclaimer:
      "Concept prototype. All figures shown on this page are illustrative and do not represent a real insurance policy.",
    backLink: "Back to dashboard",
  },
  hi: {
    pageTag: "परिवार के लिए साझा दृश्य",
    title: "आपका परिवार कैसे सुरक्षित है, आसान शब्दों में",
    subtitle:
      "ताकि माता-पिता बिना किसी कठिन भाषा या फॉर्म के, पूरी योजना को शांति और स्पष्टता से देख सकें।",
    toggleLabel: "भाषा",
    scoreHeading: "सुरक्षा स्कोर",
    scoreOutOf: "100 में से",
    statusActive: "शुरुआती सुरक्षा चालू है",
    statusPending: "शुरुआती सुरक्षा अभी शुरू नहीं हुई",
    summaryTitle: "घर के लिए इसका क्या मतलब है",
    summaryBody:
      "ने हर महीने एक छोटा योगदान तय किया है, ताकि किसी भी कठिन समय में घर का खर्च, माता-पिता की जरूरतें और बकाया कर्ज आराम से संभले रहें।",
    summaryBodyPending:
      "ने यह देखना शुरू किया है कि घर के लिए कितनी सुरक्षा जरूरी है। शुरुआती योजना जुड़ते ही यहाँ पूरा विवरण दिखेगा।",
    coverLabel: "सुरक्षा राशि (उदाहरण के लिए)",
    monthlyLabel: "मासिक योगदान (उदाहरण के लिए)",
    nomineeLabel: "नामित सदस्य (नॉमिनी)",
    nomineeValue: "माता-पिता (50%–50%)",
    runwayLabel: "घर के लिए सहारा",
    runwayUnit: "महीने",
    reassuranceTitle: "तीन जरूरी बातें",
    reassurancePoints: [
      "इस पेज को देखने या सवाल पूछने का कोई शुल्क नहीं है।",
      "वेतन, कर्ज या परिवार बढ़ने के साथ यह सुरक्षा धीरे-धीरे बढ़ सकती है।",
      "जरूरत पड़ने पर एक सरल सूची बताती है कि कौन से कागज साथ रखने हैं।",
    ],
    whatIfTitle: "यह शुरुआत छोटी क्यों है",
    whatIfBody:
      "ज्यादातर युवा बड़ी पॉलिसी देखकर उसे टाल देते हैं। एक छोटी शुरुआत आज ही माता-पिता को सुरक्षा देती है और समय के साथ बढ़ती जाती है।",
    contactTitle: "कोई सवाल पूछना चाहते हैं?",
    contactBody:
      "नॉमिनी की जानकारी पूछने या घर पर बैठकर चर्चा करने के लिए एक छोटा संदेश छोड़ें।",
    callMockBtn: "कॉल के लिए संदेश भेजें",
    callMockDone: "डेमो के लिए संदेश सहेजा गया। कोई वास्तविक कॉल नहीं की गई।",
    disclaimer:
      "यह एक कॉन्सेप्ट प्रोटोटाइप है। यहाँ दिखाए गए सभी आंकड़े केवल उदाहरण हैं और किसी वास्तविक बीमा पॉलिसी का प्रतिनिधित्व नहीं करते।",
    backLink: "डैशबोर्ड पर लौटें",
  },
};
