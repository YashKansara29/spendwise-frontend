import { Card } from "./ui/card";
import {
  Shield,
  Zap,
  CheckCircle2,
  Target,
  Award,
} from "lucide-react";

const milestones = [
  {
    year: "2025",
    title: "Founded",
    description: "SpendWise was born with a vision to make personal finance accessible to everyone.",
  },
  {
    year: "2025",
    title: "First 1,000 Users",
    description: "Reached our first milestone with users across 15 countries.",
  },
  {
    year: "2025",
    title: "Expense AI Integration",
    description: "Launched intelligent insights powered by machine learning.",
  },
  {
    year: "2026",
    title: "Mobile App Launch",
    description: "Bringing SpendWise to iOS and Android platforms.",
  },
];

const team = [
  {
    name: "Yash Kansara",
    role: "Founder & CEO",
    bio: "Former fintech executive with 10+ years building financial products.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    name: "None",
    role: "CTO",
    bio: "Full-stack engineer passionate about creating seamless user experiences.",
    image:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    name: "None",
    role: "Head of Design",
    bio: "UI/UX designer dedicated to making finance intuitive and beautiful.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    name: "None",
    role: "Head of Product",
    bio: "Product leader focused on user-centric features and innovation.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  },
];

const values = [
  {
    icon: Shield,
    title: "Security",
    description: "Your financial data is encrypted and protected with bank-level security.",
    color: "blue",
  },
  {
    icon: Zap,
    title: "Simplicity",
    description: "Complex finance made simple. Track, analyze, and optimize with ease.",
    color: "green",
  },
  {
    icon: CheckCircle2,
    title: "Transparency",
    description: "No hidden fees. No surprises. Just honest, straightforward finance tracking.",
    color: "purple",
  },
];

const stats = [
  { value: "10K+", label: "Active Users" },
  { value: "$5M+", label: "Money Tracked" },
  { value: "50K+", label: "Transactions" },
  { value: "4.9/5", label: "User Rating" },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-white scroll-mt-20">
      <div className="container mx-auto px-6">
        {/* Mission Section */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Target className="size-4" />
            <span className="text-sm">Our Mission</span>
          </div>
          <h2 className="text-4xl md:text-5xl mb-6">
            Empowering Smarter Spending
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            SpendWise is a personal finance tracker designed to help individuals and
            families take control of their expenses, achieve financial goals, and make
            informed money decisions with confidence.
          </p>
          <div className="relative w-full max-w-3xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=800&h=600&fit=crop"
              alt="Team collaboration"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto mb-20">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at SpendWise
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              const colorMap: Record<string, string> = {
                blue: "bg-blue-100 text-blue-600",
                green: "bg-green-100 text-green-600",
                purple: "bg-purple-100 text-purple-600",
              };

              return (
                <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
                  <div className={`inline-flex p-4 rounded-2xl ${colorMap[value.color]} mb-6`}>
                    <Icon className="size-8" />
                  </div>
                  <h3 className="mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Our Journey</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Key milestones in building the future of personal finance
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2" />

              {milestones.map((milestone, index) => (
                <div key={index} className="relative mb-12 md:mb-16 last:mb-0">
                  <div className={`md:flex items-center ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                    {/* Content */}
                    <div className="md:w-1/2 md:px-8">
                      <Card className={`p-6 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm mb-3">
                          <Award className="size-3" />
                          {milestone.year}
                        </div>
                        <h3 className="mb-2">{milestone.title}</h3>
                        <p className="text-muted-foreground">{milestone.description}</p>
                      </Card>
                    </div>

                    {/* Circle marker */}
                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 size-4 bg-primary rounded-full border-4 border-white shadow-lg" />

                    {/* Spacer */}
                    <div className="hidden md:block md:w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Meet Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate professionals dedicated to your financial success
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-1">{member.name}</h3>
                  <div className="text-sm text-primary mb-3">{member.role}</div>
                  <p className="text-sm text-muted-foreground">{member.bio}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
