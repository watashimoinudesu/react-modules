import { Accordion, Span } from "@chakra-ui/react"


const Demo = () => {
  return (
    <Accordion.Root collapsible defaultValue={["b"]}>
      {items.map((item, index) => (
        <Accordion.Item key={index} value={item.value}>
          <Accordion.ItemTrigger>
            <Span flex="1" fontSize="lg">{item.title}</Span>
            <Accordion.ItemIndicator />
          </Accordion.ItemTrigger>
          <Accordion.ItemContent>
            <Accordion.ItemBody>{item.text}</Accordion.ItemBody>
          </Accordion.ItemContent>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}

const items = [
  { value: "a", title: "Q: What makes XYZ Company's products so unique?", text: "A: At XYZ Company, we pride ourselves on innovation and cutting-edge technology. Our products are crafted with a perfect blend of creativity and functionality, setting them apart from the competition. We constantly strive to push the boundaries of what's possible to deliver a truly exceptional user experience." },
  { value: "b", title: "Q: How does XYZ Company contribute to sustainability and environmental conservation?", text: "A: At XYZ Company, we are committed to sustainability and environmental conservation. We implement eco-friendly practices in our manufacturing processes and use sustainable materials to reduce our carbon footprint. We also encourage our customers to adopt sustainable practices in their daily lives." },
  { value: "c", title: "Q: What kind of support can customers expect from XYZ Company's customer service team?", text: "A: Our customer service team is dedicated to providing exceptional support to our customers. We offer round-the-clock assistance through multiple channels, including phone, email, and live chat. Our team is trained to handle a wide range of inquiries and issues, ensuring that our customers receive prompt and effective solutions." },
  { value: "d", title: "Q: How does XYZ Company stay ahead of industry trends?", text: "A: XYZ Company stays at the forefront of industry trends through continuous research and development. We invest heavily in staying ahead of the curve, monitoring market dynamics, and actively seeking feedback from our customers. By embracing innovation and staying agile, we ensure that our products and services evolve to meet the ever-changing needs of our dynamic customer base." },
  { value: "e", title: "Q: Can you tell us about XYZ Company's commitment to community involvement?", text: "A: XYZ Company is deeply committed to giving back to the communities we serve. We actively engage in philanthropic initiatives, supporting local charities and community projects. Additionally, we encourage our employees to participate in volunteer programs, fostering a culture of social responsibility. By being actively involved in the community, we aim to make a positive impact beyond the products and services we offer." }, 
]

export default Demo;