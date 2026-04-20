import { motion } from "motion/react";
import { TrendingUp, Users, Package, Globe } from "lucide-react";

const stats = [
  {
    icon: Package,
    value: "18M+",
    label: "Weekly Downloads",
    description: "on npm registry",
    color: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    icon: Users,
    value: "220K+",
    label: "GitHub Stars",
    description: "and growing",
    color: "text-purple-600",
    bg: "bg-purple-100",
  },
  {
    icon: Globe,
    value: "14M+",
    label: "Active Projects",
    description: "built with React",
    color: "text-green-600",
    bg: "bg-green-100",
  },
  {
    icon: TrendingUp,
    value: "96%",
    label: "Developer Satisfaction",
    description: "from State of JS",
    color: "text-orange-600",
    bg: "bg-orange-100",
  },
];

export function Stats() {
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
            Trusted by Millions
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            React powers some of the world's most popular websites and applications
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <motion.div
                  className={`w-16 h-16 ${stat.bg} rounded-2xl flex items-center justify-center mx-auto mb-4`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Icon className={`w-8 h-8 ${stat.color}`} />
                </motion.div>
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-lg font-semibold text-gray-700 mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-500">
                  {stat.description}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Company logos section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <p className="text-center text-sm text-gray-500 mb-8">
            USED BY LEADING COMPANIES
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            <div className="text-2xl font-bold text-gray-700">Facebook</div>
            <div className="text-2xl font-bold text-gray-700">Instagram</div>
            <div className="text-2xl font-bold text-gray-700">Netflix</div>
            <div className="text-2xl font-bold text-gray-700">Airbnb</div>
            <div className="text-2xl font-bold text-gray-700">Uber</div>
            <div className="text-2xl font-bold text-gray-700">Discord</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
