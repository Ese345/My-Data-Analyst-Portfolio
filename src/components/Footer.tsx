import { motion } from "framer-motion";

const Footer = () => (
  <motion.footer
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    className="py-8 px-6 border-t border-border"
  >
    <div className="container mx-auto text-center">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} Emerorota Eseoghene. All rights reserved.
      </p>
    </div>
  </motion.footer>
);

export default Footer;
