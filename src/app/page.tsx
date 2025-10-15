
"use client"

import { useState } from "react"
import { ChevronRight, ArrowRight, Linkedin, Twitter } from "lucide-react"

export default function Home() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const projects = [
    {
      id: 1,
      title: "Corporate Tax Advisory",
      category: "Financial Projects",
      description: "Comprehensive tax planning and compliance solutions for enterprises.",
      image: "/quick.jpeg",
    },
    {
      id: 2,
      title: "SME Accounting Automation",
      category: "Financial Projects",
      description: "End-to-end bookkeeping and reporting systems for small businesses.",
      image: "/1.jpg",
    },
    {
      id: 3,
      title: "Audit & Compliance Review",
      category: "Financial Projects",
      description: "Thorough internal audits to ensure regulatory adherence.",
      image: "/3.jpg",
    },
  ]

  const services = [
    {
      number: "01",
      title: "Financial Consulting",
      description: "Expert guidance to help you plan, strategize, and grow your financial future with confidence.",
    },
    {
      number: "02",
      title: "Bookkeeping",
      description: "Accurate and organized record-keeping to manage your accounts and streamline financial reporting.",
    },
    {
      number: "03",
      title: "Auditing",
      description: "Thorough and compliant audits to ensure transparency, accuracy, and financial integrity.",
    },
  ]

  const testimonials = [
    {
      name: "David Thompson",
      role: "Owner, Thompson Trading Co.",
      text: "Their financial expertise has helped us cut costs and stay compliant. Truly reliable and professional service.",
    },
    {
      name: "Ayesha Malik",
      role: "Founder, BrightStart Enterprises",
      text: "They streamlined our bookkeeping and provided valuable financial guidance. Highly recommended for any growing business.",
    },
    {
      name: "Jonathan Reed",
      role: "CFO, Global Manufacturing Ltd.",
      text: "Their auditing and consulting services brought clarity and confidence to our financial operations.",
    },
  ]

  const teamMembers = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Lead Financial Consultant",
      image: "/professional-woman-financial-consultant.jpg",
      bio: "15+ years of experience in financial strategy and business growth.",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Senior Auditor",
      image: "/professional-man-senior-auditor.jpg",
      bio: "Expert in compliance and financial auditing across multiple industries.",
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Bookkeeping Specialist",
      image: "/professional-woman-bookkeeper.jpg",
      bio: "Specialized in streamlining accounting processes and financial reporting.",
    },
    {
      id: 4,
      name: "James Wilson",
      role: "Tax Advisor",
      image: "/professional-man-tax-advisor.jpg",
      bio: "Dedicated to maximizing tax efficiency and minimizing liabilities.",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">QuickStats</div>
          <div className="hidden md:flex gap-8">
            <a href="#services" className="text-sm hover:text-primary transition">
              Services
            </a>
            <a href="#projects" className="text-sm hover:text-primary transition">
              Financial Projects
            </a>
            <a href="#about" className="text-sm hover:text-primary transition">
              About
            </a>
            <a href="#contact" className="text-sm hover:text-primary transition">
              Contact
            </a>
          </div>
          <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:opacity-90 transition">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-balance">
                Crafting Financial <span className="text-primary">Excellence</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                We provide reliable accounting, tax, and financial advisory services that support long-term business growth.
              </p>
              <button className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition">
                Explore Our Services <ArrowRight size={20} />
              </button>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl overflow-hidden">
              <img src="/3.jpg" alt="Financial consultation" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 md:py-32 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Comprehensive financial solutions tailored to your business goals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.number}
                className="p-8 bg-background rounded-xl border border-border hover:border-primary/50 transition group"
              >
                <div className="text-5xl font-bold text-primary/20 mb-4 group-hover:text-primary/40 transition">
                  {service.number}
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Financial Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              A showcase of our impactful financial solutions across industries.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className="relative h-64 rounded-xl overflow-hidden mb-4 bg-muted">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium flex items-center gap-2">
                      View Details <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-primary font-semibold uppercase tracking-wide">{project.category}</p>
                  <h3 className="text-xl font-semibold group-hover:text-primary transition">{project.title}</h3>
                  <p className="text-muted-foreground">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="about" className="py-20 md:py-32 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 text-balance">What Our Clients Say</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="p-8 bg-primary-foreground/10 rounded-xl backdrop-blur-sm border border-primary-foreground/20"
              >
                <p className="text-lg mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-primary-foreground/80">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Experienced professionals dedicated to delivering exceptional financial results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="group rounded-xl overflow-hidden bg-secondary/30 border border-border hover:border-primary/50 transition"
              >
                <div className="relative h-64 overflow-hidden bg-muted">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-1">{member.name}</h3>
                  <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{member.bio}</p>
                  <div className="flex gap-3">
                    <button className="p-2 rounded-lg bg-background hover:bg-primary hover:text-primary-foreground transition">
                      <Linkedin size={18} />
                    </button>
                    <button className="p-2 rounded-lg bg-background hover:bg-primary hover:text-primary-foreground transition">
                      <Twitter size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Ready to Optimize Your Finances?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's work together to improve your financial health and achieve sustainable growth.
          </p>
          <button className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition">
            Contact Us <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 border-t border-primary/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">QuickStats</h3>
              <p className="text-sm text-primary-foreground/80">Providing financial excellence since 2020.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Financial Consulting
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Bookkeeping
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Auditing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary-foreground transition">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/80">
            <p>© 2025 QuickStats. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
