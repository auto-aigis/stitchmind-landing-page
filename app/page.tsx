"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import {
  Scissors,
  Sparkles,
  Ruler,
  Upload,
  Zap,
  Printer,
  Check,
  ArrowRight,
  Brain,
  Calculator,
  Clock,
  Users,
} from "lucide-react";
import { useState } from "react";

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  badge: string | null;
}

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface Step {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface FAQItem {
  value: string;
  question: string;
  answer: string;
}

export default function Page() {
  const [email, setEmail] = useState("");

  const features: Feature[] = [
    {
      icon: <Brain className="h-6 w-6 text-purple-600" />,
      title: "AI Pattern Parsing",
      description:
        "Paste any knitting or crochet pattern in plain text. Our NLP engine understands abbreviations, stitch counts, row repeats, and shaping instructions automatically.",
    },
    {
      icon: <Calculator className="h-6 w-6 text-purple-600" />,
      title: "Instant Recalculation",
      description:
        "Enter your gauge swatch measurements and get every stitch count, row count, and yarn yardage recalculated in seconds. No more spreadsheets.",
    },
    {
      icon: <Ruler className="h-6 w-6 text-purple-600" />,
      title: "Custom Sizing",
      description:
        "Want a different size? Input your desired finished dimensions and StitchMind adjusts the entire pattern — including shaping — to fit perfectly.",
    },
    {
      icon: <Sparkles className="h-6 w-6 text-purple-600" />,
      title: "Yarn Substitution",
      description:
        "Switching from worsted to DK? From acrylic to merino? StitchMind recalculates everything based on your new yarn weight and properties.",
    },
    {
      icon: <Printer className="h-6 w-6 text-purple-600" />,
      title: "Printer-Ready Output",
      description:
        "Get a clean, formatted, printer-ready version of your recalculated pattern. Share it, save it, or print it for your project bag.",
    },
    {
      icon: <Zap className="h-6 w-6 text-purple-600" />,
      title: "Works in Seconds",
      description:
        "What used to take 1-3 hours of manual math now takes under 30 seconds. More time knitting, less time calculating.",
    },
  ];

  const steps: Step[] = [
    {
      number: "01",
      icon: <Upload className="h-8 w-8 text-white" />,
      title: "Paste Your Pattern",
      description:
        "Copy-paste any written knitting or crochet pattern into StitchMind. We understand thousands of abbreviations and pattern formats.",
    },
    {
      number: "02",
      icon: <Ruler className="h-8 w-8 text-white" />,
      title: "Enter Your Gauge",
      description:
        "Input your gauge swatch measurements, your yarn weight, or your desired finished dimensions. Tell us what you want to change.",
    },
    {
      number: "03",
      icon: <Sparkles className="h-8 w-8 text-white" />,
      title: "Get Your Pattern",
      description:
        "In seconds, receive a fully recalculated pattern with updated stitch counts, row counts, yardage estimates, and sizing — ready to use.",
    },
  ];

  const pricingTiers: PricingTier[] = [
    {
      name: "Starter",
      price: "Free",
      period: "",
      description: "Perfect for trying StitchMind on your next project",
      features: [
        "3 pattern recalculations per month",
        "Basic gauge conversion",
        "Standard yarn weights",
        "PDF export",
      ],
      highlighted: false,
      badge: null,
    },
    {
      name: "Maker",
      price: "$9",
      period: "/month",
      description: "For active crafters who substitute yarn regularly",
      features: [
        "Unlimited recalculations",
        "Advanced sizing adjustments",
        "All yarn weights supported",
        "Pattern history & saves",
        "Priority AI processing",
        "Custom measurement profiles",
      ],
      highlighted: true,
      badge: "Most Popular",
    },
    {
      name: "Designer",
      price: "$24",
      period: "/month",
      description: "For pattern designers and yarn shop owners",
      features: [
        "Everything in Maker",
        "Batch pattern processing",
        "Multi-size grading",
        "API access",
        "White-label exports",
        "Priority support",
      ],
      highlighted: false,
      badge: null,
    },
  ];

  const faqItems: FAQItem[] = [
    {
      value: "item-1",
      question: "What pattern formats does StitchMind support?",
      answer:
        "StitchMind works with any plain-text written pattern — the kind you find in books, magazines, PDFs, or on Ravelry. Just copy-paste the text. We support standard abbreviations for both knitting (k, p, yo, k2tog, ssk, etc.) and crochet (sc, dc, hdc, tr, etc.) in US and UK terminology.",
    },
    {
      value: "item-2",
      question: "How accurate are the recalculations?",
      answer:
        "Our AI has been trained on thousands of patterns and achieves 98%+ accuracy on stitch count recalculations. We recommend always knitting a gauge swatch with your substituted yarn to verify. StitchMind handles complex shaping, cables, lace repeats, and colorwork pattern adjustments.",
    },
    {
      value: "item-3",
      question: "Can I use this for crochet patterns too?",
      answer:
        "Absolutely! StitchMind works equally well with knitting and crochet patterns. Our NLP engine understands both crafts, including amigurumi, Tunisian crochet, and specialty techniques.",
    },
    {
      value: "item-4",
      question: "What if the pattern uses unusual abbreviations?",
      answer:
        "StitchMind recognizes thousands of standard and non-standard abbreviations. If it encounters something unfamiliar, it will highlight the term and ask you to clarify — then remember it for future patterns.",
    },
    {
      value: "item-5",
      question: "Is there a mobile app?",
      answer:
        "StitchMind is a responsive web app that works beautifully on any device — phone, tablet, or desktop. No download required. Just open your browser and paste your pattern.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Scissors className="h-6 w-6 text-purple-600" />
              <span className="text-xl font-bold text-gray-900">StitchMind</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">
                How It Works
              </a>
              <a href="#pricing" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">
                Pricing
              </a>
              <a href="#faq" className="text-sm text-gray-600 hover:text-purple-600 transition-colors">
                FAQ
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" className="text-sm">
                Log In
              </Button>
              <Button className="bg-purple-600 hover:bg-purple-700 text-sm">
                Get Started Free
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-purple-100 text-purple-700 hover:bg-purple-100 border-purple-200">
              <Sparkles className="h-3 w-3 mr-1" />
              AI-Powered Pattern Recalculation
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Paste any pattern.{" "}
              <span className="text-purple-600">AI recalculates it</span> for your yarn, your gauge, your size.
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Stop spending hours on manual math when substituting yarn or resizing a garment. StitchMind parses your pattern and recalculates everything in seconds.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-base px-8 py-6">
                Start Free — No Card Required
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 py-6">
                See It In Action
              </Button>
            </div>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>30 seconds vs 3 hours</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                <span>Loved by 10K+ crafters</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="h-4 w-4" />
                <span>98% accuracy</span>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="mt-16 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100 p-6 sm:p-10 shadow-xl shadow-purple-100/50">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                    <span className="text-xs text-gray-400 ml-2">Original Pattern</span>
                  </div>
                  <div className="space-y-2 text-xs font-mono text-gray-600">
                    <p>Gauge: 20 sts x 28 rows = 4{"\""}in St st</p>
                    <p>CO 90 sts.</p>
                    <p>Work in St st for 14{"\""}.</p>
                    <p>Shape armhole: BO 4 sts at beg of next 2 rows.</p>
                    <p>Dec 1 st each side every RS row 5 times.</p>
                    <p>Continue on 72 sts until 22{"\""}from CO.</p>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-5 border border-purple-200 shadow-sm ring-2 ring-purple-100">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="h-3.5 w-3.5 text-purple-600" />
                    <span className="text-xs text-purple-600 font-medium">Recalculated for YOUR gauge</span>
                  </div>
                  <div className="space-y-2 text-xs font-mono text-gray-600">
                    <p className="text-purple-700">Your Gauge: 16 sts x 22 rows = 4{"\""}in St st</p>
                    <p className="text-purple-700">CO 72 sts.</p>
                    <p>Work in St st for 14{"\""}.</p>
                    <p className="text-purple-700">Shape armhole: BO 3 sts at beg of next 2 rows.</p>
                    <p className="text-purple-700">Dec 1 st each side every RS row 4 times.</p>
                    <p className="text-purple-700">Continue on 58 sts until 22{"\""}from CO.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator className="max-w-7xl mx-auto" />

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-100 border-purple-200">
              Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Everything you need to recalculate any pattern
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              StitchMind handles the complex math so you can focus on what you love — creating beautiful things with yarn.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-gray-200 hover:border-purple-200 hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-purple-50 flex items-center justify-center mb-2">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm text-gray-600 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-100 border-purple-200">
              How It Works
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Three steps. Thirty seconds. Done.
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              No sign-up friction, no complicated UI. Just paste, input, and go.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-purple-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-200">
                    {step.icon}
                  </div>
                  <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">
                    Step {step.number}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 right-0 translate-x-1/2 w-8">
                    <ArrowRight className="h-5 w-5 text-purple-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator className="max-w-7xl mx-auto" />

      {/* Social Proof */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-purple-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Crafters are saving hours every week
            </h2>
            <p className="text-lg text-gray-600">
              Join thousands of knitters and crocheters who stopped dreading yarn substitution math.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                quote: "I used to spend an entire evening recalculating patterns when I substituted yarn. StitchMind does it in literally 20 seconds. Game changer.",
                author: "Sarah M.",
                role: "Knitter, 15 years",
              },
              {
                quote: "As a pattern designer, I use StitchMind to grade my patterns into multiple sizes. What took me a full day now takes minutes.",
                author: "Elena K.",
                role: "Pattern Designer",
              },
              {
                quote: "Finally someone built this! I have bins of yarn that never matched any pattern gauge. Now I can use ALL of my stash.",
                author: "Mika T.",
                role: "Crocheter & Yarn Hoarder",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="border-purple-100 bg-white">
                <CardContent className="pt-6">
                  <p className="text-gray-700 text-sm leading-relaxed italic mb-4">
                    {"\""}{testimonial.quote}{"\""}
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-200 flex items-center justify-center">
                      <span className="text-sm font-bold text-purple-700">
                        {testimonial.author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{testimonial.author}</p>
                      <p className="text-xs text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-100 border-purple-200">
              Pricing
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Simple pricing for every crafter
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start free. Upgrade when you need unlimited recalculations.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier, index) => (
              <Card
                key={index}
                className={`relative ${
                  tier.highlighted
                    ? "border-purple-300 shadow-xl shadow-purple-100/50 scale-105"
                    : "border-gray-200"
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-purple-600 text-white hover:bg-purple-600">
                      {tier.badge}
                    </Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                    <span className="text-gray-500">{tier.period}</span>
                  </div>
                  <ul className="space-y-3 text-left">
                    {tier.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-purple-600 mt-0.5 shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    className={`w-full ${
                      tier.highlighted
                        ? "bg-purple-600 hover:bg-purple-700"
                        : "bg-gray-900 hover:bg-gray-800"
                    }`}
                  >
                    {tier.price === "Free" ? "Get Started Free" : "Start 14-Day Trial"}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Separator className="max-w-7xl mx-auto" />

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-100 border-purple-200">
              FAQ
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Frequently asked questions
            </h2>
          </div>
          <Accordion className="w-full">
            {faqItems.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger className="text-left font-medium">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-600 to-purple-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Stop doing pattern math by hand
          </h2>
          <p className="text-lg text-purple-100 mb-8 max-w-2xl mx-auto">
            Join 10,000+ crafters who recalculate patterns in seconds instead of hours. Start free — no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full sm:flex-1 px-4 py-3 rounded-lg text-sm bg-white/10 border border-white/20 text-white placeholder:text-purple-200 focus:outline-none focus:ring-2 focus:ring-white/30"
            />
            <Button size="lg" className="w-full sm:w-auto bg-white text-purple-700 hover:bg-purple-50 font-semibold">
              Get Started Free
            </Button>
          </div>
          <p className="text-xs text-purple-200 mt-4">
            Free plan includes 3 recalculations per month. No credit card needed.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Scissors className="h-5 w-5 text-purple-400" />
              <span className="text-lg font-bold text-white">StitchMind</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                Support
              </a>
              <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                Blog
              </a>
            </div>
            <p className="text-sm text-gray-500">
              {"© 2024 StitchMind. All rights reserved."}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}