import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";

export default function DesignSystem() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-4xl font-bold mb-8">FarmMarket Design System</h1>

      {/* Colors */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Color Palette</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div>
            <div className="h-24 rounded-lg bg-primary mb-2"></div>
            <p className="font-medium">Primary</p>
            <p className="text-sm text-muted-foreground">#2E7D32</p>
          </div>
          <div>
            <div className="h-24 rounded-lg bg-secondary mb-2"></div>
            <p className="font-medium">Secondary</p>
            <p className="text-sm text-muted-foreground">#A5D6A7</p>
          </div>
          <div>
            <div className="h-24 rounded-lg bg-accent mb-2"></div>
            <p className="font-medium">Accent</p>
            <p className="text-sm text-muted-foreground">#FF9800</p>
          </div>
          <div>
            <div className="h-24 rounded-lg bg-muted border mb-2"></div>
            <p className="font-medium">Muted</p>
            <p className="text-sm text-muted-foreground">#F5F5F5</p>
          </div>
          <div>
            <div className="h-24 rounded-lg bg-destructive mb-2"></div>
            <p className="font-medium">Destructive</p>
            <p className="text-sm text-muted-foreground">#D32F2F</p>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Typography</h2>
        <Card className="p-6 space-y-4">
          <div>
            <h1 className="mb-2">Heading 1 - Large Title</h1>
            <p className="text-sm text-muted-foreground">Font size: 2xl, Font weight: 500</p>
          </div>
          <div>
            <h2 className="mb-2">Heading 2 - Section Title</h2>
            <p className="text-sm text-muted-foreground">Font size: xl, Font weight: 500</p>
          </div>
          <div>
            <h3 className="mb-2">Heading 3 - Card Title</h3>
            <p className="text-sm text-muted-foreground">Font size: lg, Font weight: 500</p>
          </div>
          <div>
            <h4 className="mb-2">Heading 4 - Label</h4>
            <p className="text-sm text-muted-foreground">Font size: base, Font weight: 500</p>
          </div>
          <div>
            <p className="mb-2">Body Text - Regular paragraph text for content</p>
            <p className="text-sm text-muted-foreground">Font size: base, Font weight: 400</p>
          </div>
        </Card>
      </section>

      {/* Buttons */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Buttons</h2>
        <Card className="p-6">
          <div className="flex flex-wrap gap-4">
            <Button className="bg-primary hover:bg-primary/90">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="destructive">Destructive Button</Button>
          </div>
          <div className="flex flex-wrap gap-4 mt-4">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
          </div>
        </Card>
      </section>

      {/* Badges */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Badges</h2>
        <Card className="p-6">
          <div className="flex flex-wrap gap-4">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge className="bg-primary/10 text-primary">Custom</Badge>
          </div>
        </Card>
      </section>

      {/* Form Elements */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Form Elements</h2>
        <Card className="p-6 space-y-4">
          <div>
            <label className="block mb-2">Text Input</label>
            <Input placeholder="Enter text..." />
          </div>
          <div>
            <label className="block mb-2">Search Input</label>
            <Input type="search" placeholder="Search..." />
          </div>
          <div>
            <label className="block mb-2">Number Input</label>
            <Input type="number" placeholder="0" />
          </div>
        </Card>
      </section>

      {/* Cards */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Cards</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="p-6">
            <h3 className="font-semibold mb-2">Simple Card</h3>
            <p className="text-muted-foreground">
              This is a simple card component with padding and border.
            </p>
          </Card>
          <Card className="p-6">
            <h3 className="font-semibold mb-2">Another Card</h3>
            <p className="text-muted-foreground">
              Cards are versatile and can contain any content.
            </p>
          </Card>
        </div>
      </section>

      {/* Spacing */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Spacing</h2>
        <Card className="p-6">
          <p className="mb-4">Consistent spacing creates visual hierarchy:</p>
          <ul className="space-y-2 text-sm">
            <li>• Gap-2 (0.5rem) - Tight spacing</li>
            <li>• Gap-4 (1rem) - Default spacing</li>
            <li>• Gap-6 (1.5rem) - Section spacing</li>
            <li>• Gap-8 (2rem) - Large spacing</li>
            <li>• Gap-12 (3rem) - Extra large spacing</li>
          </ul>
        </Card>
      </section>
    </div>
  );
}
