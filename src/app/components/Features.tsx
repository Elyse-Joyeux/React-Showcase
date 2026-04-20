import { motion } from "motion/react";
import { Zap, Component, RefreshCw, Code2, Blocks, Sparkles } from "lucide-react";
import { Card } from "./ui/card";

const features = [
  {
    icon: Component,
    title: "Declarative",
    description: "React makes it painless to create interactive UIs. Design simple views for each state in your application.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Blocks,
    title: "Component-Based",
    description: "Build encapsulated components that manage their own state, then compose them to make complex UIs.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: RefreshCw,
    title: "Learn Once, Write Anywhere",
    description: "Develop new features without rewriting existing code. React can also render on the server using Node.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Zap,
    title: "Fast Refresh",
    description: "See your changes instantly without losing component state. Fast Refresh provides a great development experience.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Code2,
    title: "JSX Syntax",
    description: "Write markup and logic together in the same file. JSX produces React elements in a familiar syntax.",
    gradient: "from-indigo-500 to-blue-500",
  },
  {
    icon: Sparkles,
    title: "Rich Ecosystem",
    description: "Tap into a vast ecosystem of libraries, tools, and extensions built by the React community.",
    gradient: "from-yellow-500 to-orange-500",
  },
];

export function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
            Why Choose React?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Powerful features that make building modern web applications a breeze
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-shadow duration-300 border-2 hover:border-gray-200">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
