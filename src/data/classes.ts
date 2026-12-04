export type ClassId = "chickenpox" | "cowpox" | "hfmd" | "measles" | "monkeypox" | "healthy";

export interface ConditionInfo {
  id: ClassId;
  name: string;
  shortName: string;
  signs: string[];
  overview: string;
  nextSteps: string[];
  whenToSeekCare: string[];
}

/** Fixed class order used by every chart, table and matrix on the page. */
export const CLASS_ORDER: ClassId[] = [
  "chickenpox",
  "cowpox",
  "hfmd",
  "measles",
  "monkeypox",
  "healthy",
];

export const CONDITIONS: Record<ClassId, ConditionInfo> = {
  chickenpox: {
    id: "chickenpox",
    name: "Chickenpox",
    shortName: "Chickenpox",
    overview:
      "Chickenpox (varicella) is a contagious infection caused by the varicella-zoster virus. It is most common in childhood and is largely preventable through vaccination. Most cases are mild, but complications can occur, particularly in infants, adults, pregnant people and those with weakened immunity.",
    signs: [
      "An itchy rash that typically moves from red spots to fluid-filled blisters, then to crusts",
      "Spots at different stages appearing at the same time",
      "Fever, tiredness, headache or reduced appetite, often a day or two before the rash",
      "Rash often beginning on the chest, back or face before spreading",
    ],
    nextSteps: [
      "Avoid scratching and keep fingernails short to reduce the chance of skin infection",
      "Limit close contact with others until all blisters have crusted over",
      "Take particular care to avoid contact with pregnant people, newborns and immunocompromised individuals",
      "Contact a healthcare provider or pharmacist for advice on appropriate symptom relief",
    ],
    whenToSeekCare: [
      "The rash spreads to one or both eyes",
      "Skin around blisters becomes very red, warm, swollen or painful",
      "Difficulty breathing, persistent high fever, confusion or a stiff neck",
      "The person affected is an infant, pregnant, an adult, or has a weakened immune system",
    ],
  },
  cowpox: {
    id: "cowpox",
    name: "Cowpox",
    shortName: "Cowpox",
    overview:
      "Cowpox is a rare orthopoxvirus infection in humans, usually acquired through contact with infected animals such as rodents or domestic cats. It is generally self-limiting in healthy individuals, but because it can resemble other poxvirus infections, clinical evaluation is important.",
    signs: [
      "One or a small number of painful lesions, most often on the hands or face",
      "Lesions that progress from a raised spot to a blister, then a pustule and finally a dark, hard scab",
      "Local swelling and redness, sometimes with enlarged nearby lymph nodes",
      "General symptoms such as fever, tiredness or aches",
    ],
    nextSteps: [
      "Note any recent contact with animals, particularly cats or rodents, to share with a clinician",
      "Keep the affected area clean and loosely covered",
      "Wash hands after touching the lesion and avoid touching the eyes",
      "Arrange a consultation with a healthcare professional for proper assessment",
    ],
    whenToSeekCare: [
      "Any skin lesion consistent with a poxvirus infection should be clinically evaluated",
      "A lesion appears near or on the eye",
      "The person has eczema or a weakened immune system",
      "Lesions spread, or fever and swelling worsen",
    ],
  },
  hfmd: {
    id: "hfmd",
    name: "Hand, Foot and Mouth Disease",
    shortName: "HFMD",
    overview:
      "Hand, foot and mouth disease (HFMD) is a common viral illness, usually caused by enteroviruses, that mostly affects children under five. It spreads through close contact, respiratory droplets and contaminated surfaces. Most people recover within seven to ten days.",
    signs: [
      "Fever, sore throat and a general feeling of being unwell",
      "Painful sores or blisters inside the mouth, on the tongue or gums",
      "A flat or raised rash, sometimes with blisters, on the palms and soles",
      "Rash occasionally appearing on the knees, elbows or buttocks",
    ],
    nextSteps: [
      "Encourage regular fluids; cool, soft foods may be easier when mouth sores are painful",
      "Practise frequent handwashing, especially after nappy changes",
      "Keep children home from school or childcare while unwell, following local guidance",
      "Ask a pharmacist or clinician about age-appropriate relief for fever or discomfort",
    ],
    whenToSeekCare: [
      "Signs of dehydration, such as passing very little urine or being unable to drink",
      "Fever lasting more than three days, or symptoms not improving after ten days",
      "Unusual drowsiness, irritability, a stiff neck or difficulty breathing",
      "The child is very young or has a weakened immune system",
    ],
  },
  measles: {
    id: "measles",
    name: "Measles",
    shortName: "Measles",
    overview:
      "Measles is a highly contagious viral infection that spreads through the air. It can lead to serious complications, including pneumonia and encephalitis, and remains a significant public-health concern. It is preventable through vaccination.",
    signs: [
      "High fever, cough, runny nose and red, watery eyes",
      "Small white spots inside the cheeks (Koplik spots) in the early stage",
      "A red-brown blotchy rash, usually appearing three to five days after other symptoms",
      "Rash typically beginning on the face and hairline before spreading downward",
    ],
    nextSteps: [
      "Telephone a clinic or health service before visiting so they can prevent spread to others",
      "Stay away from work, school and public places while assessment is arranged",
      "Check vaccination records for yourself and close contacts",
      "Rest and maintain fluid intake while awaiting professional advice",
    ],
    whenToSeekCare: [
      "Whenever measles is suspected, contact a healthcare professional promptly",
      "Urgently if there is difficulty breathing, seizures, confusion or severe drowsiness",
      "Signs of dehydration or symptoms that continue to worsen",
      "The person affected is an infant, pregnant, or has a weakened immune system",
    ],
  },
  monkeypox: {
    id: "monkeypox",
    name: "Monkeypox (Mpox)",
    shortName: "Monkeypox",
    overview:
      "Mpox, formerly known as monkeypox, is a viral infection caused by an orthopoxvirus. It spreads mainly through close physical contact, including skin-to-skin contact, and through contaminated materials. Public-health guidance on testing and isolation varies by region.",
    signs: [
      "A rash that progresses through flat spots, raised bumps, blisters, pustules and scabs",
      "Lesions that may be painful and can appear on the face, hands, feet, mouth or genitals",
      "Fever, headache, muscle aches, back pain and low energy",
      "Swollen lymph nodes, which can help distinguish it from some other rashes",
    ],
    nextSteps: [
      "Avoid close and skin-to-skin contact with others until you have received advice",
      "Cover lesions and avoid sharing towels, bedding or clothing",
      "Contact a health service or sexual-health clinic for guidance on testing",
      "Follow the public-health instructions issued in your region",
    ],
    whenToSeekCare: [
      "Whenever mpox is suspected, contact a healthcare professional",
      "Lesions near or in the eyes, or severe pain",
      "Difficulty swallowing, breathing or passing urine",
      "The person affected is pregnant, a young child, or has a weakened immune system",
    ],
  },
  healthy: {
    id: "healthy",
    name: "Healthy Skin",
    shortName: "Healthy",
    overview:
      'In the research dataset, the healthy-skin class contains images without visible lesions associated with the five infectious conditions. It allows the classifier to learn what unaffected skin looks like. A "healthy" output from any automated system should never be used to dismiss symptoms.',
    signs: [
      "Even texture and tone without new spots, blisters or sores",
      "No unexplained itching, pain or swelling",
      "No accompanying fever or general illness",
    ],
    nextSteps: [
      "Continue routine skin care and sun protection",
      "Observe the skin over time and note any new or changing areas",
      "Photographs taken under consistent lighting can help track changes for a clinician",
    ],
    whenToSeekCare: [
      "Any new rash, blister or sore appears, particularly with fever",
      "A skin change persists, spreads or causes concern",
      "You have been in contact with someone who has a contagious rash illness",
    ],
  },
};
