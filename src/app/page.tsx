import { getProfile } from "@/data/data";
import Nav from "@/components/Nav";
import Intro from "@/components/Intro";
import ProfileHero from "@/components/ProfileHero";
import Education from "@/components/Education";
import Divider from "@/components/Divider";
import ProductSlide from "@/components/ProductSlide";
import Contact from "@/components/Contact";
import SvgDefs from "@/components/SvgDefs";
import Certificates from "@/components/Certificates";

export default async function Home() {
  const p = await getProfile();

  return (
    <>
      <SvgDefs />
      <Nav
        items={[
          { id: "intro", label: "Intro" },
          { id: "profile", label: "Profile" },
          { id: "education", label: "Education" },
          { id: "certificates", label: "Certificates" },
          { id: "products", label: "Products" },
          { id: "contact", label: "Get in touch" },
        ]}
      />
      <main>
        <Intro p={p} />
        <ProfileHero p={p} />
        <Education p={p} />
        <Certificates p={p} />
        <div id="products" data-nav>
          <Divider bold={p.productsHeading.bold} light={p.productsHeading.light} />
          {p.products.map((product) => (
            <ProductSlide key={product.id} product={product} label={`${p.productsHeading.bold} ${p.productsHeading.light}`} year={p.year} tagline={p.tagline} />
          ))}
        </div>
        <Contact p={p} />
      </main>
    </>
  );
}
