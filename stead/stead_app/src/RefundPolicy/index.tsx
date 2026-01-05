import Container2 from "../components/Container2";
import Footer from "../components/Footer";
import NavbarDark from "../components/NavbarDark";

const RefundPolicy = () => {
  return (
    <div className="w-100 h-screen ">
      <NavbarDark />
      <Container2>
        <div className="flex flex-col justify-end mt-32  xl:justify-center items-end relative  overflow-y-scroll">
          <h1>Refund Policy for Riverstone II Condos</h1>

          <section className="mt-4">
            <h2>1. Overview</h2>

            <p>
              The Refund Policy at Riverstone II Condos ensures that all
              transactions are processed accurately. This policy outlines the
              conditions under which the Community can request refunds for
              incorrect, duplicate, or unauthorized charges.
            </p>
          </section>
          <section className="mt-4">
            <h2>2. Eligibility for Refunds</h2>

            <p>
              Refunds are available only for incorrect, duplicate, or
              unauthorized charges made through the Riverstone II Condos app.
            </p>
          </section>

          <section className="mt-4">
            <h2>3. Conditions for a Refund</h2>

            <p>
              Community members must report the erroneous charge within 30 days
              from the transaction date.
            </p>
          </section>
          <section className="mt-4">
            <h2>4. Refund Process</h2>

            <p>
              Community members wishing to request a refund should send an email
              to{" "}
              <a href="mailto:board@riverstone2.condos">
                board@riverstone2.condos
              </a>{" "}
              including:
              <ol>
                <li>Full name and contact information.</li>

                <li>Unit number within the Riverstone II Condos.</li>

                <li>Detailed description of the transaction in question.</li>

                <li>
                  Proof of the charge (such as a screenshot or transaction ID).
                </li>
                <li>Explanation of why a refund is being requested.</li>
              </ol>
            </p>
          </section>
          <section className="mt-4">
            <h2>5. Processing Time</h2>

            <p>
              Approved refunds will be credited to the community member’s in-app
              wallet within 5 business days of approval.
            </p>
            <p>
              Community members will be notified via email once their refund has
              been processed.
            </p>
          </section>
          <section className="mt-4">
            <h2>6. Using Refunded Credits</h2>

            <p>
              Refunded credits are for use within the app only and cannot be
              transferred to bank accounts. They can be applied to future
              transactions within the app.
            </p>
          </section>
          <section className="mt-4">
            <h2>7. Contact Information</h2>

            <p>
              For any questions regarding refunds, Community members are
              encouraged to contact{" "}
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
export default RefundPolicy;
