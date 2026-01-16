import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Users, Heart, Target, Award, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";
import { IMAGES } from "@/assets/images";

const About = () => {
  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-medical-blue" />,
      title: "Comprehensive Content",
      description: "Complete surgical revision materials covering anatomy, procedures, embryology, and clinical guidelines from verified medical sources."
    },
    {
      icon: <Users className="h-8 w-8 text-medical-green" />,
      title: "Student-Centered",
      description: "Created by medical students, for medical students. We understand the challenges of medical education and exam preparation."
    },
    {
      icon: <Heart className="h-8 w-8 text-medical-red" />,
      title: "Free & Open",
      description: "All materials are freely available to support medical education and improve healthcare knowledge accessibility."
    },
    {
      icon: <Target className="h-8 w-8 text-accent-gold" />,
      title: "Exam-Focused",
      description: "Content specifically organized and formatted to help you succeed in medical examinations and clinical practice."
    }
  ];

  const stats = [
    { number: "500+", label: "Study Topics", color: "text-medical-blue" },
    { number: "1000+", label: "Students Helped", color: "text-medical-green" },
    { number: "50+", label: "Medical Specialties", color: "text-medical-red" },
    { number: "100%", label: "Free Access", color: "text-accent-gold" }
  ];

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
                <Heart className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">About Us</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-medical-blue/10 text-medical-blue border-medical-blue/20">
            Master Surgical Revision 2026
          </Badge>
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Empowering Medical Education
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We believe that quality medical education should be accessible to everyone. 
            Our platform provides comprehensive, organized, and free study materials 
            to help medical students excel in their studies and future practice.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <div className={`text-4xl font-bold ${stat.color} mb-2`}>
                  {stat.number}
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Mission Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              To democratize access to high-quality medical education resources and 
              support the next generation of healthcare professionals in their journey 
              to provide excellent patient care.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Award className="h-6 w-6 text-medical-blue mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Quality Content</h3>
                  <p className="text-gray-600">Verified, comprehensive medical knowledge from trusted sources</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Lightbulb className="h-6 w-6 text-medical-green mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Easy Learning</h3>
                  <p className="text-gray-600">Organized, searchable content designed for efficient studying</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Users className="h-6 w-6 text-medical-red mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Community Support</h3>
                  <p className="text-gray-600">Built by students, for students, with continuous improvement</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src={`${IMAGES.STUDENT_STUDY_1}?w=600&auto=format&fit=crop&q=80`}
              alt="Medical Student Studying"
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Why Students Choose Us
          </h2>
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

        {/* Content Overview */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="text-2xl text-center">What's Included</CardTitle>
            <CardDescription className="text-center">
              Comprehensive coverage of essential medical topics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold text-lg text-medical-blue">Anatomy & Embryology</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Detailed vascular anatomy</li>
                  <li>• Embryological origins</li>
                  <li>• Clinical correlations</li>
                  <li>• Anatomical variations</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg text-medical-green">Surgical Procedures</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Hernia repair techniques</li>
                  <li>• Laparoscopic approaches</li>
                  <li>• Surgical landmarks</li>
                  <li>• Complication management</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-lg text-medical-red">Clinical Guidelines</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Trauma management protocols</li>
                  <li>• Emergency procedures</li>
                  <li>• Evidence-based practices</li>
                  <li>• Safety considerations</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-medical-blue to-medical-green text-white">
          <CardContent className="text-center py-12">
            <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
            <p className="text-xl mb-8 text-blue-100">
              Join thousands of medical students who trust our comprehensive study materials
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-medical-blue hover:bg-gray-100">
                <Link to="/notes" className="flex items-center">
                  Browse Study Notes
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                <Link to="/search" className="flex items-center">
                  Search Content
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Contact Section */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-6">
            Have suggestions, feedback, or want to contribute? We'd love to hear from you!
          </p>
          <p className="text-sm text-gray-500">
            This platform is built with ❤️ for the medical community
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;