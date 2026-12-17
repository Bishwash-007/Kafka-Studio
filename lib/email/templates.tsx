import {
  Body, Container, Head, Heading, Hr, Html, Preview, Section, Text, Link,
} from "@react-email/components";

const pink = "#FF2E88";
const shell = { backgroundColor: "#FAFAF7", fontFamily: "Helvetica, Arial, sans-serif", color: "#0A0A0A" };
const box = { maxWidth: 560, margin: "0 auto", padding: "40px 24px" };

function Frame({ preview, children }: { preview: string; children: React.ReactNode }) {
  return (
    <Html>
      <Head />
      <Preview>{preview}</Preview>
      <Body style={shell}>
        <Container style={box}>
          <Text style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>
            Kafk<span style={{ color: pink }}>a</span> Studio
          </Text>
          <Hr style={{ borderColor: "#0A0A0A", margin: "16px 0 28px" }} />
          {children}
        </Container>
      </Body>
    </Html>
  );
}

function Row({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <Text style={{ margin: "0 0 8px", fontSize: 14 }}>
      <strong>{label}:</strong> {value}
    </Text>
  );
}

export type EnquiryData = {
  name: string; email: string; company?: string | null; services: string[];
  budget?: string | null; timeline?: string | null; body: string;
};

export function NewEnquiryEmail(d: EnquiryData & { adminUrl: string }) {
  return (
    <Frame preview={`New enquiry from ${d.name}`}>
      <Heading style={{ fontSize: 28, margin: "0 0 20px" }}>New project enquiry</Heading>
      <Section>
        <Row label="Name" value={d.name} />
        <Row label="Email" value={d.email} />
        <Row label="Company" value={d.company} />
        <Row label="Services" value={d.services.join(", ")} />
        <Row label="Budget" value={d.budget} />
        <Row label="Timeline" value={d.timeline} />
      </Section>
      <Text style={{ fontSize: 15, lineHeight: "24px", whiteSpace: "pre-wrap", borderLeft: `3px solid ${pink}`, paddingLeft: 14 }}>
        {d.body}
      </Text>
      <Link href={d.adminUrl} style={{ color: pink, fontWeight: 700 }}>Open in dashboard →</Link>
    </Frame>
  );
}

export function EnquiryAutoReplyEmail({ name }: { name: string }) {
  return (
    <Frame preview="We got your message.">
      <Heading style={{ fontSize: 28, margin: "0 0 20px" }}>Thanks, {name.split(" ")[0]}.</Heading>
      <Text style={{ fontSize: 16, lineHeight: "26px" }}>
        Your idea just landed with us. A real human from Kafka Studio will read it and get back to you within two working days, usually sooner.
      </Text>
      <Text style={{ fontSize: 16, lineHeight: "26px" }}>
        Until then, feel free to reply to this email with anything you forgot: links, sketches, screenshots, half-formed thoughts. We like those.
      </Text>
      <Text style={{ fontSize: 16, marginTop: 28 }}>— The Kafka Studio team</Text>
    </Frame>
  );
}

export function NewApplicationEmail(d: { name: string; email: string; job: string; links?: string | null; message: string; adminUrl: string }) {
  return (
    <Frame preview={`New application: ${d.job}`}>
      <Heading style={{ fontSize: 28, margin: "0 0 20px" }}>New application</Heading>
      <Row label="Role" value={d.job} />
      <Row label="Name" value={d.name} />
      <Row label="Email" value={d.email} />
      <Row label="Links" value={d.links} />
      <Text style={{ fontSize: 15, lineHeight: "24px", whiteSpace: "pre-wrap" }}>{d.message}</Text>
      <Link href={d.adminUrl} style={{ color: pink, fontWeight: 700 }}>Open in dashboard →</Link>
    </Frame>
  );
}
