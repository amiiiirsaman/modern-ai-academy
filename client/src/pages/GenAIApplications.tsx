import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Bot, CheckCircle2 } from "lucide-react";

const chapters = [
  {
    num: 35,
    title: "Generative AI in Robotics",
    icon: Bot,
    topics: [
      {
        name: "Language-Conditioned Robotics",
        items: [
          { title: "Natural Language Control", desc: "Control robots with spoken or written commands. 'Pick up the red cup and put it on the table.' LLMs enable flexible instruction." },
          { title: "Task Planning", desc: "LLMs decompose high-level goals into action sequences. Break complex tasks into executable steps. Handle ambiguity." },
          { title: "Grounding Language to Actions", desc: "Map language to robot capabilities. Understand what robot can and cannot do. Generate feasible plans." },
          { title: "Real-Time Adaptation", desc: "Replan when environment changes. Handle failures gracefully. Conversational interaction during execution." }
        ]
      },
      {
        name: "Vision-Language-Action Models",
        items: [
          { title: "Multimodal Understanding", desc: "Combine vision, language, and action. See the world, understand instructions, plan actions. End-to-end systems." },
          { title: "RT-1, RT-2", desc: "Google's Robotics Transformer models. Trained on robot experience. Generalize to new objects and tasks." },
          { title: "PaLM-E", desc: "Embodied multimodal language model. 562B parameters. Understands both language and physical world." },
          { title: "Simulation to Reality", desc: "Train in simulation, deploy in real world. Domain randomization. Sim-to-real transfer." }
        ]
      },
      {
        name: "Applications",
        items: [
          { title: "Manipulation", desc: "Pick-and-place, assembly, packaging. Language-conditioned grasping. Flexible object handling." },
          { title: "Navigation", desc: "Follow natural language directions. 'Go to the kitchen, then find the blue chair.' Semantic understanding of environment." },
          { title: "Human-Robot Collaboration", desc: "Work alongside humans. Understand verbal instructions in real-time. Safe and intuitive interaction." },
          { title: "Home Robots", desc: "Domestic assistance. Cleaning, organizing, fetching. Commercially emerging: Figure, 1X, Boston Dynamics." }
        ]
      },
      {
        name: "Challenges",
        items: [
          { title: "Data Scarcity", desc: "Robot data is expensive to collect. Limited compared to internet text. Simulation and synthetic data help." },
          { title: "Generalization", desc: "Robots must handle novel situations. New objects, environments, instructions. Current systems still brittle." },
          { title: "Safety", desc: "Physical robots can cause harm. Must be fail-safe. Uncertainty quantification critical." },
          { title: "Latency", desc: "Real-time control requires fast inference. LLMs are slow for control loops. Edge deployment challenges." }
        ]
      },
      {
        name: "Future Outlook",
        items: [
          { title: "General-Purpose Robots", desc: "Humanoid robots with general capabilities. Figure AI, Tesla Optimus, 1X. 5-10 year horizon." },
          { title: "Foundation Models for Robotics", desc: "Pre-trained on diverse robot data. Fine-tune for specific tasks. Reduce training requirements." },
          { title: "Autonomous Vehicles", desc: "Generative AI for driving decisions. Language-based interaction. Waymo, Tesla, Cruise." },
          { title: "Industrial Automation", desc: "Flexible manufacturing. Quick reprogramming via language. Reduce setup time and cost." }
        ]
      }
    ]
  }
];

export default function GenAIApplications() {
  return (
    <PageLayout>
      <ContentPage
        badge="Part XVI"
        title="Cutting-Edge Applications"
        description="Explore the frontier of generative AI in robotics: language-conditioned control, vision-language-action models, and the future of autonomous physical systems."
        gradientColors="from-cyan-500 to-blue-500"
      >
        <div className="space-y-8">
          {chapters.map((chapter) => {
            const Icon = chapter.icon;
            return (
              <Card key={chapter.num} className="border-cyan-500/20 bg-cyan-500/5" data-testid={`card-chapter-${chapter.num}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <Badge variant="outline" className="mb-1">Chapter {chapter.num}</Badge>
                      <CardTitle className="text-xl">{chapter.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Accordion type="multiple" className="space-y-2">
                    {chapter.topics.map((topic, topicIdx) => (
                      <AccordionItem key={topicIdx} value={`${chapter.num}-${topicIdx}`} className="border border-border/50 rounded-lg px-4">
                        <AccordionTrigger className="hover:no-underline" data-testid={`accordion-${chapter.num}-${topicIdx}`}>
                          <span className="text-left font-medium">{topic.name}</span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-3 pt-2">
                            {topic.items.map((item, itemIdx) => (
                              <div key={itemIdx} className="flex gap-3">
                                <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                                <div>
                                  <span className="font-medium text-foreground">{item.title}:</span>{" "}
                                  <span className="text-muted-foreground">{item.desc}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </ContentPage>
    </PageLayout>
  );
}
