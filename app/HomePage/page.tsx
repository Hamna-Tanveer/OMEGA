import About from "@/components/Home/About";

import Hero from "@/components/Home/Hero";
import KeyFeatures from "@/components/Home/KeyFeatures";

const HomePage = () => {
  return (
    <div className="space-y-5">
      <Hero />
      <About />
      <KeyFeatures
        title={"Key|Features"}
        description={
          "Modern, secure, and built for everything from coins to collectibles."
        }
      />
    </div>
  );
};
export default HomePage;
