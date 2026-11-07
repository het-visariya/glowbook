import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import GalleryGrid from "@/components/GalleryGrid";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 px-6 bg-brand-50">
      <div className="max-w-7xl mr-auto ml-auto">
        <SectionHeading
          className="mb-16 reveal-on-scroll"
          align="center"
          eyebrow="Our work"
          title="Transformations"
          description="Real results from the chair, and a look through recent work."
        />

        <BeforeAfterSlider />
        <GalleryGrid />
      </div>
    </section>
  );
}
