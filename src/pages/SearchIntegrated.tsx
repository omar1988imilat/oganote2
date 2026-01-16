import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ArrowLeft, BookOpen, Filter } from "lucide-react";
import { Link } from "react-router-dom";

import { useNavigate } from "react-router-dom";

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const navigate = useNavigate();

  // Comprehensive search data from uploaded surgical notes
  const searchableContent = [
    {
      title: "Femoral Triangle (NAVEL)",
      category: "Anatomy",
      content: "N: Nerve (Femoral), A: Artery (pulse ASIS-pubis), V: Vein - hernia MEDIAL, E: Empty (lacunar lig), L: Lymph (Cloquet)",
      tags: ["anatomy", "lower limb", "clinical", "hernia"],
      type: "anatomy"
    },
    {
      title: "Triangle of DOOM",
      category: "Hernias",
      content: "Bounds: Vas (Med), Spermatic Vess (Lat). Contents: Ext Iliac A/V, Genital br Genitofemoral. Risk: Major Bleeding",
      tags: ["laparoscopy", "hernia", "complications", "anatomy"],
      type: "procedure"
    },
    {
      title: "Triangle of PAIN",
      category: "Hernias",
      content: "Bounds: Spermatic Vess (Med), Iliopubic tract (Sup). Contents: Lat Fem Cut N, Femoral br Genitofemoral. Risk: Chronic Pain",
      tags: ["laparoscopy", "hernia", "complications", "neurology"],
      type: "procedure"
    },
    {
      title: "Axillary Artery (2nd Part)",
      category: "Anatomy",
      content: "Location: Posterior to Pectoralis Minor. Branches: 1. Thoracoacromial, 2. Lateral Thoracic",
      tags: ["vascular", "anatomy", "upper limb"],
      type: "anatomy"
    },
    {
      title: "Popliteal Fossa Bundle",
      category: "Anatomy",
      content: "Arrangement (Superficial→Deep): Tibial Nerve → Popliteal Vein → Popliteal Artery",
      tags: ["anatomy", "lower limb", "vascular"],
      type: "anatomy"
    },
    {
      title: "Pharyngeal Pouches",
      category: "Embryology",
      content: "3rd Pouch: Inf Parathyroid + Thymus. 4th Pouch: Sup Parathyroid (Constant)",
      tags: ["embryology", "endocrine", "development"],
      type: "embryology"
    },
    {
      title: "Adrenal Gland Origins",
      category: "Embryology",
      content: "Cortex: Mesoderm → Steroids. Medulla: Neural Crest → Catecholamines",
      tags: ["embryology", "endocrine", "development"],
      type: "embryology"
    },
    {
      title: "Thyroid Blood Supply",
      category: "Anatomy",
      content: "Sup Thyroid: Ext Carotid + EBSLN. Inf Thyroid: Thyrocervical + RLN",
      tags: ["anatomy", "endocrine", "surgery"],
      type: "anatomy"
    },
    {
      title: "Rectal Injury (EAST Guidelines)",
      category: "Trauma",
      content: "INTRAPERITONEAL: Repair + Colostomy. EXTRAPERITONEAL: Non-destructive = Diversion only. Destructive = Hartmann's + Drain",
      tags: ["trauma", "guidelines", "colorectal", "emergency"],
      type: "procedure"
    },
    {
      title: "Gallstone Ileus (Rigler's Triad)",
      category: "Emergency",
      content: "75F + Vomiting + Pneumobilia. Triad: 1. Pneumobilia 2. SBO 3. Stone. Mgmt: Resuscitate → CT → Enterolithotomy",
      tags: ["emergency", "bowel obstruction", "biliary"],
      type: "procedure"
    },
    {
      title: "Burn Resuscitation (Parkland)",
      category: "Trauma",
      content: "Formula: 4mL × kg × %TBSA (RL). ½ in 8h. Target: 0.5-1.0 ml/kg/hr urine",
      tags: ["burns", "resuscitation", "fluid management"],
      type: "procedure"
    },
    {
      title: "Thyroid Hematoma Protocol",
      category: "Emergency",
      content: "STRIDOR = OPEN WOUND BEDSIDE. Steps: Open → Decompress → Airway → OR",
      tags: ["emergency", "endocrine", "complications"],
      type: "procedure"
    },
    {
      title: "Thoracotomy Indications",
      category: "Trauma",
      content: "Initial >1500mL OR >200mL/hr × 4hrs. Also: Tamponade, massive air leak, esophageal injury",
      tags: ["trauma", "thoracic", "emergency"],
      type: "procedure"
    },
    {
      title: "Biliary Injury Classification",
      category: "Hepatobiliary",
      content: "Strasberg A: Cystic leak. Strasberg E: Hilar transection. Bismuth I: >2cm from confluence",
      tags: ["biliary", "complications", "classification"],
      type: "classification"
    },
    {
      title: "Tokyo Guidelines (Cholecystitis)",
      category: "Hepatobiliary",
      content: "Gr II (WBC>18k/Mass/>72h): Lap Chole. Gr III (Organ Failure): Perc Drain",
      tags: ["biliary", "guidelines", "laparoscopy"],
      type: "guideline"
    },
    {
      title: "Hyperparathyroidism Surgery",
      category: "Endocrine",
      content: "Operate if: Age <50, Ca >1 mg/dL above normal, GFR <60, T-score <-2.5",
      tags: ["endocrine", "parathyroid", "guidelines"],
      type: "guideline"
    },
    {
      title: "Thyroid Bethesda Classification",
      category: "Endocrine",
      content: "III (AUS/FLUS): 5-15% risk, Repeat FNA. IV (Follicular): 15-30%, Lobectomy. V/VI: 60-99%, Thyroidectomy",
      tags: ["endocrine", "thyroid", "pathology"],
      type: "classification"
    },
    {
      title: "Catecholamine Pathway",
      category: "Physiology",
      content: "Tyrosine → DOPA → Dopamine → NE → Epi. Rate-limiting: Tyrosine Hydroxylase",
      tags: ["endocrine", "biochemistry", "physiology"],
      type: "physiology"
    },
    {
      title: "Nerve Injuries - Inguinal",
      category: "Complications",
      content: "Ilioinguinal: Groin/thigh numb. Genitofemoral: Scrotum/labia numb + No cremasteric. Lat Fem Cut: Meralgia paresthetica",
      tags: ["complications", "neurology", "surgery"],
      type: "complication"
    },
    {
      title: "Nerve Injuries - Breast Surgery",
      category: "Complications",
      content: "Long Thoracic: Winged scapula. Thoracodorsal: Weak latissimus. Intercostobrachial: Medial arm numb",
      tags: ["complications", "neurology", "breast surgery"],
      type: "complication"
    },
    {
      title: "Nerve Injuries - Head & Neck",
      category: "Complications",
      content: "Marginal Mandibular: Lower lip weakness. Accessory (XI): Shoulder droop + difficulty turning head",
      tags: ["complications", "neurology", "head neck"],
      type: "complication"
    },
    {
      title: "Stump Appendicitis",
      category: "Complications",
      content: ">0.5cm residual → Completion Appendectomy",
      tags: ["appendix", "complications", "surgery"],
      type: "complication"
    },
    {
      title: "AAST Organ Injury Grading",
      category: "Trauma",
      content: "Liver VI: Avulsion. Spleen V: Shattered → Splenectomy. Pancreas III: Distal transection → Distal pancreatectomy",
      tags: ["trauma", "grading", "organ injury"],
      type: "classification"
    },
    {
      title: "Post-Splenectomy Changes",
      category: "Complications",
      content: "Blood: Howell-Jolly bodies, targets, platelets↑. Infection risk: S. pneumo, H. flu, N. menin",
      tags: ["complications", "spleen", "infection"],
      type: "complication"
    },
    {
      title: "Greater Sciatic Foramen",
      category: "Anatomy",
      content: "Above Piriformis: Sup Gluteal NAV. Below: Sciatic, Inf Gluteal NAV, Pudendal, Post Fem Cut N",
      tags: ["anatomy", "neurology", "lower limb"],
      type: "anatomy"
    },
    {
      title: "Melanoma Staging (T3 Definition)",
      category: "Oncology",
      content: "T3: 2.01-4.0mm. T3a: Non-ulcerated. T3b: Ulcerated. Margins: <1mm: 1cm, 1-2mm: 1-2cm, >2mm: 2cm",
      tags: ["oncology", "melanoma", "staging"],
      type: "classification"
    },
    {
      title: "Breast Cancer - Chemotherapy",
      category: "Oncology",
      content: "Indications: TNBC, HER2+, Node+, T>2cm. Radiation: All BCS, Post-mastectomy if T3/T4 or >4 nodes",
      tags: ["oncology", "breast", "chemotherapy"],
      type: "guideline"
    },
    {
      title: "Carcinoid Tumors (Appendix)",
      category: "Oncology",
      content: "Mgmt: <2cm Appendectomy, >2cm Right Hemicolectomy. Goblet cell type more aggressive",
      tags: ["oncology", "carcinoid", "appendix"],
      type: "guideline"
    },
    {
      title: "Breast Reconstruction (TRAM)",
      category: "Plastic Surgery",
      content: "TRAM Flap supply: Deep Inferior Epigastric Artery. Nipple sparing: >2cm from nipple",
      tags: ["breast", "reconstruction", "plastic surgery"],
      type: "procedure"
    },
    {
      title: "Thyroid Cancer Types",
      category: "Oncology",
      content: "Papillary: Lymphatic, Psammoma bodies. Follicular: Hematogenous. Medullary: MEN 2A/2B, C-cell",
      tags: ["oncology", "thyroid", "endocrine"],
      type: "classification"
    },
    {
      title: "Melanoma Staging (T3 Definition)",
      category: "Oncology",
      content: "T3: 2.01-4.0mm. T3a: Non-ulcerated. T3b: Ulcerated. Margins: <1mm: 1cm, 1-2mm: 1-2cm, >2mm: 2cm",
      tags: ["oncology", "melanoma", "staging"],
      type: "classification"
    },
    {
      title: "Breast Cancer - Chemotherapy",
      category: "Oncology",
      content: "Indications: TNBC, HER2+, Node+, T>2cm. Radiation: All BCS, Post-mastectomy if T3/T4 or >4 nodes",
      tags: ["oncology", "breast", "chemotherapy"],
      type: "guideline"
    },
    {
      title: "Carcinoid Tumors (Appendix)",
      category: "Oncology",
      content: "Mgmt: <2cm Appendectomy, >2cm Right Hemicolectomy. Goblet cell type more aggressive",
      tags: ["oncology", "carcinoid", "appendix"],
      type: "guideline"
    },
    {
      title: "Breast Reconstruction (TRAM)",
      category: "Plastic Surgery",
      content: "TRAM Flap supply: Deep Inferior Epigastric Artery. Nipple sparing: >2cm from nipple",
      tags: ["breast", "reconstruction", "plastic surgery"],
      type: "procedure"
    },
    {
      title: "Thyroid Cancer Types",
      category: "Oncology",
      content: "Papillary: Lymphatic, Psammoma bodies. Follicular: Hematogenous. Medullary: MEN 2A/2B, C-cell",
      tags: ["oncology", "thyroid", "endocrine"],
      type: "classification"
    },
    {
      title: "Celiac-SMA Anastomosis",
      category: "Vascular",
      content: "Indication: 2/3 Vessel Disease. Approaches: Antegrade (Supraceliac) vs Retrograde (Iliac). Arc of Buhler collateral",
      tags: ["vascular", "surgery", "mesenteric"],
      type: "procedure"
    },
    {
      title: "Critical View of Safety",
      category: "Laparoscopy",
      content: "Clear hepatocystic triangle, only 2 structures to GB, clear liver bed view",
      tags: ["laparoscopy", "biliary", "safety"],
      type: "technique"
    },
    {
      title: "Ranson's Criteria",
      category: "Pancreatitis",
      content: "Admission 5: Age>55, WBC>16k, Glucose>200, LDH>350, AST>250",
      tags: ["pancreatitis", "scoring", "prognosis"],
      type: "classification"
    },
    {
      title: "Esophageal Atresia",
      category: "Pediatric",
      content: "Type C (Distal TEF) most common. Esophagectomy approaches: Ivor-Lewis (intrathoracic), McKeown (cervical)",
      tags: ["pediatric", "esophagus", "congenital"],
      type: "anatomy"
    },
    {
      title: "Breast Reconstruction",
      category: "Plastic Surgery",
      content: "TRAM Flap supply: Deep Inferior Epigastric Artery. Nipple sparing: >2cm from nipple + no involvement",
      tags: ["breast", "reconstruction", "plastic surgery"],
      type: "procedure"
    }
  ];

  const handleSearch = (directMatch?: any) => {
    if (directMatch) {
      navigate(`/notes?search=${encodeURIComponent(directMatch.title)}&category=${directMatch.category.toLowerCase().split(' ')[0]}`);
      return;
    }

    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    
    // Simulate search delay
    setTimeout(() => {
      const results = searchableContent.filter(item => 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      
      // If there is exactly one match, we could redirect immediately
      if (results.length === 1) {
        navigate(`/notes?search=${encodeURIComponent(results[0].title)}&category=${results[0].category.toLowerCase().split(' ')[0]}`);
      } else {
        setSearchResults(results);
      }
      setIsSearching(false);
    }, 500);
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'anatomy': return 'bg-medical-blue';
      case 'procedure': return 'bg-medical-green';
      case 'embryology': return 'bg-medical-red';
      case 'complication': return 'bg-accent-gold';
      case 'classification': return 'bg-purple-500';
      case 'guideline': return 'bg-indigo-500';
      case 'physiology': return 'bg-teal-500';
      case 'technique': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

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
                <Search className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Search Master Surgical Revision 2026</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Search Surgical Notes</CardTitle>
            <CardDescription className="text-center">
              Find specific topics, procedures, anatomy, or clinical guidelines from your comprehensive notes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search for anatomy, procedures, guidelines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSearch();
                    }
                  }}
                  className="pl-10 text-lg py-3"
                />
              </div>
              <Button 
                onClick={handleSearch}
                disabled={isSearching}
                className="bg-medical-blue hover:bg-medical-blue/90 px-8"
              >
                {isSearching ? "Searching..." : "Search"}
              </Button>
            </div>
            
            {/* Quick Search Suggestions */}
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-2">Popular searches:</p>
              <div className="flex flex-wrap gap-2">
                {["melanoma", "triangle of doom", "femoral triangle", "rectal injury", "thyroid", "hernia", "nerve injury", "burn resuscitation", "biliary injury"].map((term) => (
                  <Badge 
                    key={term}
                    variant="outline" 
                    className="cursor-pointer hover:bg-medical-blue hover:text-white"
                    onClick={() => {
                      setSearchQuery(term);
                      // Find if this specific term exists in our content for direct navigation
                      const directMatch = searchableContent.find(item => 
                        item.title.toLowerCase().includes(term.toLowerCase()) || 
                        item.tags.some(tag => tag.toLowerCase().includes(term.toLowerCase()))
                      );
                      if (directMatch) {
                        handleSearch(directMatch);
                      } else {
                        handleSearch();
                      }
                    }}
                  >
                    {term}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search Results */}
        {searchQuery && (
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {isSearching ? "Searching..." : `Search Results for "${searchQuery}"`}
              {!isSearching && searchResults.length > 0 && (
                <span className="text-sm font-normal text-gray-600 ml-2">
                  ({searchResults.length} results found)
                </span>
              )}
            </h2>
          </div>
        )}

        {/* Results */}
        <div className="space-y-4">
          {searchResults.map((result, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 ${getTypeColor(result.type)} rounded-lg text-white`}>
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900">{result.title}</h3>
                      <p className="text-sm text-gray-600">{result.category}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {result.type}
                  </Badge>
                </div>
                
                <p className="text-gray-700 mb-3 leading-relaxed font-mono text-sm bg-gray-50 p-3 rounded">
                  {result.content}
                </p>
                
                <div className="flex items-center justify-between mt-4">
                  <div className="flex flex-wrap gap-2">
                    {result.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Button size="sm" variant="ghost" className="text-medical-blue hover:text-medical-blue/80 p-0 h-auto" asChild>
                    <Link to={`/notes?search=${encodeURIComponent(result.title)}&category=${result.category.toLowerCase().split(' ')[0]}`}>
                      View in Notes <ArrowLeft className="h-4 w-4 ml-1 rotate-180" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {searchQuery && !isSearching && searchResults.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-600 mb-4">
                Try different keywords or check your spelling
              </p>
              <Button 
                variant="outline" 
                onClick={() => {
                  setSearchQuery("");
                  setSearchResults([]);
                }}
              >
                Clear Search
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Search Tips */}
        {!searchQuery && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Search Tips - Master Surgical Revision 2026
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">What you can search for:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Anatomical structures (e.g., "femoral triangle")</li>
                    <li>• Surgical procedures (e.g., "laparoscopic hernia")</li>
                    <li>• Clinical guidelines (e.g., "EAST guidelines")</li>
                    <li>• Embryological origins (e.g., "parathyroid")</li>
                    <li>• Nerve injuries and complications</li>
                    <li>• Emergency protocols (e.g., "burn resuscitation")</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Search examples from your notes:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• "triangle of doom" - laparoscopic anatomy</li>
                    <li>• "NAVEL" - femoral triangle mnemonic</li>
                    <li>• "Rigler's triad" - gallstone ileus</li>
                    <li>• "Parkland formula" - burn resuscitation</li>
                    <li>• "Bethesda" - thyroid classification</li>
                    <li>• "STRIDOR" - thyroid hematoma protocol</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default SearchPage;