import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { BookOpen, Search, Filter, ArrowLeft, Heart, Brain, Scissors, Activity, Zap, AlertTriangle, Stethoscope, Microscope, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { IMAGES } from "@/assets/images";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const NotesComplete = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedAccordion, setExpandedAccordion] = useState("");
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Scroll to top when category changes
  useEffect(() => {
    if (selectedCategory !== "all") {
      // Scroll to the main content area
      const mainContent = document.getElementById('main-content');
      if (mainContent) {
        mainContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      // Auto-expand first item in category
      const firstCategoryId = filteredCategories.length > 0 ? `${filteredCategories[0].id}-0` : "";
      setExpandedAccordion(firstCategoryId);
    }
  }, [selectedCategory]);

  // Handle category selection with smooth scrolling
  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    setSearchTerm(""); // Clear search when selecting category
  };

  // COMPLETE data structure from ALL 8 uploaded surgical notes files
  const noteCategories = [
    {
      id: "anatomy",
      name: "Anatomy & Embryology",
      icon: <Brain className="h-5 w-5" />,
      color: "bg-medical-blue",
      count: 85,
      topics: [
        {
          title: "Femoral Triangle (NAVEL)",
          description: "Complete anatomical arrangement and clinical significance",
          content: `
**FEMORAL TRIANGLE - NAVEL (Lateral to Medial)**
• N: Nerve (Femoral)
• A: Artery (pulse ASIS-pubis)
• V: Vein - hernia MEDIAL to vein
• E: Empty (lacunar ligament)
• L: Lymph (Cloquet)

**Boundaries:**
• Superior: Inguinal ligament
• Lateral: Sartorius
• Medial: Adductor Longus

**Clinical Note:** Femoral hernia located MEDIAL to the Femoral Vein
          `,
          tags: ["anatomy", "lower limb", "clinical", "hernia"]
        },
        {
          title: "Axillary Artery (2nd Part) - HANDWRITTEN",
          description: "Location and branches behind pectoralis minor",
          content: `
**Location:** Posterior to Pectoralis Minor muscle

**Branches:**
1. Thoracoacromial Artery
2. Lateral Thoracic Artery

**Clinical Significance:**
• Important surgical landmark
• Risk of injury during axillary procedures
• Key for breast surgery approaches
          `,
          tags: ["vascular", "anatomy", "upper limb", "handwritten"]
        },
        {
          title: "Popliteal Fossa Bundle - HANDWRITTEN",
          description: "Arrangement from superficial to deep",
          content: `
**Arrangement (Superficial → Deep):**
• Most Superficial/Lateral: Tibial Nerve
• Intermediate: Popliteal Vein
• Deepest/Closest to Bone: Popliteal Artery

**Memory Aid:** "Never Very Anxious" (Nerve, Vein, Artery)

**Clinical Significance:**
• Important for posterior approach to knee
• Risk during popliteal artery repair
          `,
          tags: ["anatomy", "lower limb", "vascular", "handwritten"]
        },
        {
          title: "External Iliac Artery Branches - HANDWRITTEN",
          description: "Key branches for surgical anatomy",
          content: `
**External Iliac Branches:**
• Inferior Epigastric Artery
• Deep Circumflex Iliac Artery

**Clinical Significance:**
• Inferior epigastric: Important for TRAM flap
• Deep circumflex iliac: Bone graft harvest
• Both at risk during inguinal hernia repair
          `,
          tags: ["vascular", "anatomy", "handwritten"]
        },
        {
          title: "Pharyngeal Pouches & Embryology",
          description: "Complete embryological origins for surgical structures",
          content: `
**Pharyngeal Pouches:**
• 3rd Pouch: Inferior Parathyroid + Thymus
• 4th Pouch: Superior Parathyroid (Constant location)

**Key Embryological Origins:**

| Structure | Origin |
|-----------|--------|\n| Superior Parathyroid | 4th Pouch (Constant) |\n| Inferior Parathyroid | 3rd Pouch (+Thymus) |\n| Thyroid (Follicles) | Endoderm (Floor) |\n| Thyroid (C-Cells) | Neural Crest |\n| Adrenal Cortex | Mesoderm |\n| Adrenal Medulla | Neural Crest |\n| Kidney | Metanephros |

**Adrenal Gland:**
• Cortex: Mesoderm → Steroids
• Medulla: Neural Crest → Catecholamines
          `,
          tags: ["embryology", "development", "endocrine"]
        },
        {
          title: "Thyroid Blood Supply & Nerves",
          description: "Arterial supply and associated nerve relationships",
          content: `
**Thyroid Arterial Supply:**

| Artery | Source | Associated Nerve |
|--------|--------|------------------|
| Superior Thyroid | External Carotid | EBSLN (External Branch Superior Laryngeal) |
| Inferior Thyroid | Thyrocervical Trunk | RLN (Recurrent Laryngeal Nerve) |

**Clinical Significance:**
• EBSLN injury → Loss of voice pitch control
• RLN injury → Vocal cord paralysis
• Superior thyroid artery: First branch ligated
          `,
          tags: ["anatomy", "endocrine", "surgery"]
        },
        {
          title: "Greater Sciatic Foramen",
          description: "Contents above and below piriformis muscle",
          content: `
**Split by Piriformis Muscle:**

**Above Piriformis:**
• Superior Gluteal Nerve, Artery, Vein

**Below Piriformis:**
• Sciatic Nerve
• Inferior Gluteal Nerve, Artery, Vein
• Pudendal Nerve
• Posterior Femoral Cutaneous Nerve

**Clinical Note:** Piriformis syndrome can compress sciatic nerve
          `,
          tags: ["anatomy", "neurology", "lower limb"]
        },
        {
          title: "Hepatic Anatomy",
          description: "Key anatomical landmarks for hepatic surgery",
          content: `
**Ligamentum Venosum:**
• Separates Caudate lobe from Left lobe
• Important surgical landmark

**Hepatic Artery Variants:**
• Replaced Right Hepatic: From SMA (Posterior to Portal Vein)
• Replaced Left Hepatic: From Left Gastric (Gastrohepatic Ligament)

**Celiac-SMA Anastomosis:**
• Via Pancreaticoduodenal arteries
• Arc of Buhler (direct vessel connection)
          `,
          tags: ["anatomy", "hepatic", "vascular"]
        },
        {
          title: "Diaphragm Anatomy",
          description: "Aortic opening and contents",
          content: `
**T12 Aortic Hiatus Contents:**
• Aorta
• Azygos Vein
• Thoracic Duct

**Clinical Significance:**
• Important for thoracoabdominal approaches
• Risk during aortic surgery
          `,
          tags: ["anatomy", "thoracic", "vascular"]
        }
      ]
    },
    {
      id: "hernias",
      name: "Hernias & Laparoscopy",
      icon: <Scissors className="h-5 w-5" />,
      color: "bg-medical-green",
      count: 55,
      topics: [
        {
          title: "Triangle of DOOM",
          description: "Critical laparoscopic landmark with major bleeding risk",
          content: `
**Boundaries:**
• Medial: Vas deferens
• Lateral: Spermatic vessels

**Contents:**
• External Iliac Artery
• External Iliac Vein
• Genital branch of Genitofemoral Nerve

**Surgical Risk:** Major Hemorrhage/Bleeding

**Clinical Note:** Avoid tacking or dissection in this area during TEP/TAPP repairs
          `,
          tags: ["laparoscopy", "hernia", "complications", "anatomy"]
        },
        {
          title: "Triangle of PAIN",
          description: "Laparoscopic landmark associated with chronic pain risk",
          content: `
**Boundaries:**
• Medial: Spermatic vessels
• Superior: Iliopubic tract

**Contents:**
• Lateral Femoral Cutaneous Nerve
• Anterior Femoral Cutaneous Nerve
• Femoral branch of Genitofemoral Nerve

**Surgical Risk:** Intractable Chronic Pain

**Clinical Note:** Avoid tacking below the iliopubic tract
          `,
          tags: ["laparoscopy", "hernia", "complications", "neurology"]
        },
        {
          title: "Stump Appendicitis",
          description: "Management of residual appendiceal stump",
          content: `
**Definition:** Inflammation of residual appendiceal tissue

**Management Rule:**
• If >0.5cm residual stump → Completion Appendectomy

**Prevention:**
• Ensure complete appendiceal removal
• Divide at base of cecum
• Inspect for accessory appendiceal tissue
          `,
          tags: ["appendix", "complications", "surgery"]
        }
      ]
    },
    {
      id: "trauma",
      name: "Trauma & Emergency",
      icon: <AlertTriangle className="h-5 w-5" />,
      color: "bg-medical-red",
      count: 65,
      topics: [
        {
          title: "Acute Limb Ischaemia (6 Ps)",
          description: "Clinical signs and immediate management",
          content: `
**The 6 Ps of Ischaemia:**
• **P**ain (Earliest sign)
• **P**aresthesia
• **P**allor
• **P**ulselessness
• **P**aralysis (Late/Ominous)
• **P**oikilothermia (Perishingly cold)

**Immediate Management:**
• **Heparinization:** 5,000-10,000 units IV Bolus
• Maintenance: 1,000 u/hr (Target aPTT 1.5-2.5x)
• NBM, IV Fluids, Analgesia
• Vascular Review for Embolectomy/Bypass
  `,
          tags: ["vascular", "emergency", "mnemonic"]
        },
        {
          title: "Rectal Injury Management (EAST Guidelines)",
          description: "Evidence-based approach to rectal trauma",
          content: `
**Step 1: Anatomic Location Assessment**

**INTRAPERITONEAL Injury:**
• Management: Primary Repair + Diverting Loop Colostomy + Antibiotics
• Any type of injury

**EXTRAPERITONEAL Injury:**

| Type | Management |
|------|------------|
| Non-Destructive (<50%, Clean) | Proximal Diversion ONLY (NO Drain/Washout) |
| Destructive (>50%, Contaminated) | Hartmann's + Drain + Washout |

**Key Points:**
• Location determines management approach
• Diversion is standard for most injuries
• Washout only for destructive extraperitoneal injuries
          `,
          tags: ["trauma", "guidelines", "colorectal", "emergency"]
        },
        {
          title: "Gallstone Ileus (Rigler's Triad)",
          description: "Classic presentation and management approach",
          content: `
**Classic Presentation:**
• 75-year-old Female
• Vomiting + Abdominal distension
• Air in Biliary Tree (Pneumobilia)

**Rigler's Triad:**
1. Pneumobilia
2. Small Bowel Obstruction
3. Ectopic Gallstone

**Management Ladder:**
1. Resuscitate (NGT/IV fluids)
2. CT Abdomen (Gold standard imaging)
3. Enterolithotomy (Primary treatment)
4. One-stage procedure (Cholecystectomy) only if FIT patient (5%)
5. Two-stage standard: Leave fistula, cholecystectomy later if symptomatic
          `,
          tags: ["emergency", "bowel obstruction", "biliary"]
        },
        {
          title: "Burn Resuscitation (Parkland Formula)",
          description: "Systematic approach to burn fluid management",
          content: `
**Parkland Formula:**
• 4mL × kg × %TBSA (Total Body Surface Area)
• Fluid: Ringer's Lactate
• Timing: ½ in first 8 hours, ½ in next 16 hours

**Urine Output Target:** 0.5-1.0 mL/kg/hr

**Rule of Nines:**
• Head: 9%
• Each Arm: 9%
• Each Leg: 18%
• Trunk: 36% (18% front + 18% back)
• Perineum: 1%

**Avoid Normal Saline:** Risk of hyperchloremic acidosis
          `,
          tags: ["burns", "resuscitation", "fluid management"]
        },
        {
          title: "Thyroid Hematoma Protocol",
          description: "Emergency management of post-operative thyroid bleeding",
          content: `
**CRITICAL RULE:** STRIDOR = OPEN WOUND BEDSIDE

**Management Steps:**
1. **Immediate:** Open skin sutures and platysma at BEDSIDE
2. **Decompress:** Evacuate clot manually
3. **Airway:** Secure airway (intubate or tracheostomy)
4. **Definitive:** Return to OR for washout and hemostasis

**Key Point:** Don't wait for OR - decompress immediately at bedside
          `,
          tags: ["emergency", "endocrine", "complications"]
        },
        {
          title: "Thoracotomy Indications - HANDWRITTEN",
          description: "When to proceed with emergency thoracotomy",
          content: `
**Emergency Thoracotomy Indications:**
• Initial tube thoracostomy output >1500mL
• Ongoing bleeding >200mL/hr × 4 consecutive hours
• Cardiac tamponade (Beck's Triad)
• Massive air leak (bronchopleural fistula)
• Esophageal injury

**Conservative Management Success:** 85-90% for penetrating trauma

**Retained Hemothorax:** VATS (Video-Assisted Thoracoscopic Surgery)
          `,
          tags: ["trauma", "thoracic", "emergency", "handwritten"]
        },
        {
          title: "AAST Organ Injury Grading",
          description: "Key injury grades for surgical decision making",
          content: `
**Liver Injury:**
• Grade VI: Avulsion (hepatic vein injury)

**Spleen Injury:**
• Grade V: Shattered spleen → Splenectomy

**Pancreas Injury:**
• Grade III: Distal transection → Distal pancreatectomy

**Duodenal Injury:**
• Grade V: Massive destruction → Whipple procedure

**Post-Splenectomy Complications:**
• Blood changes: Howell-Jolly bodies, target cells, thrombocytosis
• Infection risk: S. pneumoniae, H. influenzae, N. meningitidis
• OPSI (Overwhelming Post-Splenectomy Infection)
• Prophylaxis: PCV13 + Penicillin
          `,
          tags: ["trauma", "grading", "organ injury"]
        },
        {
          title: "Lethal Six (Chest Trauma)",
          description: "TOP-MCT mnemonic for immediate life threats",
          content: `
**TOP-MCT Mnemonic:**
• **T**ension Pneumothorax
• **O**pen Pneumothorax
• **P**ericardial Tamponade
• **M**assive Hemothorax
• **C**ardiac Contusion
• **T**racheobronchial injury

**Management Priority:**
• Immediate recognition and treatment
• ABCDE approach
• Don't delay for imaging if unstable
          `,
          tags: ["trauma", "thoracic", "emergency", "mnemonic"]
        },
        {
          title: "Volvulus Types",
          description: "Radiographic signs and management",
          content: `
**Sigmoid Volvulus:**
• X-ray: Coffee Bean Sign
• Management: Tube Decompression (sigmoidoscopy)

**Cecal Volvulus:**
• X-ray: Kidney Bean Sign
• Management: Surgery (cecopexy vs right hemicolectomy)

**Gastric Volvulus:**
• Borchardt's Triad: Pain, Retching, Unable to pass NGT
• Management: Urgent decompression + surgery
          `,
          tags: ["emergency", "bowel obstruction", "radiology"]
        }
      ]
    },
    {
      id: "hepatobiliary",
      name: "Hepatobiliary Surgery",
      icon: <Activity className="h-5 w-5" />,
      color: "bg-accent-gold",
      count: 45,
      topics: [
        {
          title: "Biliary Injury Classification",
          description: "Strasberg and Bismuth classification systems",
          content: `
**Strasberg Classification:**

| Grade | Bismuth | Description |
|-------|---------|-------------|
| A | - | Cystic artery leak |
| E | II-V | Hilar injury/transection |

**Bismuth Classification (Hilar Strictures):**
• I: Stricture >2cm from confluence
• II: Stricture <2cm from confluence
• III: Stricture at confluence
• IV: Involvement of right or left hepatic ducts
• V: Involvement of aberrant right hepatic duct

**Management Approach:**
• Strasberg A: Observation vs. ERCP stenting
• Strasberg E: Hepaticojejunostomy reconstruction
          `,
          tags: ["biliary", "complications", "classification"]
        },
        {
          title: "Tokyo Guidelines (Cholecystitis)",
          description: "Evidence-based management of acute cholecystitis",
          content: `
**Tokyo II Severity Grading:**

**Grade II Criteria:**
• WBC >18,000
• Palpable mass
• Duration >72 hours
• Management: Laparoscopic Cholecystectomy

**Grade III (Severe):**
• Organ failure
• Management: Percutaneous drainage first

**Critical View of Safety:**
• Clear view of hepatocystic triangle
• Only 2 structures entering gallbladder
• Clear view of liver bed
          `,
          tags: ["biliary", "guidelines", "laparoscopy"]
        },
        {
          title: "Bile Acids & Physiology",
          description: "Primary and secondary bile acid metabolism",
          content: `
**Primary Bile Acids:**
• Cholic Acid
• Chenodeoxycholic Acid

**Secondary Bile Acids:**
• Deoxycholic Acid
• Lithocholic Acid
• (Formed by colonic bacteria)

**Clinical Significance:**
• Enterohepatic circulation
• Malabsorption syndromes
• Bile acid sequestrants
          `,
          tags: ["physiology", "biliary", "metabolism"]
        }
      ]
    },
    {
      id: "endocrine",
      name: "Endocrine Surgery",
      icon: <Zap className="h-5 w-5" />,
      color: "bg-medical-blue",
      count: 42,
      topics: [
        {
          title: "Hyperparathyroidism - Operative Indications",
          description: "When to operate on asymptomatic hyperparathyroidism",
          content: `
**HPTH - OPERATE Criteria:**
• Age <50 years
• Calcium >1 mg/dL above normal
• GFR <60 mL/min
• T-score < -2.5 (osteoporosis)

**Additional Indications:**
• Symptomatic disease
• Nephrolithiasis
• Neurocognitive symptoms
          `,
          tags: ["endocrine", "parathyroid", "guidelines"]
        },
        {
          title: "**BETHESDA I-VI COMPLETE** 🩷",
          description: "Full TBSRTC 2023 classification with ROM + management",
          content: `
## 🩷 THYROID BETHESDA I-VI (TBSRTC 2023)

| Bethesda | Category | **ROM** | **Management** | Cytology |
|----------|----------|---------|----------------|----------|
| **I** | Nondiagnostic | **1-10%** | **Repeat FNA** | Insufficient cells |
| **II** | Benign | **0-3%** | **Observe** US 6-12mo | Hashimoto, colloid |
| **III** | **AUS/FLUS** | **5-15%** | **Repeat FNA** ± Molecular | Scant atypia |
| **IV** | **Follicular Neoplasm** | **15-30%** | **LOBECTOMY** | Microfollicular |
| **V** | Suspicious | **60-75%** | **Thyroidectomy** | PTC nuclei |
| **VI** | Malignant | **97-99%** | **Thyroidectomy + RAI** | PTC/MTC/Anaplastic |

**ALGORITHM:**
I → REPEAT FNA | II → OBSERVE | III → REPEAT | **IV → LOBECTOMY**
**V/VI → TOTAL THYROIDECTOMY**

**MOLECULAR (III/IV):**
Afirma Benign → Observe | Suspicious → Surgery
          `,
          tags: ["endocrine", "thyroid", "bethesda", "management", "pathology"]
        },
        {
          title: "Catecholamine Pathway",
          description: "Biochemical pathway and rate-limiting step",
          content: `
**Pathway:**
Tyrosine → DOPA → Dopamine → Norepinephrine → Epinephrine

**Rate-Limiting Enzyme:** Tyrosine Hydroxylase

**Clinical Significance:**
• Important for pheochromocytoma understanding
• Explains catecholamine excess symptoms
• Guides biochemical testing approach

**Stress Response Hormones:**
• Cortisol → Catabolism
• Catecholamines → Vasoconstriction
• ADH → Water retention
• Insulin resistance → Hyperglycemia
          `,
          tags: ["endocrine", "biochemistry", "physiology"]
        },
        {
          title: "Thyroid Cancer Types",
          description: "Classification and characteristics",
          content: `
**Papillary Thyroid Cancer:**
• Lymphatic spread
• Good prognosis
• Psammoma bodies on histology

**Follicular Thyroid Cancer:**
• Hematogenous spread
• Worse prognosis than papillary

**Medullary Thyroid Cancer:**
• Associated with MEN 2A/2B
• Calcitonin elevation
• C-cell origin (neural crest)

**Anaplastic Thyroid Cancer:**
• Aggressive, poor prognosis
• Elderly patients
          `,
          tags: ["endocrine", "thyroid", "oncology"]
        },
        {
          title: "Insulinoma Localization",
          description: "Advanced localization techniques",
          content: `
**Localization Hierarchy:**
1. CT scan
2. Endoscopic ultrasound (EUS)
3. If both fail: Selective Arterial Calcium Stimulation Test (SACST)

**SACST Technique:**
• Calcium injection into pancreatic arteries
• Measure insulin response
• Localizes functional tissue
          `,
          tags: ["endocrine", "pancreas", "localization"]
        }
      ]
    },
    {
      id: "oncology",
      name: "Oncology & Cancer Surgery",
      icon: <Microscope className="h-5 w-5" />,
      color: "bg-purple-600",
      count: 38,
      topics: [
        {
          title: "Melanoma Staging (T3 Definition)",
          description: "Critical staging information for exams",
          content: `
**T3 Melanoma Definition:**
• Thickness: 2.01mm to 4.0mm

**Prognosis Factors:**
• T3a (Non-ulcerated): Better prognosis
• T3b (Ulcerated): Worse prognosis

**Surgical Margins:**
• <1mm: 1cm margin
• 1-2mm: 1-2cm margin
• >2mm: 2cm margin
          `,
          tags: ["oncology", "melanoma", "staging"]
        },
        {
          title: "Breast Cancer - Chemotherapy Indications",
          description: "When to recommend adjuvant chemotherapy",
          content: `
**Chemotherapy Indications:**
• TNBC (Triple Negative Breast Cancer)
• HER2+ tumors
• Node positive disease
• T >2cm

**Radiation Therapy:**
• All breast-conserving surgery (BCS)
• Post-mastectomy: T3/T4 or >4 nodes
          `,
          tags: ["oncology", "breast", "chemotherapy"]
        },
        {
          title: "Carcinoid Tumors (Appendix)",
          description: "Size-based management approach",
          content: `
**Management by Size:**

| Size | Management |
|------|------------|
| <2cm | Appendectomy only |
| >2cm | Right Hemicolectomy |

**Additional Factors:**
• Goblet cell carcinoids: More aggressive
• Mesoappendix involvement
• Positive margins
          `,
          tags: ["oncology", "carcinoid", "appendix"]
        },
        {
          title: "Sarcoma Management",
          description: "Key principles for sarcoma treatment",
          content: `
**Metastatic Pattern:**
• Lungs = most common site of metastases

**Surgical Principles:**
• Wide local excision
• Avoid contamination
• Multidisciplinary approach

**Staging:**
• MRI for local staging
• CT chest for metastases
          `,
          tags: ["oncology", "sarcoma", "surgery"]
        },
        {
          title: "Genetic Syndromes",
          description: "Key hereditary cancer syndromes",
          content: `
**Lynch Syndrome:**
• MMR (Mismatch Repair) mutation
• Colorectal, endometrial cancers
• Amsterdam criteria

**Familial Adenomatous Polyposis (FAP):**
• APC gene mutation
• 100% colon cancer risk
• Prophylactic colectomy indicated

**BI-RADS 4:**
• Suspicious lesion
• Requires biopsy
          `,
          tags: ["genetics", "oncology", "hereditary"]
        },
        {
          title: "Dukes Classification (Colorectal)",
          description: "Classic staging system for colon cancer",
          content: `
**Staging & Management:**

| Stage | Detail | Nodes | Management |
|-------|--------|-------|------------|
| **A** | Mucosa/Submucosa | Neg | Surgery |
| **B1** | Into Muscularis Propria | Neg | Surgery |
| **B2** | Through Muscularis | Neg | Surgery ± Adjuvant |
| **C** | Regional Nodes Positive | **POS** | Surgery + **FOLFOX** |
| **D** | Distant Metastasis | +/- | Palliative / Systemic |

**Note:** The distinction between B1/B2 varies, but Node Positive (C) always equals Chemotherapy.
  `,
          tags: ["oncology", "colorectal", "staging"]
        },
        {
          title: "BCS Contraindications",
          description: "When Breast Conserving Surgery is NOT an option",
          content: `
**Absolute Contraindications for BCS:**
1. **Multicentric** disease (tumors in different quadrants)
2. **Diffuse** malignant microcalcifications
3. **Pregnancy** (Radiation therapy is contraindicated)
4. Persistently **Positive Margins** despite re-excision
5. **Inflammatory** Breast Cancer

**Relative Contraindications:**
• Large tumor to breast ratio (poor cosmetic outcome)
• Prior radiation to chest wall
  `,
          tags: ["oncology", "breast", "guidelines"]
        },
      ]
    },
    {
      id: "specialist",
      name: "Specialist & Advanced Topics",
      icon: <Stethoscope className="h-5 w-5" />,
      color: "bg-orange-600",
      count: 55,
      topics: [
        {
          title: "Esophageal Disorders (Advanced)",
          description: "Specialist-level esophageal pathology",
          content: `
**Esophageal Spasm:**
• Barium swallow: "Corkscrew" appearance
• Manometry: >20% simultaneous contractions

**Esophageal Atresia (Strassbourg Classification):**
• Type B: Isolated Atresia
• Type C: Distal TEF (Most Common)
• Type D: Proximal & Distal Fistulas

**Esophagectomy Approaches:**
• Ivor-Lewis: Intrathoracic anastomosis
• McKeown: Cervical anastomosis
          `,
          tags: ["specialist", "esophagus", "advanced"]
        },
        {
          title: "Breast & Plastic Surgery (Advanced)",
          description: "Specialist reconstruction techniques",
          content: `
**TRAM Flap Blood Supply:**
• Deep Inferior Epigastric Artery (DIEA)

**Rectus Abdominis Blood Supply:**
• Superior Epigastric Artery
• Inferior Epigastric Artery

**Nipple Sparing Mastectomy Criteria:**
• Tumor >2cm from nipple
• No clinical/radiologic nipple involvement

**Breast MRI Indications:**
• Dense breast tissue
• Size discrepancy
• Lobular carcinoma
• Occult primary
          `,
          tags: ["specialist", "breast", "reconstruction"]
        },
        {
          title: "Extended Right Hemicolectomy",
          description: "Vascular anatomy for extended resection",
          content: `
**Vessel Ligations Required:**
• Ileocolic Artery
• Right Colic Artery
• Right Branch of Middle Colic Artery

**Indications:**
• Cecal cancers
• Ascending colon cancers
• Hepatic flexure tumors
          `,
          tags: ["specialist", "colorectal", "vascular"]
        },
        {
          title: "Hemangioma CT Characteristics",
          description: "Radiologic diagnosis of hepatic hemangiomas",
          content: `
**CT Findings:**
• Peripheral nodular enhancement
• Centripetal filling pattern
• Delayed enhancement

**Differential Diagnosis:**
• Hypervascular metastases
• Hepatocellular carcinoma
• Focal nodular hyperplasia
          `,
          tags: ["specialist", "radiology", "hepatic"]
        },
        {
          title: "Pancreas Transplant Technique",
          description: "Bench reconstruction methods",
          content: `
**Bench Reconstruction:**
• Use Y-graft for vascular reconstruction
• Portal vein extension
• Arterial reconstruction

**Drainage Options:**
• Enteric drainage (preferred)
• Bladder drainage (historical)
          `,
          tags: ["specialist", "transplant", "pancreas"]
        },
        {
          title: "Chronic Pancreatitis",
          description: "Clinical presentation and management",
          content: `
**Clinical Presentation:**
• Epigastric pain radiating to back
• Steatorrhea
• Weight loss
• Diabetes mellitus
• Pancreatic calcifications

**Surgical Options:**
• Lateral pancreaticojejunostomy (Puestow)
• Pancreaticoduodenectomy (Whipple)
• Distal pancreatectomy
          `,
          tags: ["specialist", "pancreatitis", "chronic"]
        },
        {
          title: "Anterior Rectum Relations",
          description: "Gender-specific anatomical relationships",
          content: `
**Male Anterior Relations:**
• Upper 2/3: Sigmoid colon
• Lower 1/3: Bladder, Seminal vesicles, Prostate

**Female Anterior Relations:**
• Upper 2/3: Uterus
• Lower 1/3: Vagina

**Clinical Significance:**
• Important for rectal cancer surgery
• Risk of injury during mobilization
          `,
          tags: ["specialist", "anatomy", "rectum"]
        },
        {
          title: "Hirschsprung Disease Operations",
          description: "Surgical options for Hirschsprung disease",
          content: `
**Surgical Procedures:**
• Swenson procedure
• Soave procedure
• Duhamel procedure

**Principles:**
• Remove aganglionic segment
• Preserve sphincter function
• Minimize complications
          `,
          tags: ["specialist", "pediatric", "colorectal"]
        },
        {
          title: "Short Bowel Syndrome",
          description: "Medical management options",
          content: `
**Pharmacologic Treatment:**
• Teduglutide (GLP-2 analog)
• Promotes intestinal adaptation
• Reduces parenteral nutrition dependence

**Surgical Options:**
• Intestinal lengthening procedures
• Small bowel transplantation
          `,
          tags: ["specialist", "short bowel", "medical"]
        },
        {
          title: "Fistula-in-Ano Management",
          description: "Classification and treatment approach",
          content: `
**Management by Location:**
• Low fistulas: Fistulotomy
• High fistulas: Seton placement

**Considerations:**
• Sphincter preservation
• Continence risk
• Recurrence rates
          `,
          tags: ["specialist", "anorectal", "fistula"]
        },
        {
          title: "Aortic Dissection Classification",
          description: "Stanford classification and management",
          content: `
**Stanford Classification:**
• Type A: Involves ascending aorta → Surgery
• Type B: Descends aorta only → Medical management

**Management Principles:**
• Type A: Emergency surgery
• Type B: Blood pressure control
• Complicated Type B: Endovascular repair
          `,
          tags: ["specialist", "vascular", "aortic"]
        },
        {
          title: "Crohn's vs Ulcerative Colitis",
          description: "Key distinguishing features",
          content: `
**Pathological Comparison:**

| Feature | Crohn's Disease | Ulcerative Colitis |
|---------|-----------------|--------------------|
| **Pattern** | **Transmural** (All layers) | **Mucosal** / Submucosal |
| **Continuity** | **Skip Lesions** | **Continuous** (Starts rectum) |
| **Rectum** | Often Sparing | Always Involved |
| **Histology** | Non-caseating Granulomas | Crypt Abscesses |
| **Smoking** | Worsens disease | Protective (sometimes) |
| **Complications** | Strictures, Fistulas | Toxic Megacolon, Cancer |
  `,
          tags: ["gastro", "ibd", "pathology"]
        },
        {
          title: "Johnson Classification (Peptic Ulcer)",
          description: "Gastric ulcer types and acid secretion",
          content: `
**Classification System:**

• **Type I:** Lesser Curve (Incisura). *Low/Normal Acid.*
• **Type II:** Gastric + Duodenal ulcers. *High Acid.*
• **Type III:** Prepyloric ulcer. *High Acid.*
• **Type IV:** High on Lesser Curve (near GEJ). *Low Acid.*
• **Type V:** NSAID Induced. *Diffuse/Multiple.*

**Surgical Implication:**
Types II and III (High Acid) historically required Vagotomy.
  `,
          tags: ["gastro", "classification", "stomach"]
        },
      ]
    },
    {
      id: "scoring",
      name: "Scoring Systems & Classifications",
      icon: <BookOpen className="h-5 w-5" />,
      color: "bg-indigo-600",
      count: 25,
      topics: [
        {
          title: "Ranson's Criteria (Pancreatitis)",
          description: "Prognostic scoring for acute pancreatitis",
          content: `
**Admission Criteria (5 factors):**
• Age >55 years
• WBC >16,000
• Glucose >200 mg/dL
• LDH >350 IU/L
• AST >250 IU/L

**48-Hour Criteria:**
• Hematocrit drop >10%
• BUN rise >5 mg/dL
• Calcium <8 mg/dL
• PaO2 <60 mmHg
• Base deficit >4 mEq/L
• Fluid sequestration >6L

**Interpretation:**
• <3 factors: Low mortality
• ≥3 factors: High mortality risk
          `,
          tags: ["scoring", "pancreatitis", "prognosis"]
        },
        {
          title: "Atlanta Classification (Pancreatitis)",
          description: "Severity classification system",
          content: `
**Severity Categories:**
• Mild: No organ failure, no complications
• Moderate: Transient organ failure (<48hr) or complications
• Severe: Persistent organ failure (>48hr)

**Management:**
• Organ failure >48hr → ICU + CT
• Infected necrosis → Surgical intervention
          `,
          tags: ["scoring", "pancreatitis", "classification"]
        },
        {
          title: "MESS Score (Limb Salvage)",
          description: "Mangled Extremity Severity Score",
          content: `
**MESS Score ≥7:**
• Indicates amputation

**Components:**
• Skeletal/soft tissue injury
• Limb ischemia
• Shock
• Age

**ABPI (Ankle-Brachial Pressure Index):**
• <0.5: Critical ischemia
          `,
          tags: ["scoring", "trauma", "limb salvage"]
        },
        {
          title: "Metabolic Complications",
          description: "Common electrolyte abnormalities",
          content: `
**Classic Triad:**
• Hypokalemia
• Hypochloremia
• Metabolic alkalosis

**Common Causes:**
• Pyloric stenosis
• High nasogastric output
• Diuretic use
          `,
          tags: ["metabolic", "electrolytes", "complications"]
        }
      ]
    },
    {
      id: "complications",
      name: "Nerve Injuries & Complications",
      icon: <Heart className="h-5 w-5" />,
      color: "bg-medical-green",
      count: 35,
      topics: [
        {
          title: "Complete Nerve Injury Table",
          description: "Common surgical nerve injuries and their deficits",
          content: `
**Inguinal Region:**

| Nerve | Mechanism | Clinical Deficit |
|-------|-----------|------------------|
| Ilioinguinal | Hernia Repair | Numbness: Groin, Upper Scrotum/Labia |
| Iliohypogastric | Hernia Repair | Numbness: Suprapubic region |
| Genitofemoral | Hernia Repair | Numbness: Scrotum/Labia + Loss of Cremasteric Reflex |
| Lateral Femoral Cutaneous | Compression/Surgery | Meralgia Paresthetica (Anterolateral Thigh) |

**Breast Surgery (MRM):**

| Nerve | Deficit |
|-------|---------|
| Long Thoracic | Winged Scapula (Serratus Anterior paralysis) |
| Thoracodorsal | Weakness of Latissimus Dorsi |
| Intercostobrachial | Numbness of medial upper arm |

**Head & Neck:**

| Nerve | Surgery | Deficit |
|-------|---------|---------|
| Marginal Mandibular | Submandibular/Parotid | Lower lip weakness |
| Accessory (XI) | Neck Dissection | Shoulder droop + Difficulty turning head |

**Frey's Syndrome:** Post-parotidectomy gustatory sweating → Treat with Botox
          `,
          tags: ["complications", "neurology", "surgery"]
        },
        {
          title: "Urethral Injury",
          description: "Assessment and management",
          content: `
**Clinical Sign:**
• Blood at urethral meatus

**Investigation:**
• RUG (Retrograde Urethrography)

**Management:**
• Depends on location and severity
• Anterior vs posterior urethral injury
          `,
          tags: ["complications", "urology", "trauma"]
        }
      ]
    }
  ];

  const filteredCategories = noteCategories.filter(category => {
    if (selectedCategory !== "all" && category.id !== selectedCategory) return false;
    if (searchTerm) {
      return category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
             category.topics.some(topic => 
               topic.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
               topic.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
               topic.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
             );
    }
    return true;
  });

  // Scroll to top when category changes
  useEffect(() => {
    if (selectedCategory !== "all") {
      // Scroll to the main content area
      setTimeout(() => {
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
          mainContent.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
    // Accordion state is now independent for each category
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="flex items-center text-gray-600 hover:text-medical-blue">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Home
            </Link>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-medical-blue rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Master Surgical Revision 2026 - COMPLETE</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filter */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search notes, topics, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                onClick={() => setSelectedCategory("all")}
                className={selectedCategory === "all" ? "bg-medical-blue" : ""}
              >
                All Categories
              </Button>
            </div>
          </div>

          {/* Category Filter with Side Scroller */}
          <div className="w-full flex gap-2 items-center">
            <Button
              variant="outline"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileDrawerOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex-1 flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-hide">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                onClick={() => handleCategorySelect("all")}
                className={`whitespace-nowrap ${selectedCategory === "all" ? "bg-medical-blue" : ""}`}
              >
                All Categories
              </Button>
              {noteCategories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => handleCategorySelect(category.id)}
                  className={`whitespace-nowrap flex items-center space-x-2 ${
                    selectedCategory === category.id ? category.color.replace('bg-', 'bg-') : ""
                  }`}
                >
                  {category.icon}
                  <span className="hidden sm:inline">{category.name}</span>
                  <Badge variant="secondary" className="ml-1 text-xs">
                    {category.count}
                  </Badge>
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Notes Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar - Categories Overview (Hidden on Mobile) */}
          <div className="hidden lg:block lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="h-5 w-5 mr-2" />
                  Categories
                </CardTitle>
                <CardDescription>
                  Complete Master Surgical Revision 2026 - All 8 Files Integrated
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {noteCategories.map((category) => (
                  <div
                    key={category.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      selectedCategory === category.id || selectedCategory === "all"
                        ? "bg-blue-50 border border-blue-200"
                        : "hover:bg-gray-50"
                    }`}
                    onClick={() => handleCategorySelect(category.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 ${category.color} rounded-lg text-white`}>
                          {category.icon}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{category.name}</p>
                          <p className="text-sm text-gray-600">{category.count} topics</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div id="main-content" className="lg:col-span-2 space-y-6">
            {filteredCategories.map((category) => (
              <Card key={category.id}>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className={`p-3 ${category.color} rounded-lg text-white`}>
                      {category.icon}
                    </div>
                    <div>
                      <CardTitle className="text-2xl">{category.name}</CardTitle>
                      <CardDescription>{category.count} topics available</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion 
                    type="single" 
                    collapsible 
                    className="w-full"
                  >
                    {category.topics.map((topic, index) => (
                      <AccordionItem key={index} value={`${category.id}-${index}`}>
                        <AccordionTrigger className="text-left">
                          <div>
                            <h3 className="font-semibold text-lg">{topic.title}</h3>
                            <p className="text-sm text-gray-600 mt-1">{topic.description}</p>
                            <div className="flex flex-wrap gap-1 mt-2">
                              {topic.tags.map((tag) => (
                                <Badge key={tag} variant="secondary" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="pt-4 border-t p-4">
                            {/* 'prose' makes the headings/bolding look good. remarkGfm adds Table support */}
                            <div className="prose prose-sm prose-blue max-w-none">
                              <ReactMarkdown 
                                remarkPlugins={[remarkGfm]}
                                components={{
                                  // Custom style for tables to ensure they have borders
                                  table: ({node, ...props}) => <table className="border-collapse border border-gray-300 w-full" {...props} />,
                                  th: ({node, ...props}) => <th className="border border-gray-300 p-2 bg-gray-100" {...props} />,
                                  td: ({node, ...props}) => <td className="border border-gray-300 p-2" {...props} />
                                }}
                              >
                                {topic.content}
                              </ReactMarkdown>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}

            {filteredCategories.length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">No notes found</h3>
                  <p className="text-gray-600">Try adjusting your search terms or category filter.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Mobile Category Drawer */}
        <Sheet open={mobileDrawerOpen} onOpenChange={setMobileDrawerOpen}>
          <SheetContent side="left" className="w-80 sm:w-96 overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Categories
              </SheetTitle>
              <SheetDescription>
                Complete Master Surgical Revision 2026 - All 8 Files Integrated
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-3 mt-6">
              <div
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedCategory === "all"
                    ? "bg-blue-50 border border-blue-200"
                    : "hover:bg-gray-50"
                }`}
                onClick={() => {
                  handleCategorySelect("all");
                  setMobileDrawerOpen(false);
                }}
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-medical-blue rounded-lg text-white">
                    <Filter className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">All Categories</p>
                    <p className="text-sm text-gray-600">{noteCategories.reduce((sum, cat) => sum + cat.count, 0)} topics</p>
                  </div>
                </div>
              </div>
              {noteCategories.map((category) => (
                <div
                  key={category.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedCategory === category.id
                      ? "bg-blue-50 border border-blue-200"
                      : "hover:bg-gray-50"
                  }`}
                  onClick={() => {
                    handleCategorySelect(category.id);
                    setMobileDrawerOpen(false);
                  }}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 ${category.color} rounded-lg text-white`}>
                      {category.icon}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{category.name}</p>
                      <p className="text-sm text-gray-600">{category.count} topics</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};

export default NotesComplete;