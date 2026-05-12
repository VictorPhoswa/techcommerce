"use client"

import type React from "react"
import { useState } from "react"
import {
  Menu,
  X,
  ArrowRight,
  Code2,
  Rocket,
  CheckCircle2,
  Cpu,
  Radio,
  Shirt,
  Camera,
  Building2,
  CircuitBoard,
  Cloud,
  Palette,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  MessageCircle,
  Send,
} from "lucide-react"
import 'devicon/devicon.min.css'
import emailjs from 'emailjs-com';

function App() {
  // Assuming you have all necessary state hooks defined here...

  // Chat bot state
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    phone: "",
  })
  const [formErrors, setFormErrors] = useState({
    name: "",
    email: "",
    message: "",
    phone: "",
  })
  const [formSubmitted, setFormSubmitted] = useState(false)

  // Chat bot state
  const [chatOpen, setChatOpen] = useState(false)
  const [chatMessages, setChatMessages] = useState<{ role: string; text: string }[]>([
    { role: "bot", text: "Hi! How can I help you today?" }
  ])
  const [chatInput, setChatInput] = useState("")

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  const services = [
    {
      icon: <Building2 className="w-12 h-12 text-primary" />,
      title: "Tech Consulting",
      description: "Strategic technology consulting for business transformation and growth",
      color: "from-accent-100 to-accent-50",
    },
    {
      icon: <Code2 className="w-12 h-12 text-primary" />,
      title: "Web Development",
      description: "Custom web applications built with modern technologies",
      color: "from-primary-100 to-primary-50",
    },
    {
      icon: <Rocket className="w-12 h-12 text-primary" />,
      title: "Mobile Development",
      description: "Native and cross-platform mobile solutions",
      color: "from-secondary-100 to-secondary-50",
    },
    {
      icon: <CircuitBoard className="w-12 h-12 text-primary" />,
      title: "Electronics Engineering",
      description: "Custom electronic solutions, PCB design, and system integration",
      color: "from-primary-100 to-primary-50",
    },
    {
      icon: <Cloud className="w-12 h-12 text-primary" />,
      title: "IoT Solutions",
      description: "Smart devices, sensor networks, and connected systems",
      color: "from-secondary-100 to-secondary-50",
    },
    {
      icon: <Cpu className="w-12 h-12 text-primary" />,
      title: "Embedded Systems",
      description: "Custom firmware, microcontroller programming, and hardware design",
      color: "from-secondary-100 to-secondary-50",
    },
    {
      icon: <Radio className="w-12 h-12 text-primary" />,
      title: "Electrical Systems",
      description: "Power systems, automation, and electrical infrastructure",
      color: "from-accent-100 to-accent-50",
    },
    {
      icon: <Palette className="w-12 h-12 text-primary" />,
      title: "Brand Design",
      description: "Custom apparel design, brand identity, and fashion consulting",
      color: "from-accent-100 to-accent-50",
    },
    {
      icon: <Camera className="w-12 h-12 text-primary" />,
      title: "Photography",
      description: "Professional photoshoots for products, fashion, and corporate events",
      color: "from-primary-100 to-primary-50",
    },
    {
      icon: <Shirt className="w-12 h-12 text-primary" />,
      title: "Fashion Tech",
      description: "Wearable technology, smart fabrics, and innovative fashion solutions",
      color: "from-primary-100 to-primary-50",
    },
  ]

  const validateForm = () => {
    const errors = {
      name: "",
      email: "",
      message: "",
      phone: "",
    }
    let isValid = true

    if (!formData.name.trim()) {
      errors.name = "Name is required"
      isValid = false
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required"
      isValid = false
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Please enter a valid email address"
      isValid = false
    }

    if (!formData.message.trim()) {
      errors.message = "Message is required"
      isValid = false
    }

    setFormErrors(errors)
    return isValid
  }


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {

      if (validateForm()) {
        // Send email using EmailJS
        await emailjs.send(
          'service_qkz5rud',
          'template_cvl7qoc',
          {
            to_name: "Victor",
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            phone_number: formData.phone,
            to_email: 'Victorphoswa@gmail.com'
          },
          'TDr_tiCDwB3gCED_w'
        );

        console.log("Form submitted:", formData);
        setFormSubmitted(true);
        setFormData({ name: "", email: "", message: "" , phone: ""});
        setSuccess('Your support request has been sent successfully. We will get back to you soon!');
        setTimeout(() => setFormSubmitted(false), 5000);
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setError('There was an error submitting your request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleChatSend = () => {
    if (!chatInput.trim()) return
    const userMsg = chatInput.trim()
    setChatMessages(prev => [...prev, { role: "user", text: userMsg }])
    setChatInput("")
    // Simulate a bot reply
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        role: "bot",
        text: "Thanks for your message! We'll get back to you soon. In the meantime, feel free to browse our services."
      }])
    }, 800)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="bg-background/80 backdrop-blur-md fixed w-full z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <span
                className="text-2xl font-bold text-primary cursor-pointer relative group"
                onClick={() => scrollToSection("home")}
              >
                Techcommerce
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {["home", "services", "about"].map((item) => (
                <button key={item} onClick={() => scrollToSection(item)} className="relative group px-2 py-1">
                  <span className="relative z-10 text-foreground group-hover:text-primary capitalize transition-colors duration-300">
                    {item}
                  </span>
                  <span className="absolute inset-0 bg-primary/5 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-foreground hover:text-primary transition-colors duration-300"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {["home", "services", "about"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-3 py-2 text-foreground hover:text-primary capitalize transition-colors duration-300 hover:bg-primary/5 rounded-lg"
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-3 py-2 bg-gray-900 text-white rounded-lg mt-2 hover:bg-gray-800 transition-colors duration-300"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-40 pb-20 bg-gradient-to-b from-background to-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-foreground">Innovation Across </span>
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Technology & Design
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Your ideas take shape with us.  We bring them to life through cutting-edge solutions across electronics, 
              IoT, fashion tech, and creative services.
            </p>
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-full hover:bg-primary/90 transition flex items-center gap-2 group mx-auto"
            >
              Start Your Project <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Technology, engineering, and creative services—all under one roof.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl bg-card transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative z-10 p-6">
                  <div className="mb-4 inline-block rounded-xl bg-background/80 backdrop-blur-sm p-3 transition-transform duration-300 group-hover:scale-110">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 transition-colors duration-300 group-hover:text-primary">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm transition-colors duration-300 group-hover:text-foreground">
                    {service.description}
                  </p>
                </div>
                <div className="absolute -right-16 -bottom-16 w-32 h-32 opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                  <img src="/placeholder.svg?height=200&width=200" alt="" className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="about" className="py-20 pt-28 bg-gradient-to-b from-background to-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Why Choose Us?</h2>
              <div className="space-y-4">
                {[
                  "Expert Team, Diverse Skills",
                  "Innovative Tech Solutions",
                  "Seamless Project Delivery",
                  "Creative Design Approach",
                  "Custom Engineering Solutions",
                  "Industry-Leading Equipment",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 rounded-2xl bg-card shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-x-1 group"
                  >
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 transition-transform duration-300 group-hover:scale-110" />
                    <span className="text-card-foreground group-hover:text-primary transition-colors duration-300">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => scrollToSection("contact")}
                className="mt-8 bg-primary text-primary-foreground px-8 py-3 rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center gap-2 group"
              >
                Start Your Project{" "}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl transform rotate-3 transition-transform duration-300 group-hover:rotate-6"></div>
              <div  className="relative rounded-3xl shadow-xl w-full h-[400px] bg-white p-8 grid grid-cols-4 gap-4 items-center justify-items-center">
                {[
                  "react",
                  "nodejs",
                  "typescript",
                  "python",
                  "amazonwebservices",
                  "docker",
                  "kubernetes",
                  "mongodb",
                  "javascript",
                  "html5",
                  "css3",
                  "git",
                  "arduino",
                  "raspberrypi",
                  "circuit",
                  "chip",
                ].map((icon, index) => (
                  <div key={index} className="relative group text-4xl text-gray-700 hover:text-primary transition-colors duration-300 flex items-center justify-center">
                    {icon === "circuit" ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-12 h-12"
                      >
                        <path d="M18 16h-6l3.5-5h-7l-3 4.5h8l-3.5 5"></path>
                        <path d="M18 16l3-4.5h-6l3.5-5h-7l-3 4.5"></path>
                      </svg>
                    ) : icon === "chip" ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-12 h-12"
                      >
                        <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
                        <rect x="9" y="9" width="6" height="6"></rect>
                        <line x1="9" y1="1" x2="9" y2="4"></line>
                        <line x1="15" y1="1" x2="15" y2="4"></line>
                        <line x1="9" y1="20" x2="9" y2="23"></line>
                        <line x1="15" y1="20" x2="15" y2="23"></line>
                        <line x1="20" y1="9" x2="23" y2="9"></line>
                        <line x1="20" y1="14" x2="23" y2="14"></line>
                        <line x1="1" y1="9" x2="4" y2="9"></line>
                        <line x1="1" y1="14" x2="4" y2="14"></line>
                      </svg>
                    ) : (
                      <i className={`devicon-${icon}-plain colored group-hover:scale-125 transition-transform duration-300`} title={icon}></i>
                      
                    )}
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-sm px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">{icon}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24">
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7.5 12h-.75a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V10m6.75 2h.75a2 2 0 0 0 2-2V7.5a2 2 0 0 0-2-2h-3a2 2 0 0 0-2 2V10"
                  />
                </svg>
              </div>
              <p className="text-lg text-card-foreground mb-6">
                We recommend Techcommerce as a service provider because they are professional, experienced, provide
                quality solutions, and most importantly, offer excellent post-implementation support.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <span className="text-primary font-bold text-xl">TC</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">M.V Phoswa</h4>
                  <p className="text-sm text-muted-foreground">Founder & CEO</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 pt-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Get in Touch</h2>
              <p className="text-muted-foreground">Ready to start your project? Contact us today!</p>
            </div>
            {formSubmitted ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-green-800 mb-2">Thank You!</h3>
                <p className="text-green-700">Your message has been sent successfully. We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`mt-1 block w-full px-4 py-3 rounded-xl border bg-white/5 backdrop-blur-sm transition-all duration-300 
                      ${
                        formErrors.name
                          ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                          : "border-gray-200 focus:border-primary focus:ring-primary hover:border-gray-300"
                      } shadow-sm focus:ring-2 focus:ring-opacity-20`}
                    placeholder="Enter your name"
                  />
                  {formErrors.name && <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`mt-1 block w-full px-4 py-3 rounded-xl border bg-white/5 backdrop-blur-sm transition-all duration-300 
                      ${
                        formErrors.name
                          ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                          : "border-gray-200 focus:border-primary focus:ring-primary hover:border-gray-300"
                      } shadow-sm focus:ring-2 focus:ring-opacity-20`}
                    placeholder="Enter your email"
                  />
                  {formErrors.email && <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`mt-1 block w-full px-4 py-3 rounded-xl border bg-white/5 backdrop-blur-sm transition-all duration-300 
                      ${
                        formErrors.phone
                          ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                          : "border-gray-200 focus:border-primary focus:ring-primary hover:border-gray-300"
                      } shadow-sm focus:ring-2 focus:ring-opacity-20`}
                    placeholder="Enter your phone number"
                  />
                  {formErrors.phone && <p className="mt-1 text-sm text-red-600">{formErrors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`mt-1 block w-full px-4 py-3 rounded-xl border bg-white/5 backdrop-blur-sm transition-all duration-300 
                      ${
                        formErrors.message
                          ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                          : "border-gray-200 focus:border-primary focus:ring-primary hover:border-gray-300"
                      } shadow-sm focus:ring-2 focus:ring-opacity-20 resize-none`}
                    placeholder="Enter your message"
                  ></textarea>
                  {formErrors.message && <p className="mt-1 text-sm text-red-600">{formErrors.message}</p>}
                </div>
                <button
                  type="submit"
                  className="w-full bg-gray-900 text-white px-6 py-4 rounded-xl hover:bg-gray-800 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg flex items-center justify-center gap-2 group"
                >
                  Send Message <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted text-muted-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Techcommerce</h3>
              <p className="text-sm">Transforming businesses through technology and innovation.</p>
              <div className="flex space-x-4 mt-4">
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-2">
                {services.slice(0, 4).map((service, index) => (
                  <li key={index} className="hover:text-primary cursor-pointer transition">
                    {service.title}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2">
                {["About Us", "Careers", "Blog", "Contact"].map((item, index) => (
                  <li key={index} className="hover:text-primary cursor-pointer transition">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Contact</h4>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <Mail size={16} className="mr-2" /> support@techcommerce.site
                </li>
                <li className="flex items-center">
                  <Mail size={16} className="mr-2" /> Victorphoswa@gmail.com
                </li>
                <li className="flex items-center">
                  <Phone size={16} className="mr-2" /> +27 (76) 196 1643
                </li>
                <li className="flex items-center">
                  <Phone size={16} className="mr-2" /> +27 (67) 215 7760
                </li>
                <li className="flex items-center">
                  <MapPin size={16} className="mr-2" /> Johannesburg, Gauteng, South Africa
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-12 pt-8 text-center">
            <p>&copy; {new Date().getFullYear()} Techcommerce. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Chat Bot Widget */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
        {chatOpen && (
          <div className="bg-white rounded-2xl shadow-2xl w-80 max-h-96 flex flex-col overflow-hidden border border-gray-200">
            {/* Header */}
            <div className="bg-gray-900 text-white px-4 py-3 flex items-center justify-between">
              <span className="font-semibold">Chat with us</span>
              <button onClick={() => setChatOpen(false)}>
                <X size={18} />
              </button>
            </div>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-xl text-sm ${
                      msg.role === "user"
                        ? "bg-gray-900 text-white"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
            {/* Input */}
            <div className="border-t border-gray-200 p-2 flex items-center gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") handleChatSend() }}
                placeholder="Type a message..."
                className="flex-1 border border-gray-300 rounded-full px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
              <button
                onClick={handleChatSend}
                className="bg-gray-900 text-white p-2 rounded-full hover:bg-gray-800 transition"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        )}
        {/* Floating button */}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="bg-gray-900 text-white p-4 rounded-full shadow-xl hover:bg-gray-800 transition transform hover:scale-105"
        >
          {chatOpen ? <X size={24} /> : <MessageCircle size={24} />}
        </button>
      </div>
    </div>
  )
}

export default App

import type React from "react"
import { useState } from "react"
import {
  Menu,
  X,
  ArrowRight,
  Code2,
  Rocket,
  CheckCircle2,
  Cpu,
  Radio,
  Shirt,
  Camera,
  Building2,
  CircuitBoard,
  Cloud,
  Palette,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react"
import 'devicon/devicon.min.css'
import emailjs from 'emailjs-com';

function App() {
  // Assuming you have all necessary state hooks defined here...
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    phone: "",
  })
  const [formErrors, setFormErrors] = useState({
    name: "",
    email: "",
    message: "",
    phone: "",
  })
  const [formSubmitted, setFormSubmitted] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMenuOpen(false)
    }
  }

  const services = [
    {
      icon: <Building2 className="w-12 h-12 text-primary" />,
      title: "Tech Consulting",
      description: "Strategic technology consulting for business transformation and growth",
      color: "from-accent-100 to-accent-50",
    },
    {
      icon: <Code2 className="w-12 h-12 text-primary" />,
      title: "Web Development",
      description: "Custom web applications built with modern technologies",
      color: "from-primary-100 to-primary-50",
    },
    {
      icon: <Rocket className="w-12 h-12 text-primary" />,
      title: "Mobile Development",
      description: "Native and cross-platform mobile solutions",
      color: "from-secondary-100 to-secondary-50",
    },
    {
      icon: <CircuitBoard className="w-12 h-12 text-primary" />,
      title: "Electronics Engineering",
      description: "Custom electronic solutions, PCB design, and system integration",
      color: "from-primary-100 to-primary-50",
    },
    {
      icon: <Cloud className="w-12 h-12 text-primary" />,
      title: "IoT Solutions",
      description: "Smart devices, sensor networks, and connected systems",
      color: "from-secondary-100 to-secondary-50",
    },
    {
      icon: <Cpu className="w-12 h-12 text-primary" />,
      title: "Embedded Systems",
      description: "Custom firmware, microcontroller programming, and hardware design",
      color: "from-secondary-100 to-secondary-50",
    },
    {
      icon: <Radio className="w-12 h-12 text-primary" />,
      title: "Electrical Systems",
      description: "Power systems, automation, and electrical infrastructure",
      color: "from-accent-100 to-accent-50",
    },
    {
      icon: <Palette className="w-12 h-12 text-primary" />,
      title: "Brand Design",
      description: "Custom apparel design, brand identity, and fashion consulting",
      color: "from-accent-100 to-accent-50",
    },
    {
      icon: <Camera className="w-12 h-12 text-primary" />,
      title: "Photography",
      description: "Professional photoshoots for products, fashion, and corporate events",
      color: "from-primary-100 to-primary-50",
    },
    {
      icon: <Shirt className="w-12 h-12 text-primary" />,
      title: "Fashion Tech",
      description: "Wearable technology, smart fabrics, and innovative fashion solutions",
      color: "from-primary-100 to-primary-50",
    },
  ]

  const validateForm = () => {
    const errors = {
      name: "",
      email: "",
      message: "",
      phone: "",
    }
    let isValid = true

    if (!formData.name.trim()) {
      errors.name = "Name is required"
      isValid = false
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required"
      isValid = false
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Please enter a valid email address"
      isValid = false
    }

    if (!formData.message.trim()) {
      errors.message = "Message is required"
      isValid = false
    }

    setFormErrors(errors)
    return isValid
  }


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {

      if (validateForm()) {
        // Send email using EmailJS
        await emailjs.send(
          'service_qkz5rud',
          'template_cvl7qoc',
          {
            to_name: "Victor",
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            phone_number: formData.phone,
            to_email: 'Victorphoswa@gmail.com'
          },
          'TDr_tiCDwB3gCED_w'
        );

        console.log("Form submitted:", formData);
        setFormSubmitted(true);
        setFormData({ name: "", email: "", message: "" , phone: ""});
        setSuccess('Your support request has been sent successfully. We will get back to you soon!');
        setTimeout(() => setFormSubmitted(false), 5000);
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setError('There was an error submitting your request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (formErrors[name as keyof typeof formErrors]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="bg-background/80 backdrop-blur-md fixed w-full z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <span
                className="text-2xl font-bold text-primary cursor-pointer relative group"
                onClick={() => scrollToSection("home")}
              >
                Techcommerce
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {["home", "services", "about"].map((item) => (
                <button key={item} onClick={() => scrollToSection(item)} className="relative group px-2 py-1">
                  <span className="relative z-10 text-foreground group-hover:text-primary capitalize transition-colors duration-300">
                    {item}
                  </span>
                  <span className="absolute inset-0 bg-primary/5 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300"></span>
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </button>
              ))}
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                Contact
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-foreground hover:text-primary transition-colors duration-300"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {["home", "services", "about"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-3 py-2 text-foreground hover:text-primary capitalize transition-colors duration-300 hover:bg-primary/5 rounded-lg"
                >
                  {item}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-3 py-2 bg-gray-900 text-white rounded-lg mt-2 hover:bg-gray-800 transition-colors duration-300"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-40 pb-20 bg-gradient-to-b from-background to-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="text-foreground">Innovation Across </span>
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Technology & Design
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Your ideas take shape with us.  We bring them to life through cutting-edge solutions across electronics, 
              IoT, fashion tech, and creative services.
            </p>
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-full hover:bg-primary/90 transition flex items-center gap-2 group mx-auto"
            >
              Start Your Project <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Technology, engineering, and creative services—all under one roof.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl bg-card transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative z-10 p-6">
                  <div className="mb-4 inline-block rounded-xl bg-background/80 backdrop-blur-sm p-3 transition-transform duration-300 group-hover:scale-110">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 transition-colors duration-300 group-hover:text-primary">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm transition-colors duration-300 group-hover:text-foreground">
                    {service.description}
                  </p>
                </div>
                <div className="absolute -right-16 -bottom-16 w-32 h-32 opacity-0 group-hover:opacity-10 transition-opacity duration-300">
                  <img src="/placeholder.svg?height=200&width=200" alt="" className="w-full h-full object-cover" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="about" className="py-20 pt-28 bg-gradient-to-b from-background to-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Why Choose Us?</h2>
              <div className="space-y-4">
                {[
                  "Expert Team, Diverse Skills",
                  "Innovative Tech Solutions",
                  "Seamless Project Delivery",
                  "Creative Design Approach",
                  "Custom Engineering Solutions",
                  "Industry-Leading Equipment",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 rounded-2xl bg-card shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-x-1 group"
                  >
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 transition-transform duration-300 group-hover:scale-110" />
                    <span className="text-card-foreground group-hover:text-primary transition-colors duration-300">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => scrollToSection("contact")}
                className="mt-8 bg-primary text-primary-foreground px-8 py-3 rounded-full hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center gap-2 group"
              >
                Start Your Project{" "}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-3xl transform rotate-3 transition-transform duration-300 group-hover:rotate-6"></div>
              <div  className="relative rounded-3xl shadow-xl w-full h-[400px] bg-white p-8 grid grid-cols-4 gap-4 items-center justify-items-center">
                {[
                  "react",
                  "nodejs",
                  "typescript",
                  "python",
                  "amazonwebservices",
                  "docker",
                  "kubernetes",
                  "mongodb",
                  "javascript",
                  "html5",
                  "css3",
                  "git",
                  "arduino",
                  "raspberrypi",
                  "circuit",
                  "chip",
                ].map((icon, index) => (
                  <div key={index} className="relative group text-4xl text-gray-700 hover:text-primary transition-colors duration-300 flex items-center justify-center">
                    {icon === "circuit" ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-12 h-12"
                      >
                        <path d="M18 16h-6l3.5-5h-7l-3 4.5h8l-3.5 5"></path>
                        <path d="M18 16l3-4.5h-6l3.5-5h-7l-3 4.5"></path>
                      </svg>
                    ) : icon === "chip" ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-12 h-12"
                      >
                        <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
                        <rect x="9" y="9" width="6" height="6"></rect>
                        <line x1="9" y1="1" x2="9" y2="4"></line>
                        <line x1="15" y1="1" x2="15" y2="4"></line>
                        <line x1="9" y1="20" x2="9" y2="23"></line>
                        <line x1="15" y1="20" x2="15" y2="23"></line>
                        <line x1="20" y1="9" x2="23" y2="9"></line>
                        <line x1="20" y1="14" x2="23" y2="14"></line>
                        <line x1="1" y1="9" x2="4" y2="9"></line>
                        <line x1="1" y1="14" x2="4" y2="14"></line>
                      </svg>
                    ) : (
                      <i className={`devicon-${icon}-plain colored group-hover:scale-125 transition-transform duration-300`} title={icon}></i>
                      
                    )}
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-sm px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">{icon}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24">
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7.5 12h-.75a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V10m6.75 2h.75a2 2 0 0 0 2-2V7.5a2 2 0 0 0-2-2h-3a2 2 0 0 0-2 2V10"
                  />
                </svg>
              </div>
              <p className="text-lg text-card-foreground mb-6">
                We recommend Techcommerce as a service provider because they are professional, experienced, provide
                quality solutions, and most importantly, offer excellent post-implementation support.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <span className="text-primary font-bold text-xl">TC</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">M.V Phoswa</h4>
                  <p className="text-sm text-muted-foreground">Founder & CEO</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 pt-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Get in Touch</h2>
              <p className="text-muted-foreground">Ready to start your project? Contact us today!</p>
            </div>
            {formSubmitted ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-green-800 mb-2">Thank You!</h3>
                <p className="text-green-700">Your message has been sent successfully. We'll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`mt-1 block w-full px-4 py-3 rounded-xl border bg-white/5 backdrop-blur-sm transition-all duration-300 
                      ${
                        formErrors.name
                          ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                          : "border-gray-200 focus:border-primary focus:ring-primary hover:border-gray-300"
                      } shadow-sm focus:ring-2 focus:ring-opacity-20`}
                    placeholder="Enter your name"
                  />
                  {formErrors.name && <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`mt-1 block w-full px-4 py-3 rounded-xl border bg-white/5 backdrop-blur-sm transition-all duration-300 
                      ${
                        formErrors.name
                          ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                          : "border-gray-200 focus:border-primary focus:ring-primary hover:border-gray-300"
                      } shadow-sm focus:ring-2 focus:ring-opacity-20`}
                    placeholder="Enter your email"
                  />
                  {formErrors.email && <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`mt-1 block w-full px-4 py-3 rounded-xl border bg-white/5 backdrop-blur-sm transition-all duration-300 
                      ${
                        formErrors.phone
                          ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                          : "border-gray-200 focus:border-primary focus:ring-primary hover:border-gray-300"
                      } shadow-sm focus:ring-2 focus:ring-opacity-20`}
                    placeholder="Enter your phone number"
                  />
                  {formErrors.phone && <p className="mt-1 text-sm text-red-600">{formErrors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`mt-1 block w-full px-4 py-3 rounded-xl border bg-white/5 backdrop-blur-sm transition-all duration-300 
                      ${
                        formErrors.message
                          ? "border-red-300 focus:border-red-500 focus:ring-red-500"
                          : "border-gray-200 focus:border-primary focus:ring-primary hover:border-gray-300"
                      } shadow-sm focus:ring-2 focus:ring-opacity-20 resize-none`}
                    placeholder="Enter your message"
                  ></textarea>
                  {formErrors.message && <p className="mt-1 text-sm text-red-600">{formErrors.message}</p>}
                </div>
                <button
                  type="submit"
                  className="w-full bg-gray-900 text-white px-6 py-4 rounded-xl hover:bg-gray-800 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg flex items-center justify-center gap-2 group"
                >
                  Send Message <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted text-muted-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold text-foreground mb-4">Techcommerce</h3>
              <p className="text-sm">Transforming businesses through technology and innovation.</p>
              <div className="flex space-x-4 mt-4">
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-2">
                {services.slice(0, 4).map((service, index) => (
                  <li key={index} className="hover:text-primary cursor-pointer transition">
                    {service.title}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2">
                {["About Us", "Careers", "Blog", "Contact"].map((item, index) => (
                  <li key={index} className="hover:text-primary cursor-pointer transition">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-4">Contact</h4>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <Mail size={16} className="mr-2" /> support@techcommerce.site
                </li>
                <li className="flex items-center">
                  <Mail size={16} className="mr-2" /> Victorphoswa@gmail.com
                </li>
                <li className="flex items-center">
                  <Phone size={16} className="mr-2" /> +27 (76) 196 1643
                </li>
                <li className="flex items-center">
                  <Phone size={16} className="mr-2" /> +27 (67) 215 7760
                </li>
                <li className="flex items-center">
                  <MapPin size={16} className="mr-2" /> Johannesburg, Gauteng, South Africa
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-12 pt-8 text-center">
            <p>&copy; {new Date().getFullYear()} Techcommerce. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

