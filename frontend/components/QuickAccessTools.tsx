import { CalendarDays, ClipboardList, Image, MessageCircle, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

const tools = [
  { label: "Calendar", Icon: CalendarDays },
  { label: "Orders", Icon: ClipboardList },
  { label: "Gallery", Icon: Image },
  { label: "Messages", Icon: MessageCircle },
  { label: "Settings", Icon: Settings },
];

export default function QuickAccessTools() {
  return (
    <section className="section-block quick-section" id="tools" aria-labelledby="quick-tools-heading">
      <h2 id="quick-tools-heading">Quick Access Tools</h2>
      <div className="quick-tools">
        {tools.map(({ label, Icon }) => (
          <Button className="quick-tool" variant="secondary" size="icon-lg" type="button" key={label} aria-label={label} title={label}>
            <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
          </Button>
        ))}
      </div>
    </section>
  );
}