import { Card, CardContent } from "@/components/ui/card"

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-10">Terms and Conditions</h1>

        <Card className="shadow-lg">
          <CardContent className="p-8 space-y-6 text-muted-foreground">
            <p>
              Welcome to Harpick! These terms and conditions outline the rules and regulations for the use of Harpick's
              Website, located at harpick.com.
            </p>

            <p>
              By accessing this website we assume you accept these terms and conditions. Do not continue to use Harpick
              if you do not agree to take all of the terms and conditions stated on this page.
            </p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">Cookies</h2>
            <p>
              The website uses cookies to help personalize your online experience. By accessing Harpick, you agreed to
              use the required cookies.
            </p>
            <p>
              Cookies are a text file that is placed on your hard disk by a web page server. Cookies cannot be used to
              run programs or deliver viruses to your computer. Cookies are uniquely assigned to you and can only be
              read by a web server in the domain that issued the cookie to you.
            </p>
            <p>
              We may use cookies to collect, store, and track information for statistical or marketing purposes to
              operate our website. You have the ability to accept or decline optional Cookies. There are some required
              Cookies that are necessary for the functioning of our website. These cookies do not require your consent
              as they always work. Please keep in mind that by accepting required Cookies, you also accept third-party
              Cookies, which might be used via services provided by third parties if you use such services on our
              website, for example, a video display window provided by third parties and integrated into our website.
            </p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">License</h2>
            <p>
              Unless otherwise stated, Harpick and/or its licensors own the intellectual property rights for all
              material on Harpick. All intellectual property rights are reserved. You may access this from Harpick for
              your own personal use subject to restrictions set in these terms and conditions.
            </p>
            <p>You must not:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Republish material from Harpick</li>
              <li>Sell, rent or sub-license material from Harpick</li>
              <li>Reproduce, duplicate or copy material from Harpick</li>
              <li>Redistribute content from Harpick</li>
            </ul>
            <p>This Agreement shall begin on the date hereof.</p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">Custom Products</h2>
            <p>
              All custom guitar picks are made to order based on your specifications. Due to the personalized nature of
              these products, they are generally non-returnable and non-refundable unless there is a defect in material
              or workmanship, or an error on our part in fulfilling your order.
            </p>
            <p>
              We strive for the highest quality in our custom products. If you receive a custom pick with a defect or an
              error, please contact us within 7 days of receipt with details and photographic evidence. We will review
              your case and, at our discretion, may offer a replacement or refund.
            </p>
            <p>
              Please ensure that all images and text uploaded for customization comply with applicable laws and do not
              infringe on any third-party intellectual property rights. Harpick reserves the right to refuse any
              customization request that is deemed inappropriate, offensive, or illegal.
            </p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">Hyperlinking to our Content</h2>
            <p>The following organizations may link to our Website without prior written approval:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Government agencies;</li>
              <li>Search engines;</li>
              <li>News organizations;</li>
              <li>
                Online directory distributors may link to our Website in the same manner as they hyperlink to the
                Websites of other listed businesses; and
              </li>
              <li>
                System wide Accredited Businesses except soliciting non-profit organizations, charity shopping malls,
                and charity fundraising groups which may not hyperlink to our Web site.
              </li>
            </ul>
            <p>
              These organizations may link to our home page, to publications or to other Website information so long as
              the link: (a) is not in any way deceptive; (b) does not falsely imply sponsorship, endorsement or approval
              of the linking party and its products and/or services; and (c) fits within the context of the linking
              party’s site.
            </p>

            <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">Disclaimer</h2>
            <p>
              To the maximum extent permitted by applicable law, we exclude all representations, warranties and
              conditions relating to our website and the use of this website. Nothing in this disclaimer will:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>limit or exclude our or your liability for death or personal injury;</li>
              <li>limit or exclude our or your liability for fraud or fraudulent misrepresentation;</li>
              <li>limit any of our or your liabilities in any way that is not permitted under applicable law; or</li>
              <li>exclude any of our or your liabilities that may not be excluded under applicable law.</li>
            </ul>
            <p>
              The limitations and prohibitions of liability set in this Section and elsewhere in this disclaimer: (a)
              are subject to the preceding paragraph; and (b) govern all liabilities arising under the disclaimer,
              including liabilities arising in contract, in tort and for breach of statutory duty.
            </p>
            <p>
              As long as the website and the information and services on the website are provided free of charge, we
              will not be liable for any loss or damage of any nature.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
