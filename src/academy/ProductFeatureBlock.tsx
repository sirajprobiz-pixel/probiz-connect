import Feature, { type FeatureCard, type FeatureVariant } from "../components/ui/block-feature";
const headings:Record<string,{variant:FeatureVariant;heading:string;intro:string}>={
  "sales-connect":{variant:"sales",heading:"Keep every part of the sale connected.",intro:"Follow the work behind sales growth—from orders and stock to incentives, communication, and the next customer visit."},
  "dealer-connect":{variant:"dealer",heading:"A stronger network starts with shared information.",intro:"Bring dealers, distributors, and stockists closer to your orders, inventory, and performance conversations."},
  "employee-connect":{variant:"employee",heading:"Give your field team a clearer direction.",intro:"Connect daily routes, customer knowledge, mobile sales tools, and team support around the people representing your brand."},
  "partner-connect":{variant:"partner",heading:"Make room for stronger partner relationships.",intro:"Support the people who take your products to market with merchandising, loyalty, rewards, and a connected purchase journey."},
};
export function ProductFeatureBlock({slug,points}:{slug:string;points:string[]}){
  const config=headings[slug];
  const cards:FeatureCard[]=points.map(point=>{const separator=point.indexOf(" — ");return separator>=0?{title:point.slice(0,separator),description:point.slice(separator+3)}:{title:point,description:""};});
  return <Feature {...config} cards={cards}/>;
}
const integrationCards:FeatureCard[]=[
  {title:"Connect familiar platforms",description:"Bring the tools your business already uses into your integration discussion, including accounting, customer operations, payments, and communication platforms."},
  {title:"Map the information that matters",description:"Start with your business records and workflows. Discuss which information needs to move between systems and where your team needs visibility."},
  {title:"Organise user access",description:"Review sales force, dealer, and distributor profiles. Align user roles with the workflows and information each person needs."},
  {title:"Coordinate connected workflows",description:"Bring sales, distribution, and business systems into the same conversation so your team can follow activity across its existing tools."},
  {title:"Keep communication in context",description:"Discuss messaging and communication needs alongside your business processes, including how WhatsApp fits your ecosystem."},
  {title:"Review data and reporting needs",description:"Explore data synchronisation, API capabilities, and reporting requirements with our team before agreeing on your integration setup."},
];
export function IntegrationFeatureBlock(){return <Feature variant="integrations" heading="Make your systems part of the same conversation." intro="Explore the connections behind your business, with a setup shaped around your data, people, and existing workflows." cards={integrationCards}/>;}
