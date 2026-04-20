import { motion } from "motion/react";
import { Code, Play } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

export function CodeExample() {
  return (
    <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-4">
            <Code className="w-4 h-4" />
            <span className="text-sm font-medium">Simple & Elegant</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900">
            See React in Action
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Clean, readable code that's easy to understand and maintain
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Tabs defaultValue="component" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="component">Component</TabsTrigger>
              <TabsTrigger value="hooks">Hooks</TabsTrigger>
              <TabsTrigger value="jsx">JSX</TabsTrigger>
            </TabsList>

            <TabsContent value="component">
              <Card className="p-0 overflow-hidden">
                <div className="bg-gray-900 text-gray-100 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <Button size="sm" variant="ghost" className="text-gray-300 hover:text-white">
                      <Play className="w-4 h-4 mr-2" />
                      Run
                    </Button>
                  </div>
                  <pre className="text-sm leading-relaxed overflow-x-auto">
                    <code>{`function Welcome({ name }) {
  return (
    <div className="greeting">
      <h1>Hello, {name}!</h1>
      <p>Welcome to React</p>
    </div>
  );
}

export default Welcome;`}</code>
                  </pre>
                </div>
                <div className="bg-white p-6 border-t">
                  <div className="text-sm text-gray-600 mb-2">Output:</div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Hello, React Developer!</h3>
                    <p className="text-gray-600">Welcome to React</p>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="hooks">
              <Card className="p-0 overflow-hidden">
                <div className="bg-gray-900 text-gray-100 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <Button size="sm" variant="ghost" className="text-gray-300 hover:text-white">
                      <Play className="w-4 h-4 mr-2" />
                      Run
                    </Button>
                  </div>
                  <pre className="text-sm leading-relaxed overflow-x-auto">
                    <code>{`import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}`}</code>
                  </pre>
                </div>
                <div className="bg-white p-6 border-t">
                  <div className="text-sm text-gray-600 mb-2">Interactive Demo:</div>
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-gray-700 mb-3">You clicked 5 times</p>
                    <Button size="sm">Click me</Button>
                  </div>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="jsx">
              <Card className="p-0 overflow-hidden">
                <div className="bg-gray-900 text-gray-100 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <Button size="sm" variant="ghost" className="text-gray-300 hover:text-white">
                      <Play className="w-4 h-4 mr-2" />
                      Run
                    </Button>
                  </div>
                  <pre className="text-sm leading-relaxed overflow-x-auto">
                    <code>{`const element = (
  <div>
    <h1>Hello, world!</h1>
    <p>This is JSX - JavaScript XML</p>
    <p>It gets compiled to JavaScript</p>
  </div>
);

ReactDOM.render(
  element,
  document.getElementById('root')
);`}</code>
                  </pre>
                </div>
                <div className="bg-white p-6 border-t">
                  <div className="text-sm text-gray-600 mb-2">JSX compiles to:</div>
                  <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                    <pre className="text-sm text-gray-800 overflow-x-auto">
                      <code>{`React.createElement(
  'div',
  null,
  React.createElement('h1', null, 'Hello, world!'),
  ...
)`}</code>
                    </pre>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </section>
  );
}
