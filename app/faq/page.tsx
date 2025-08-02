import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function FAQPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-10">Frequently Asked Questions</h1>
        <p className="text-xl text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Find answers to common questions about our custom guitar picks, ordering process, shipping, and more.
        </p>

        <Card className="shadow-lg">
          <CardContent className="p-8">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg font-semibold text-foreground hover:no-underline">
                  What materials are available for custom picks?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-4 pb-0">
                  We offer custom guitar picks in Celluloid (standard plastic), Metal, and Wood. Each material offers
                  unique tactile and tonal properties, as well as different customization options.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg font-semibold text-foreground hover:no-underline">
                  How long does it take to produce a custom pick?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-4 pb-0">
                  Production time for custom picks is approximately 1–2 business days from the moment your order is
                  confirmed and your design is finalized. This does not include shipping time.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-semibold text-foreground hover:no-underline">
                  Can I upload my own image for a custom pick?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-4 pb-0">
                  Yes, you can upload your own images. For best results, we recommend using high-resolution images, and
                  for Celluloid picks, removing the background using a tool like remove.bg. For Metal and Wood picks,
                  images will be engraved and work best with outline or line art designs.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="text-lg font-semibold text-foreground hover:no-underline">
                  What is your return policy for custom products?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-4 pb-0">
                  Due to the personalized nature of custom picks, they are generally non-returnable and non-refundable
                  unless there is a defect in material or workmanship, or an error on our part in fulfilling your order.
                  Please contact us within 7 days of receipt with details if you encounter an issue.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger className="text-lg font-semibold text-foreground hover:no-underline">
                  Do you offer international shipping?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-4 pb-0">
                  Yes, we ship worldwide! Shipping costs vary by region: free shipping in Romania, €5 to Europe (free
                  over €30), and €9 worldwide (free over €35). All international orders ship with tracking.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-6">
                <AccordionTrigger className="text-lg font-semibold text-foreground hover:no-underline">
                  How can I contact customer support?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-4 pb-0">
                  You can reach us via email at{" "}
                  <a href="mailto:harpick.romania@gmail.com" className="text-primary hover:underline">
                    harpick.romania@gmail.com
                  </a>
                  . You can also connect with us on our social media channels: Instagram (
                  <a
                    href="https://instagram.com/harpick.romania"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    @harpick.romania
                  </a>
                  ) and Facebook (
                  <a
                    href="https://facebook.com/harpicksrl"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Harpick SRL
                  </a>
                  ).
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
