// Treatments and vaccinations from Drakes Pharmacy's live service list, grouped by category.
const raw = {
  clinical: [
    "Uncomplicated UTI / UTI Test & Treat", "Sore Throat (Pharyngitis/Tonsillitis)", "Sinusitis Treatment",
    "Otitis Media Treatment", "Otitis Externa Treatment", "Chest Infection", "Impetigo Treatment",
    "Conjunctivitis Treatment", "Cold Sores Treatment", "Hay Fever (Allergic Rhinitis) Treatment",
    "Acid Reflux Treatment", "Acne Treatment", "Dermatitis & Eczema", "Eczema Flare Management",
    "Scabies Treatment", "Migraine Treatment", "Back Pain Treatment", "Dental Infection – Bridging Treatment",
    "Emergency Contraception Treatment", "Oral Contraception Treatment", "Postnatal Contraception",
    "Period Delay", "Vaginal Thrush Treatment", "Bacterial Vaginosis Treatment", "Chlamydia", "Gonorrhoea",
    "Genital Herpes Treatment", "Genital Warts", "HIV PrEP (Pre-Exposure Prophylaxis)",
    "Erectile Dysfunction Treatment", "Premature Ejaculation", "Benign Prostatic Hyperplasia (BPH)",
    "Hair Loss Treatment", "Facial Hirsutism Treatment", "Menopausal Low Libido – Testosterone Treatment",
    "Weight Loss Treatment", "Smoking Cessation Treatment", "Alcohol Reduction Treatment",
    "Situational Anxiety (Propranolol)", "Sleep Support / Insomnia – Melatonin", "Salbutamol Respiratory Service",
    "Hypertension Treatment & Monitoring", "Cholesterol & Statin Treatment", "Inclisiran Injection",
    "Type 2 Diabetes Monitoring", "Vitamin B12", "Folate Deficiency Treatment",
  ],
  travel: [
    "Travel Risk Assessment", "Malaria Prevention", "Hepatitis A Vaccination", "Hepatitis B Vaccination",
    "Hepatitis A & B Combined Vaccination", "Typhoid Vaccination", "Cholera Vaccination",
    "DTP (Diphtheria, Tetanus & Polio)", "Rabies Vaccination", "Japanese Encephalitis Vaccination",
    "Tick-borne Encephalitis (TBE)", "Meningococcal ACWY Vaccination", "Yellow Fever Vaccination Consultation",
    "Dengue Vaccination Consultation", "Chikungunya Vaccination Consultation", "Hajj Travel Assessment",
    "Altitude Sickness Prevention", "Travellers' Diarrhoea", "Jet Lag Treatment",
  ],
  vaccination: [
    "Flu Vaccine 2026/27 Season", "COVID-19 Vaccination", "Shingles Vaccination", "RSV Vaccination",
    "Pneumococcal Vaccination", "Whooping Cough Vaccination", "Chickenpox Vaccination",
    "Measles (MMR) Vaccination", "HPV Vaccination", "Meningococcal B (MenB) Vaccination",
  ],
};

const slugify = s => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const treatmentCategories = [
  { id: "clinical", label: "Clinical" },
  { id: "travel", label: "Travel" },
  { id: "vaccination", label: "Vaccinations" },
];

export const treatments = Object.entries(raw).flatMap(([category, names]) =>
  names.map(name => ({ id: `${category}-${slugify(name)}`, slug: slugify(name), name, category }))
);
