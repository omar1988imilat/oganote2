import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BookOpen, Search, Filter, ArrowLeft, Heart, Brain, Scissors, Activity, Zap, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { IMAGES } from "@/assets/images";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const Notes = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedAccordion, setExpandedAccordion] = useState("");
  const location = useLocation();

  // Handle deep linking from search
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchParam = params.get("search");
    const categoryParam = params.get("category");

    if (searchParam) {
      setSearchTerm(searchParam);
    }
    
    if (categoryParam) {
      // Find matching category ID
      const matchingCategory = noteCategories.find(c => 
        c.id.toLowerCase() === categoryParam.toLowerCase() || 
        c.id.toLowerCase().includes(categoryParam.toLowerCase())
      );
      if (matchingCategory) {
        setSelectedCategory(matchingCategory.id);
        
        // If there's a search param, try to expand the matching topic
        if (searchParam) {
          const searchLower = searchParam.toLowerCase().trim();
          const topicIndex = matchingCategory.topics.findIndex(t => {
            const titleLower = t.title.toLowerCase().trim();
            return titleLower === searchLower || 
                   titleLower.includes(searchLower) || 
                   searchLower.includes(titleLower);
          });

          if (topicIndex !== -1) {
            setExpandedAccordion(`${matchingCategory.id}-${topicIndex}`);
            
            // Scroll to the item after a short delay to allow rendering
            setTimeout(() => {
              const element = document.querySelector(`[data-value="${matchingCategory.id}-${topicIndex}"]`) || 
                              document.querySelector(`[value="${matchingCategory.id}-${topicIndex}"]`);
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }, 500);
          }
        }
      }
    }
  }, [location.search]);

  // Comprehensive data structure from uploaded surgical notes
  const noteCategories = [
    {
      id: "anatomy",
      name: "Anatomy & Embryology",
      icon: <Brain className="h-5 w-5" />,
      color: "bg-medical-blue",
      count: 65,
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
          title: "Axillary Artery (2nd Part)",
          description: "Location and branches behind pectoralis minor",
          content: `
**Location:** Posterior to Pectoralis Minor muscle

**Branches:**
1. Thoracoacromial Artery
2. Lateral Thoracic Artery

**Clinical Significance:**
• Important surgical landmark
• Risk of injury during axillary procedures
          `,
          tags: ["vascular", "anatomy", "upper limb"]
        },
        {
          title: "Popliteal Fossa Bundle",
          description: "Arrangement from superficial to deep",
          content: `
**Arrangement (Superficial → Deep):**
• Most Superficial/Lateral: Tibial Nerve
• Intermediate: Popliteal Vein
• Deepest/Closest to Bone: Popliteal Artery

**Memory Aid:** "Never Very Anxious" (Nerve, Vein, Artery)
          `,
          tags: ["anatomy", "lower limb", "vascular"]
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
|-----------|--------|
| Superior Parathyroid | 4th Pouch (Constant) |
| Inferior Parathyroid | 3rd Pouch (+Thymus) |
| Thyroid (Follicles) | Endoderm (Floor) |
| Thyroid (C-Cells) | Neural Crest |
| Adrenal Cortex | Mesoderm |
| Adrenal Medulla | Neural Crest |
| Kidney | Metanephros |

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
        }
      ]
    },
    {
      id: "hernias",
      name: "Hernias & Laparoscopy",
      icon: <Scissors className="h-5 w-5" />,
      color: "bg-medical-green",
      count: 45,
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
      count: 38,
      topics: [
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
          title: "Thoracotomy Indications",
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
          tags: ["trauma", "thoracic", "emergency"]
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

**Post-Splenectomy Complications:**
• Blood changes: Howell-Jolly bodies, target cells, thrombocytosis
• Infection risk: S. pneumoniae, H. influenzae, N. meningitidis
          `,
          tags: ["trauma", "grading", "organ injury"]
        }
      ]
    },
    {
      id: "hepatobiliary",
      name: "Hepatobiliary Surgery",
      icon: <Activity className="h-5 w-5" />,
      color: "bg-accent-gold",
      count: 32,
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

**Management Approach:**
• Strasberg A: Observation vs. ERCP stenting
• Strasberg E: Hepaticojejunostomy reconstruction

**Bismuth Classification (Hilar Strictures):**
• I: Stricture >2cm from confluence
• II: Stricture <2cm from confluence
• III: Stricture at confluence
• IV: Involvement of right or left hepatic ducts
• V: Involvement of aberrant right hepatic duct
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
          title: "Liver Anatomy",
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
        }
      ]
    },
    {
      id: "endocrine",
      name: "Endocrine Surgery",
      icon: <Zap className="h-5 w-5" />,
      color: "bg-medical-blue",
      count: 28,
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
          title: "Thyroid Bethesda Classification",
          description: "Cytology reporting system and management",
          content: `
**Bethesda Categories:**

| Category | Risk | Management |
|----------|------|------------|
| III (AUS/FLUS) | 5-15% | Repeat FNA |
| IV (Follicular) | 15-30% | Lobectomy |
| V/VI (Malignant) | 60-99% | Thyroidectomy |

**Key Points:**
• AUS/FLUS: Atypia of Undetermined Significance
• Molecular testing may help refine risk
          `,
          tags: ["endocrine", "thyroid", "pathology"]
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
        }
      ]
    },
    {
      id: "complications",
      name: "Nerve Injuries & Complications",
      icon: <Heart className="h-5 w-5" />,
      color: "bg-medical-green",
      count: 25,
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

**Frey's Syndrome:** Post-parotidectomy → Treat with Botox
          `,
          tags: ["complications", "neurology", "surgery"]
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
          tags: ["oncology", "thyroid", "endocrine"]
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
              <h1 className="text-xl font-bold text-gray-900">Master Surgical Revision 2026</h1>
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

          {/* Category Filter Tabs */}
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-7">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="anatomy">Anatomy</TabsTrigger>
              <TabsTrigger value="hernias">Hernias</TabsTrigger>
              <TabsTrigger value="trauma">Trauma</TabsTrigger>
              <TabsTrigger value="hepatobiliary">Hepatobiliary</TabsTrigger>
              <TabsTrigger value="endocrine">Endocrine</TabsTrigger>
              <TabsTrigger value="complications">Complications</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Notes Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar - Categories Overview */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Filter className="h-5 w-5 mr-2" />
                  Categories
                </CardTitle>
                <CardDescription>
                  Master Surgical Revision 2026 - Complete Database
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
                    onClick={() => setSelectedCategory(category.id)}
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
          <div className="lg:col-span-2 space-y-6">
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
                  <Accordion type="single" collapsible className="w-full" value={expandedAccordion} onValueChange={setExpandedAccordion}>
                    {category.topics.map((topic, index) => (
                      <AccordionItem 
                        key={index} 
                        value={`${category.id}-${index}`}
                        data-value={`${category.id}-${index}`}
                      >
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
      </div>
    </div>
  );
};

export default Notes;