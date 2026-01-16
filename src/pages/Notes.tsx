import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BookOpen, Search, Filter, ArrowLeft, Heart, Brain, Scissors } from "lucide-react";
import { Link } from "react-router-dom";
import { IMAGES } from "@/assets/images";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const Notes = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Sample data structure based on the uploaded surgical notes
  const noteCategories = [
    {
      id: "anatomy",
      name: "Anatomy & Embryology",
      icon: <Brain className="h-5 w-5" />,
      color: "bg-medical-blue",
      count: 45,
      topics: [
        {
          title: "Vascular Anatomy Details",
          description: "Axillary artery, external iliac branches, popliteal fossa arrangements",
          content: `
**Axillary Artery (2nd Part)**
- Location: Behind Pectoralis Minor
- Branches: 1. Thoracoacromial, 2. Lateral Thoracic

**External Iliac Branches**
- Inferior Epigastric Artery
- Deep Circumflex Iliac Artery

**Popliteal Fossa (Superficial→Deep)**
- Tibial Nerve → Popliteal Vein → Popliteal Artery

**Femoral Triangle (NAVEL)**
- Nerve, Artery, Vein, Empty, Lymph
- Clinical: Hernia Medial to Vein
          `,
          tags: ["vascular", "anatomy", "clinical"]
        },
        {
          title: "Embryological Origins",
          description: "Complete table of embryological origins for surgical structures",
          content: `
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
| Anal Canal | Upper 2/3 Endoderm, Lower 1/3 Ectoderm |
          `,
          tags: ["embryology", "development", "anatomy"]
        }
      ]
    },
    {
      id: "hernias",
      name: "Hernias & Laparoscopy",
      icon: <Scissors className="h-5 w-5" />,
      color: "bg-medical-green",
      count: 32,
      topics: [
        {
          title: "Laparoscopic Hernia Triangles",
          description: "Triangle of Doom and Triangle of Pain - critical anatomical landmarks",
          content: `
**Triangle of DOOM**
- Boundaries: Vas deferens (Medial), Spermatic vessels (Lateral)
- Contents: External Iliac A/V, Genital branch of Genitofemoral nerve
- Risk: Major Bleeding

**Triangle of PAIN**
- Boundaries: Spermatic vessels (Medial), Iliopubic tract (Superior)
- Contents: Lateral Femoral Cutaneous nerve, Femoral branch of Genitofemoral
- Risk: Chronic Pain/Neuralgia
          `,
          tags: ["laparoscopy", "hernia", "anatomy", "complications"]
        }
      ]
    },
    {
      id: "vascular",
      name: "Vascular Surgery",
      icon: <Heart className="h-5 w-5" />,
      color: "bg-medical-red",
      count: 28,
      topics: [
        {
          title: "Vascular Collaterals",
          description: "Important collateral circulation pathways",
          content: `
**Celiac ↔ SMA Anastomosis**
- Via Pancreaticoduodenal arteries
- Arc of Buhler (direct vessel)

**Replaced Hepatic Arteries**
- Right Hepatic: From SMA (Posterior to Portal Vein)
- Left Hepatic: From Left Gastric (Gastrohepatic Ligament)
          `,
          tags: ["vascular", "collaterals", "anatomy"]
        }
      ]
    },
    {
      id: "trauma",
      name: "Trauma & Emergency",
      icon: <BookOpen className="h-5 w-5" />,
      color: "bg-accent-gold",
      count: 22,
      topics: [
        {
          title: "Rectal Injury Management",
          description: "EAST Guidelines for rectal trauma management",
          content: `
**Step 1: Anatomic Location**

**INTRAPERITONEAL**
- Primary Repair + Diverting Loop Colostomy + Antibiotics

**EXTRAPERITONEAL**
- Depends on severity and contamination
- May require diversion and drainage
          `,
          tags: ["trauma", "guidelines", "emergency"]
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
            <div className="flex items-center space-x-3">
              <Link to="/" className="flex items-center text-gray-600 hover:text-medical-blue">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Back to Home
              </Link>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-medical-blue rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Study Notes</h1>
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
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="anatomy">Anatomy</TabsTrigger>
              <TabsTrigger value="hernias">Hernias</TabsTrigger>
              <TabsTrigger value="vascular">Vascular</TabsTrigger>
              <TabsTrigger value="trauma">Trauma</TabsTrigger>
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
                  <Accordion type="single" collapsible className="w-full">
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
      </div>
    </div>
  );
};

export default Notes;