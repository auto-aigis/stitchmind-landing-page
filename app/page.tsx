"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import {
  Sparkles,
  FileText,
  Repeat,
  BarChart3,
  Ruler,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular: boolean;
  cta: string;
}

interface Step {
  number: string;
  title: string;
  description: string;
}

interface FaqItem {
  question: string;
  answer: string;
  value: string;
}

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features: Feature[] = [
    {
      icon: <FileText className="h-6 w-6 text-purple-600" />,
      title: "Pattern Decoder",
      description:
        "Paste any pattern and our NLP engine translates cryptic abbreviations into plain-English, row-by-row instructions you can actually follow.",
    },
    {
      icon: <Repeat className="h-6 w-6 text-purple-600" />,
      title: "Smart Yarn Substitution",
      description:
        "Get intelligent yarn swap suggestions based on weight, fiber content, gauge, and budget — no more guesswork at the craft store.",
    },
    {
      icon: <BarChart3 className="h-6 w-6 text-purple-600" />,
      title: "WIP Tracker",
      description:
        "Track all your works-in-progress in one place with progress bars, notes, and reminders to pick up where you left off.",
    },
    {
      icon: <Ruler className="h-6 w-6 text-purple-600" />,
      title: "Adaptive Sizing",
      description:
        "Automatically adjust pattern sizing on the fly. Enter your measurements and StitchMind recalculates stitch counts instantly.",
    },
    {
      icon: <Sparkles className="h-6 w-6 text-purple-600" />,
      title: "Tricky Step Flagging",
      description:
        "AI identifies complex techniques in your pattern and provides extra guidance, video references, and tips before you get stuck.",
    },
    {
      icon: <CheckCircle2 className="h-6 w-6 text-purple-600" />,
      title: "Yarn Calculator",
      description:
        "Precise yardage calculations for any project size — never run out mid-project or over-buy skeins again.",
    },
  ];

  const steps: Step[] = [
    {
      number: "01",
      title: "Upload or Paste Your Pattern",
      description:
        "Drop in any pattern — PDF, image, or plain text. StitchMind accepts all common formats crafters use.",
    },
    {
      number: "02",
      title: "AI Decodes & Translates",
      description:
        "Our NLP engine parses abbreviations, identifies techniques, and generates clear row-by-row instructions in plain English.",
    },
    {
      number: "03",
      title: "Personalize & Craft",
      description:
        "Adjust sizing, swap yarns, and start crafting with confidence. Track progress and get help on tricky steps as you go.",
    },
  ];

  const pricingTiers: PricingTier[] = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for trying StitchMind on a single project.",
      features: [
        "3 pattern decodes per month",
        "Basic abbreviation translation",
        "1 active WIP tracker",
        "Community support",
      ],
      popular: false,
      cta: "Get Started Free",
    },
    {
      name: "Pro",
      price: "$9",
      period: "per month",
      description: "For dedicated crafters who want the full AI experience.",
      features: [
        "Unlimited pattern decodes",
        "Smart yarn substitution",
        "Unlimited WIP tracking",
        "Adaptive sizing",
        "Tricky step flagging",
        "Yarn calculator",
        "Priority support",
      ],
      popular: true,
      cta: "Start Pro Trial",
    },
    {
      name: "Studio",
      price: "$24",
      period: "per month",
      description: "For pattern designers and craft group leaders.",
      features: [
        "Everything in Pro",
        "Batch pattern processing",
        "Pattern sharing & collaboration",
        "Custom abbreviation libraries",
        "Analytics dashboard",
        "API access",
        "Dedicated support",
      ],
      popular: false,
      cta: "Start Studio Trial",
    },
  ];

  const faqs: FaqItem[] = [
    {
      question: "What pattern formats does StitchMind support?",
      answer:
        "StitchMind accepts plain text, PDFs, and images. You can paste directly, upload files, or even snap a photo of a printed pattern. Our AI handles the rest.",
      value: "item-1",
    },
    {
      question: "Does it work for both knitting and crochet?",
      answer:
        "Yes! StitchMind understands abbreviations and techniques for both knitting and crochet patterns, including specialty stitches and international notation systems.",
      value: "item-2",
    },
    {
      question: "How accurate are the yarn substitution suggestions?",
      answer:
        "Our suggestions are based on weight, fiber content, gauge, drape, and yardage data from thousands of yarns. We always recommend swatching, but our matches are highly reliable.",
      value: "item-3",
    },
    {
      question: "Can I use StitchMind offline?",
      answer:
        "StitchMind is a web app that requires an internet connection for AI processing. However, decoded patterns can be saved for offline reference in your browser.",
      value: "item-4",
    },
    {
      question: "Is my pattern data private?",
      answer:
        "Absolutely. Your uploaded patterns are encrypted and never shared. We do not use your patterns to train our models without explicit consent.",
      value: "item-5",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-purple-600" />
              <span className="text-xl font-bold text-gray-900">StitchMind</span>
            </div>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Features
              </a>
              <a href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                How It Works
              </a>
              <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Pricing
              </a>
              <a href="#faq" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                FAQ
              </a>
              <Separator orientation="vertical" className="h-6" />
              <a href="/login">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </a>
              <a href="/register">
                <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                  Get Started
                </Button>
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-100 px-4 pb-4">
            <div className="flex flex-col gap-3">
              <a href="#features" className="text-sm text-gray-600 py-2" onClick={() => setMobileMenuOpen(false)}>
                Features
              </a>
              <a href="#how-it-works" className="text-sm text-gray-600 py-2" onClick={() => setMobileMenuOpen(false)}>
                How It Works
              </a>
              <a href="#pricing" className="text-sm text-gray-600 py-2" onClick={() => setMobileMenuOpen(false)}>
                Pricing
              </a>
              <a href="#faq" className="text-sm text-gray-600 py-2" onClick={() => setMobileMenuOpen(false)}>
                FAQ
              </a>
              <Separator />
              <div className="flex gap-3 pt-2">
                <a href="/login" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Sign In
                  </Button>
                </a>
                <a href="/register" className="flex-1">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    Get Started
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 text-purple-700 bg-purple-50 border-purple-200">
            AI-Powered Craft Companion
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 max-w-4xl mx-auto leading-tight">
            Turn confusing patterns into clear, personalized{" "}
            <span className="text-purple-600">knitting & crochet plans</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            StitchMind uses AI to decode pattern abbreviations, suggest yarn substitutions, track your projects, and generate plain-English instructions from any pattern.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/register">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <a href="#how-it-works">
              <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
                See How It Works
              </Button>
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-500">No credit card required. Free plan available forever.</p>

          {/* Hero visual */}
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100 p-8 sm:p-12">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-left">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Pattern Input</p>
                  <p className="text-sm font-mono text-gray-700 leading-relaxed">
                    Row 1: K2, *YO, SSK, K4, K2tog, YO* rep to last 2 sts, K2
                  </p>
                  <p className="text-sm font-mono text-gray-700 mt-1">
                    Row 2: P across
                  </p>
                  <p className="text-sm font-mono text-gray-700 mt-1">
                    Row 3: K2, *K1, YO, SSK, K2, K2tog, YO, K1* rep...
                  </p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-sm border border-purple-200 text-left">
                  <p className="text-xs font-semibold text-purple-600 uppercase tracking-wide mb-3">StitchMind Output</p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    <span className="font-semibold">Row 1:</span> Knit 2 stitches. Then repeat this section: yarn over, slip-slip-knit decrease, knit 4, knit 2 together decrease, yarn over. Repeat until 2 stitches remain, then knit 2.
                  </p>
                  <Badge variant="secondary" className="mt-3 text-amber-700 bg-amber-50 border-amber-200 text-xs">
                    ⚠️ SSK can be tricky — tap for video
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 text-purple-700 bg-purple-50 border-purple-200">
              Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Everything you need to craft with confidence
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              StitchMind doesn{"'"}t replace the crafter — it empowers them with AI tools designed for real crafting workflows.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-gray-200 hover:border-purple-200 transition-colors">
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-purple-50 flex items-center justify-center mb-2">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 text-purple-700 bg-purple-50 border-purple-200">
              How It Works
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Three steps to pattern clarity
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              From confusing abbreviations to clear instructions in seconds.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="text-center">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-purple-100 text-purple-700 text-2xl font-bold mb-6">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="/register">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                Try It Now — Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 text-purple-700 bg-purple-50 border-purple-200">
              Pricing
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Simple, crafter-friendly pricing
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Start free. Upgrade when you{"'"}re ready for unlimited pattern magic.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier) => (
              <Card
                key={tier.name}
                className={`relative ${
                  tier.popular ? "border-purple-300 shadow-lg scale-105" : "border-gray-200"
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-purple-600 text-white">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <CardDescription>{tier.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                    <span className="text-gray-500 ml-1">/{tier.period}</span>
                  </div>
                  <ul className="space-y-3 text-left">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <a href="/register" className="w-full">
                    <Button
                      className={`w-full ${
                        tier.popular ? "bg-purple-600 hover:bg-purple-700" : ""
                      }`}
                      variant={tier.popular ? "default" : "outline"}
                    >
                      {tier.cta}
                    </Button>
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 text-purple-700 bg-purple-50 border-purple-200">
              FAQ
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Frequently asked questions
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq) => (
              <AccordionItem key={faq.value} value={faq.value}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-gray-600">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-600 to-purple-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Ready to decode your next pattern?
          </h2>
          <p className="mt-4 text-lg text-purple-100 max-w-2xl mx-auto">
            Join thousands of crafters who{"'"}ve traded frustration for flow. Start with StitchMind today — it{"'"}s free.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/register">
              <Button size="lg" className="bg-white text-purple-700 hover:bg-gray-100 px-8 py-6 text-lg font-semibold">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <a href="/login">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg">
                Sign In
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-purple-600" />
              <span className="text-lg font-bold text-gray-900">StitchMind</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href="#features" className="hover:text-gray-900 transition-colors">Features</a>
              <a href="#pricing" className="hover:text-gray-900 transition-colors">Pricing</a>
              <a href="#faq" className="hover:text-gray-900 transition-colors">FAQ</a>
              <a href="/login" className="hover:text-gray-900 transition-colors">Sign In</a>
            </div>
            <p className="text-sm text-gray-400">
              © 2024 StitchMind. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}