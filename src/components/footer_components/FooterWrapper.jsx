import { Contact } from "./Contact";
import QuickLinks from "./QuickLinks";
import Description from "./Description";

function FooterWrapper() {
  return (
    <div id="footer_wrapper">
      <Description />
      <QuickLinks />
      <Contact />
    </div>
  );
}

export default FooterWrapper;
