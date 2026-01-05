import Container2 from "../components/Container2";
import Footer from "../components/Footer";
import NavbarDark from "../components/NavbarDark";

const PrivacyPolicy = () => {
  return (
    <div className="w-100 h-screen ">
      <NavbarDark />
      <Container2>
        <div className="flex flex-col justify-end mt-32  xl:justify-center items-end relative  overflow-y-scroll">
          <h1 className="mb-8">Privacy Policy for Riverstone II Condos</h1>

          <section>
            <h2>1. Introduction</h2>

            <p>
              At Riverstone II Condos, we are committed to protecting the
              privacy and security of our Community. This Privacy Policy
              explains how we collect, use, and share information in connection
              with the use of the Riverstone II Condos app.
            </p>
          </section>
          <section className="mt-4">
            <h2>2. Information Collection</h2>

            <p>
              <strong>Personal Information:</strong> We collect information
              directly from Community members when they register an account,
              update their profile, or carry out transactions. This includes
              names, email addresses, home addresses, and payment details.
            </p>
            <p>
              <strong>Usage Data:</strong> We collect information on how the app
              is used, including actions taken within the app, which helps us to
              improve our services.
            </p>
          </section>
          <section className="mt-4">
            <h2>3. Use of Information</h2>

            <p>
              The information we collect is used to manage accounts, process
              transactions, communicate about accounts or transactions, respond
              to inquiries, support our services, and improve the app.
            </p>
          </section>
          <section className="mt-4">
            <h2>4. Information Sharing and Disclosure</h2>

            <p>
              <strong>Service Providers:</strong> We may share information with
              third-party service providers who perform services on our behalf,
              such as payment processing and data analysis.
            </p>

            <p>
              <strong>Legal Requirements:</strong> We may disclose information
              if required to do so by law or in response to valid requests by
              public authorities.
            </p>
          </section>
          <section className="mt-4">
            <h2>5. User Rights</h2>

            <p>
              Community members have the right to access, update, or delete
              their personal information at any time. Requests can be made
              through the app settings or by contacting us directly.
            </p>
          </section>
          <section className="mt-4">
            <h2>6. Data Security</h2>

            <p>
              We use appropriate security measures designed to protect your
              information from unauthorized access, alteration, and destruction.
            </p>
          </section>
          <section className="mt-4">
            <h2>7. Changes to the Privacy Policy</h2>

            <p>
              We may update this Privacy Policy from time to time. The updated
              policy will be posted on our app with a noticeable date of update.
            </p>
          </section>
          <section className="mt-4">
            <h2>8. Contact Information</h2>
            <p>
              If you have any questions or concerns about our privacy practices,
              please contact our board directly at{" "}
              <a href="mailto:board@riverstone2.condos">
                board@riverstone2.condos
              </a>
              .
            </p>
          </section>
        </div>
      </Container2>
      <Footer />
    </div>
  );
};
export default PrivacyPolicy;
