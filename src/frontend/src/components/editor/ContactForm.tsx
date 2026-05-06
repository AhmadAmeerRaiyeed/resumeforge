import { Input } from "@/components/shared/Input";
import type { ContactSection } from "@/types/resume";

interface Props {
  data: ContactSection;
  onChange: (val: ContactSection) => void;
}

export function ContactForm({ data, onChange }: Props) {
  const set = (k: keyof ContactSection, v: string) =>
    onChange({ ...data, [k]: v });

  return (
    <div className="grid grid-cols-2 gap-3">
      <Input
        label="Full Name"
        value={data.name}
        onChange={(e) => set("name", e.target.value)}
        placeholder="Jane Doe"
        data-ocid="contact.name_input"
      />
      <Input
        label="Email"
        type="email"
        value={data.email}
        onChange={(e) => set("email", e.target.value)}
        placeholder="jane@example.com"
        data-ocid="contact.email_input"
      />
      <Input
        label="Phone"
        type="tel"
        value={data.phone}
        onChange={(e) => set("phone", e.target.value)}
        placeholder="+1 555 000 0000"
        data-ocid="contact.phone_input"
      />
      <Input
        label="Location"
        value={data.location}
        onChange={(e) => set("location", e.target.value)}
        placeholder="San Francisco, CA"
        data-ocid="contact.location_input"
      />
      <Input
        label="LinkedIn"
        value={data.linkedin ?? ""}
        onChange={(e) => set("linkedin", e.target.value)}
        placeholder="linkedin.com/in/jane"
        data-ocid="contact.linkedin_input"
      />
      <Input
        label="GitHub"
        value={data.github ?? ""}
        onChange={(e) => set("github", e.target.value)}
        placeholder="github.com/jane"
        data-ocid="contact.github_input"
      />
      <div className="col-span-2">
        <Input
          label="Website"
          value={data.website ?? ""}
          onChange={(e) => set("website", e.target.value)}
          placeholder="https://janedoe.dev"
          data-ocid="contact.website_input"
        />
      </div>
    </div>
  );
}
