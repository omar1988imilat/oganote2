import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
// ADDED: New icons for all categories
import { BookOpen, Users, Search, Download, ArrowRight, Brain, AlertTriangle, Scissors, Activity, Zap, Microscope, Stethoscope, FileText, Gauge, HeartPulse, ShieldCheck, Bone } from "lucide-react";
import { IMAGES } from "@/assets/images";
import { Link } from "react-router-dom";

const Index = () => {
  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-medical-blue" />,
      title: "Comprehensive Notes",
      description: "Complete surgical revision materials covering anatomy, procedures, and clinical guidelines"
    },
    {
      icon: <Search className="h-8 w-8 text-medical-green" />,
      title: "Easy Search",
      description: "Quickly find specific topics, procedures, or anatomical structures"
    },
    {
      icon: <Users className="h-8 w-8 text-medical-red" />,
      title: "Community Driven",
      description: "Shared knowledge from medical students and professionals"
    },
    {
      icon: <Download className="h-8 w-8 text-accent-gold" />,
      title: "Free Access",
      description: "All materials are freely available to help your medical education"
    }
  ];

  // FIXED: All 8 categories are now included.
  // The 'icon' property now holds the complete JSX element, which is a more reliable rendering pattern.
  const topics = [
    { 
      name: "Anatomy & Embryology", 
      count: "150+ topics", 
      color: "bg-medical-blue", // Reverted to bg-medical-blue
      icon: <Brain className="h-12 w-12 text-white" /> 
    },
    { 
      name: "Surgical Procedures", 
      count: "200+ procedures", 
      color: "bg-medical-green", // Reverted to bg-medical-green
      icon: <Scissors className="h-12 w-12 text-white" /> 
    },
    { 
      name: "Clinical Guidelines", 
      count: "100+ protocols", 
      color: "bg-medical-red", // Reverted to bg-medical-red
      icon: <FileText className="h-12 w-12 text-white" /> 
    },
    { 
      name: "Vascular Surgery", 
      count: "80+ cases", 
      color: "bg-accent-gold", // Reverted to bg-accent-gold
      icon: <HeartPulse className="h-12 w-12 text-white" /> 
    },
    { 
      name: "Trauma & Emergency", 
      count: "65+ topics", 
      color: "bg-red-500", // This was already working
      icon: <AlertTriangle className="h-12 w-12 text-white" /> 
    },
    { 
      name: "Hernias & Laparoscopy", 
      count: "55+ topics", 
      color: "bg-medical-green", // Reverted to bg-medical-green (using same as Surgical Procedures for consistency or provide new custom color)
      icon: <Activity className="h-12 w-12 text-white" /> 
    },
    { 
      name: "Hepatobiliary", 
      count: "45+ topics", 
      color: "bg-accent-gold", // Reverted to bg-accent-gold
      icon: <Stethoscope className="h-12 w-12 text-white" /> 
    },
    { 
      name: "Endocrine Surgery", 
      count: "42+ topics", 
      color: "bg-blue-500", // This was already working
      icon: <Stethoscope className="h-12 w-12 text-white" /> 
    },
    { 
      name: "Oncology & Cancer", 
      count: "38+ topics", 
      color: "bg-purple-600", // This was already working
      icon: <Microscope className="h-12 w-12 text-white" /> 
    },
    { 
      name: "Specialist Topics", 
      count: "55+ topics", 
      color: "bg-orange-600", // This was already working
      icon: <Stethoscope className="h-12 w-12 text-white" /> 
    },
    { 
      name: "Scoring Systems", 
      count: "25+ topics", 
      color: "bg-indigo-600", // This was already working
      icon: <Gauge className="h-12 w-12 text-white" /> 
    }
  ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-medical-blue rounded-lg flex items-center justify-center">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Exam Notes Hub</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-gray-700 hover:text-medical-blue font-medium">Home</Link>
              <Link to="/notes" className="text-gray-700 hover:text-medical-blue font-medium">Browse Notes</Link>
              <Link to="/search" className="text-gray-700 hover:text-medical-blue font-medium">Search</Link>
              <Link to="/about" className="text-gray-700 hover:text-medical-blue font-medium">About</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section with Category Cards */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-medical-blue/10 text-medical-blue border-medical-blue/20">
              Master Surgical Revision 2026
            </Badge>
            <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
              Complete Medical Education
              <span className="text-medical-blue"> Resource Hub</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Access comprehensive surgical revision notes from all 8 integrated files.
              Everything you need for your medical exams and professional development.
            </p>
          </div>

          {/* Category Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Anatomy & Embryology */}
            <Link to="/notes" className="group">
              <Card className="h-full hover:shadow-xl transition-all duration-300 group-hover:scale-105 border-2 hover:border-medical-blue/30">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-medical-blue rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-medical-blue/90 transition-colors">
                    <Brain className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-medical-blue transition-colors">Anatomy & Embryology</CardTitle>
                  <Badge variant="secondary" className="mx-auto">85 Topics</Badge>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-sm leading-relaxed">
                    Femoral Triangle, Axillary Artery, Popliteal Fossa, Pharyngeal Pouches, Thyroid Anatomy
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            {/* Trauma & Emergency */}
            <Link to="/notes" className="group">
              <Card className="h-full hover:shadow-xl transition-all duration-300 group-hover:scale-105 border-2 hover:border-medical-red/30">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-medical-red rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-medical-red/90 transition-colors">
                    <AlertTriangle className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-medical-red transition-colors">Trauma & Emergency</CardTitle>
                  <Badge variant="secondary" className="mx-auto">65 Topics</Badge>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-sm leading-relaxed">
                    Rectal Injury, Gallstone Ileus, Burn Resuscitation, Thyroid Hematoma, Thoracotomy
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            {/* Hernias & Laparoscopy */}
            <Link to="/notes" className="group">
              <Card className="h-full hover:shadow-xl transition-all duration-300 group-hover:scale-105 border-2 hover:border-medical-green/30">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-medical-green rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-medical-green/90 transition-colors">
                    <Activity className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-medical-green transition-colors">Hernias & Laparoscopy</CardTitle>
                  <Badge variant="secondary" className="mx-auto">55 Topics</Badge>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-sm leading-relaxed">
                    Triangle of Doom, Triangle of Pain, Stump Appendicitis, TEP/TAPP Repairs
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            {/* Hepatobiliary Surgery */}
            <Link to="/notes" className="group">
              <Card className="h-full hover:shadow-xl transition-all duration-300 group-hover:scale-105 border-2 hover:border-accent-gold/30">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-accent-gold rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-accent-gold/90 transition-colors">
                    <Stethoscope className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-accent-gold transition-colors">Hepatobiliary</CardTitle>
                  <Badge variant="secondary" className="mx-auto">45 Topics</Badge>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-sm leading-relaxed">
                    Biliary Injuries, Tokyo Guidelines, Critical View, Bile Acids, Liver Anatomy
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            {/* Endocrine Surgery */}
            <Link to="/notes" className="group">
              <Card className="h-full hover:shadow-xl transition-all duration-300 group-hover:scale-105 border-2 hover:border-blue-500/30">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-500/90 transition-colors">
                    <Stethoscope className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-blue-500 transition-colors">Endocrine Surgery</CardTitle>
                  <Badge variant="secondary" className="mx-auto">42 Topics</Badge>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-sm leading-relaxed">
                    Hyperparathyroidism, Thyroid Bethesda, Catecholamine Pathway, Insulinoma
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            {/* Oncology & Cancer */}
            <Link to="/notes" className="group">
              <Card className="h-full hover:shadow-xl transition-all duration-300 group-hover:scale-105 border-2 hover:border-purple-600/30">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-600/90 transition-colors">
                    <Microscope className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-purple-600 transition-colors">Oncology & Cancer</CardTitle>
                  <Badge variant="secondary" className="mx-auto">38 Topics</Badge>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-sm leading-relaxed">
                    Melanoma Staging, Breast Cancer, Carcinoid Tumors, Genetic Syndromes
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            {/* Specialist & Advanced */}
            <Link to="/notes" className="group">
              <Card className="h-full hover:shadow-xl transition-all duration-300 group-hover:scale-105 border-2 hover:border-orange-600/30">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-600/90 transition-colors">
                    <Stethoscope className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-orange-600 transition-colors">Specialist Topics</CardTitle>
                  <Badge variant="secondary" className="mx-auto">55 Topics</Badge>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-sm leading-relaxed">
                    Esophageal Disorders, TRAM Flaps, Pancreas Transplant, Advanced Techniques
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            {/* Scoring & Classifications */}
            <Link to="/notes" className="group">
              <Card className="h-full hover:shadow-xl transition-all duration-300 group-hover:scale-105 border-2 hover:border-indigo-600/30">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-600/90 transition-colors">
                    <Gauge className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-indigo-600 transition-colors">Scoring Systems</CardTitle>
                  <Badge variant="secondary" className="mx-auto">25 Topics</Badge>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-sm leading-relaxed">
                    Ranson's Criteria, Atlanta Classification, MESS Score, AAST Grading
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          </div>

          {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button size="lg" className="bg-medical-blue hover:bg-medical-blue/90" asChild>
                <Link to="/notes" className="flex items-center">
                  Browse All Notes <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="border-medical-blue text-medical-blue hover:bg-medical-blue/5" asChild>
                <Link to="/search" className="flex items-center">
                  <Search className="mr-2 h-5 w-5" />
                  Search Content
                </Link>
              </Button>
            </div>

            {/* Surgery Files Buttons */}
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Access Surgery References</h3>
              <div className="flex flex-col sm:flex-row gap-3 justify-center flex-wrap">
                <Button variant="outline" size="lg" className="border-medical-red text-medical-red hover:bg-medical-red/5" asChild>
                  <a href="/surgery/index.html" target="_blank" rel="noopener noreferrer" className="flex items-center">
                    <Scissors className="mr-2 h-5 w-5" />
                    Surgery 1
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="border-medical-green text-medical-green hover:bg-medical-green/5" asChild>
                  <a href="/surgery/index2.html" target="_blank" rel="noopener noreferrer" className="flex items-center">
                    <Scissors className="mr-2 h-5 w-5" />
                    Surgery 2
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="border-accent-gold text-accent-gold hover:bg-accent-gold/5" asChild>
                  <a href="/surgery/index3.html" target="_blank" rel="noopener noreferrer" className="flex items-center">
                    <Scissors className="mr-2 h-5 w-5" />
                    Surgery 3
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="border-blue-500 text-blue-500 hover:bg-blue-500/5" asChild>
                  <a href="/surgery/inde1.html" target="_blank" rel="noopener noreferrer" className="flex items-center">
                    <Scissors className="mr-2 h-5 w-5" />
                    Surgery 4
                  </a>
                </Button>
              </div>
            </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Platform?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Designed by medical students, for medical students. Get access to high-quality,
              organized study materials that actually help you succeed.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="mx-auto mb-4 p-3 bg-gray-50 rounded-full w-fit">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Topics Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Explore Study Topics</h2>
            <p className="text-xl text-gray-600">
              Browse through our organized collection of medical knowledge
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* FIXED: The rendering logic is now simplified to just render the 'icon' property. */}
            {topics.map((topic, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className={`w-full h-32 ${topic.color} rounded-lg mb-4 flex items-center justify-center`}>
                    {topic.icon}
                  </div>
                  <CardTitle className="text-lg">{topic.name}</CardTitle>
                  <CardDescription>{topic.count}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button size="lg" variant="outline" className="border-medical-blue text-medical-blue hover:bg-medical-blue/5">
              <Link to="/notes">View All Topics</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-medical-blue">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Ace Your Medical Exams?\n
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of medical students who trust our comprehensive study materials
          </p>
          <Button size="lg" className="bg-white text-medical-blue hover:bg-gray-100">
            <Link to="/notes" className="flex items-center">
              Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-medical-blue rounded-lg flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-bold">Exam Notes Hub</h3>
              </div>
              <p className="text-gray-400">
                Empowering medical students with comprehensive study resources.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/notes" className="hover:text-white">Browse Notes</Link></li>
                <li><Link to="/search" className="hover:text-white">Search</Link></li>
                <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Anatomy & Embryology</li>
                <li>Surgical Procedures</li>
                <li>Clinical Guidelines</li>
                <li>Vascular Surgery</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400">
                Built with ❤️ for the medical community
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2026 Exam Notes Hub. Sharing knowledge for better healthcare.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;