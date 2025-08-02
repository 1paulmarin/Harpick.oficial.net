import { Card, CardContent } from "@/components/ui/card"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-10">Privacy Policy</h1>

        <Card className="shadow-lg">
          <CardContent className="p-8 space-y-6 text-muted-foreground">
            <p>
              This Privacy Policy describes how Harpick ("we," "us," or "our") collects, uses, and discloses your
              personal information when you visit or make a purchase from harpick.com (the "Site").
            </p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">Collection of Personal Information</h2>
            <p>
              When you visit the Site, we collect certain information about your device, your interaction with the Site,
              and information necessary to process your purchases. We may also collect additional information if you
              contact us for customer support. In this Privacy Policy, we refer to any information that can uniquely
              identify an individual (including the information below) as "Personal Information." See the list below for
              more information about what Personal Information we collect and why.
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                <strong>Device information:</strong>
                <ul className="list-circle list-inside ml-4">
                  <li>
                    <strong>Purpose of collection:</strong> To load the Site accurately for you, and to perform
                    analytics on Site usage to optimize our Site.
                  </li>
                  <li>
                    <strong>Source of collection:</strong> Collected automatically when you access our Site using
                    cookies, log files, web beacons, tags, or pixels.
                  </li>
                  <li>
                    <strong>Disclosure for a business purpose:</strong> Shared with our processor Shopify, Google
                    Analytics.
                  </li>
                  <li>
                    <strong>Personal Information collected:</strong> Version of web browser, IP address, time zone,
                    cookie information, what sites or products you view, search terms, and how you interact with the
                    Site.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Order information:</strong>
                <ul className="list-circle list-inside ml-4">
                  <li>
                    <strong>Purpose of collection:</strong> To provide products or services to you to fulfill our
                    contract, to process your payment information, arrange for shipping, and provide you with invoices
                    and/or order confirmations, communicate with you, screen our orders for potential risk or fraud, and
                    when in line with the preferences you have shared with us, provide you with information or
                    advertising relating to our products or services.
                  </li>
                  <li>
                    <strong>Source of collection:</strong> Collected from you.
                  </li>
                  <li>
                    <strong>Disclosure for a business purpose:</strong> Shared with our processor Shopify, payment
                    processors (e.g., Stripe, PayPal), shipping companies (e.g., DHL, FedEx).
                  </li>
                  <li>
                    <strong>Personal Information collected:</strong> Name, billing address, shipping address, payment
                    information (including credit card numbers), email address, and phone number.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Customer support information:</strong>
                <ul className="list-circle list-inside ml-4">
                  <li>
                    <strong>Purpose of collection:</strong> To provide customer support.
                  </li>
                  <li>
                    <strong>Source of collection:</strong> Collected from you.
                  </li>
                  <li>
                    <strong>Disclosure for a business purpose:</strong> [Any vendors used to provide customer support]
                  </li>
                  <li>
                    <strong>Personal Information collected:</strong> [Any other information you collect from the user]
                  </li>
                </ul>
              </li>
            </ul>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">Sharing Personal Information</h2>
            <p>
              We share your Personal Information with service providers to help us provide our services and fulfill our
              contracts with you, as described above. For example:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>
                We use Shopify to power our online store. You can read more about how Shopify uses your Personal
                Information here:{" "}
                <a
                  href="https://www.shopify.com/legal/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  https://www.shopify.com/legal/privacy
                </a>
                .
              </li>
              <li>
                We may share your Personal Information to comply with applicable laws and regulations, to respond to a
                subpoena, search warrant or other lawful request for information we receive, or to otherwise protect our
                rights.
              </li>
            </ul>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">Your Rights</h2>
            <p>
              If you are a resident of the EEA, you have the right to access the Personal Information we hold about you,
              to port it to a new service, and to ask that your Personal Information be corrected, updated, or erased.
              If you would like to exercise this right, please contact us through the contact information below.
            </p>
            <p>
              Your Personal Information will be initially processed in Ireland and then will be transferred outside of
              Europe for storage and further processing, including to Canada and the United States. For more information
              on how data transfers comply with GDPR, see Shopify’s GDPR Whitepaper:{" "}
              <a
                href="https://help.shopify.com/en/manual/your-account/privacy/GDPR"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                https://help.shopify.com/en/manual/your-account/privacy/GDPR
              </a>
              .
            </p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">Cookies</h2>
            <p>
              A cookie is a small amount of information that’s downloaded to your computer or device when you visit our
              Site. We use a number of different cookies, including functional, performance, advertising, and social
              media or content cookies. Cookies make your browsing experience better by allowing the website to remember
              your actions and preferences (such as login and region selection). This means you don’t have to re-enter
              this information each time you return to the site or browse from one page to another. Cookies also provide
              information on how people use the website, for instance, whether it’s their first time visiting or if they
              are a frequent visitor.
            </p>
            <p>
              Most browsers automatically accept cookies, but you can choose whether or not to accept cookies through
              your browser controls, often found in your browser’s “Tools” or “Preferences” menu. For more information
              on how to control cookies or to opt-out, visit{" "}
              <a
                href="https://www.allaboutcookies.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                www.allaboutcookies.org
              </a>
              .
            </p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">Changes</h2>
            <p>
              We may update this Privacy Policy from time to time in order to reflect, for example, changes to our
              practices or for other operational, legal, or regulatory reasons.
            </p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">Contact</h2>
            <p>
              For more information about our privacy practices, if you have questions, or if you would like to make a
              complaint, please contact us by e-mail at harpick.romania@gmail.com.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
