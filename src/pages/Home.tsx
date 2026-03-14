import Container from "../components/Container";
import Card from "../components/Card";
import Button from "../components/Button";

export default function Home() {
  return (
    <Container>
      <h1>Senior UI Developer and Accessibility Champion</h1>
      <p>I build scalable, accessible, and high-performance digital experiences for enterprise e-commerce platforms. 
    With 15+ years of experience, I specialize in Salesforce Commerce Cloud, modern UI development, and WCAG-compliant design systems.</p>

      <Card>
        <h2>Experience</h2>
        <p>Senior Designer + Engineer</p>
        <Button>View Portfolio</Button>
      </Card>
    </Container>
  );
}