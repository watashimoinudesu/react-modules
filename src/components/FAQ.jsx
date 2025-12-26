import {
    Accordion,
    AccordionItem,
    AccordionButton,
    AccordionPanel,
    AccordionIcon,
    Box,
  } from "@chakra-ui/react";
  
  export function FAQ() {
    return (
      <section id="faq">
        <h1>FAQ (คำถามที่พบบ่อย)</h1>
  
        <Accordion defaultIndex={[0]} allowToggle>
          <AccordionItem>
            <h2>
              <AccordionButton>
                <Box flex="1" textAlign="left">
                  What makes XYZ Company's products so unique?
                </Box>
                <AccordionIcon />
              </AccordionButton>
            </h2>
            <AccordionPanel>
              At XYZ Company, we pride ourselves on innovation and cutting-edge
              technology. Our products are crafted with a perfect blend of
              creativity and functionality, setting them apart from the
              competition.
            </AccordionPanel>
          </AccordionItem>
  
          <AccordionItem>
            <h2>
              <AccordionButton>
                <Box flex="1" textAlign="left">
                  How does XYZ Company contribute to sustainability?
                </Box>
                <AccordionIcon />
              </AccordionButton>
            </h2>
            <AccordionPanel>
              We implement eco-friendly practices throughout our production
              process, from sourcing materials to manufacturing, and actively
              reduce our carbon footprint.
            </AccordionPanel>
          </AccordionItem>
  
          <AccordionItem>
            <h2>
              <AccordionButton>
                <Box flex="1" textAlign="left">
                  What kind of support can customers expect?
                </Box>
                <AccordionIcon />
              </AccordionButton>
            </h2>
            <AccordionPanel>
              Our customer service team is available 24/7 to assist with product
              usage, troubleshooting, or general inquiries.
            </AccordionPanel>
          </AccordionItem>
  
          <AccordionItem>
            <h2>
              <AccordionButton>
                <Box flex="1" textAlign="left">
                  How does XYZ Company stay ahead of industry trends?
                </Box>
                <AccordionIcon />
              </AccordionButton>
            </h2>
            <AccordionPanel>
              We invest heavily in research and development, monitor market trends,
              and continuously seek customer feedback.
            </AccordionPanel>
          </AccordionItem>
  
          <AccordionItem>
            <h2>
              <AccordionButton>
                <Box flex="1" textAlign="left">
                  Can you tell us about community involvement?
                </Box>
                <AccordionIcon />
              </AccordionButton>
            </h2>
            <AccordionPanel>
              We actively support local charities, encourage employee volunteering,
              and engage in community-driven initiatives.
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
      </section>
    );
  }
  