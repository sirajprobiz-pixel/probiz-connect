export type SolutionContent = {
  hero: string;
  heading: string;
  kpiTitle: string;
  kpis: { label: string; description: string }[];
  workflowTitle: string;
  workflows: { title: string; copy: string }[];
  reportingTitle: string;
  reportingCopy: string;
  reports: string[];
  demoCopy: string;
};
export const solutionContent: Record<string, SolutionContent> = {
  "sales-connect": {
    hero:"Transform your sales operations. Connect orders, inventory, and your sales team with the insights to plan your next move.",
    heading:"Turn sales activity into a clearer business picture.", kpiTitle:"Keep your sales KPIs in view",
    kpis:[{label:"Sales revenue",description:"Follow revenue and sales trends."},{label:"Order volume",description:"Monitor orders as they progress."},{label:"Inventory levels",description:"Keep stock availability in view."},{label:"Team performance",description:"Review sales activity and results."}],
    workflowTitle:"From the first order to the next opportunity.",
    workflows:[{title:"Capture demand",copy:"Bring customer orders into a shared workflow so your team has a consistent starting point for processing and follow-up."},{title:"Coordinate fulfilment",copy:"Review order status alongside stock information. Keep sales and distribution teams informed as requests move forward."},{title:"Review and plan",copy:"Use sales trends and performance reports to understand activity, identify follow-ups, and prepare your next sales plan."}],
    reportingTitle:"Give sales reviews more context.",reportingCopy:"Bring order activity, revenue, and team performance into the same conversation. Help managers see where to focus, while representatives stay informed about the customers they serve.",
    reports:["Revenue and sales trends","Order processing and status","Inventory availability","Individual and team performance"],
    demoCopy:"Walk through your order process, sales team structure, and reporting needs. We’ll explore how Sales Connect can fit your daily operations."
  },
  "dealer-connect": {
    hero:"Connect dealers, distributors, and stockists around shared orders, inventory, and performance insights.",
    heading:"Keep your distribution network moving together.",kpiTitle:"Keep your dealer network KPIs in view",
    kpis:[{label:"Dealer sales",description:"Review sales across your network."},{label:"Order status",description:"Follow open and progressing orders."},{label:"Stock availability",description:"Monitor inventory across your channel."},{label:"Dealer performance",description:"Compare activity and incentive progress."}],
    workflowTitle:"A connected workflow for your channel.",
    workflows:[{title:"Bring your network together",copy:"Organise dealer, distributor, and stockist information on a centralised platform so teams can coordinate with the right channel contacts."},{title:"Coordinate orders and stock",copy:"Track requests and inventory information together. Give your team the context to follow up on availability and order progress."},{title:"Recognise performance",copy:"Review dealer sales and activity, identify partners who need attention, and align incentive programs with your network goals."}],
    reportingTitle:"See the activity behind network growth.",reportingCopy:"Use dealer reports to make channel reviews more specific. Discuss sales patterns, order activity, inventory, and incentives with a shared view of your distribution operations.",
    reports:["Dealer and distributor sales","Order status and follow-ups","Inventory visibility","Performance and incentive programs"],
    demoCopy:"Bring an overview of your dealer network, order process, stock information, and incentive schemes. We’ll show how these workflows can connect."
  },
  "employee-connect": {
    hero:"Equip field representatives with planned routes, mobile customer information, and a clearer view of daily sales activity.",
    heading:"Help every representative prepare, act, and improve.",kpiTitle:"Keep your field team KPIs in view",
    kpis:[{label:"Customer visits",description:"Review planned and completed activity."},{label:"Route coverage",description:"Follow customer coverage across routes."},{label:"Sales performance",description:"Review individual and team results."},{label:"Field activity",description:"Keep daily representative activity visible."}],
    workflowTitle:"Support your team throughout the workday.",
    workflows:[{title:"Plan the day",copy:"Organise customer visits and routes before representatives head out. Give your team a clearer starting point for field activity."},{title:"Prepare for each conversation",copy:"Access customer history and relevant information from mobile sales tools so representatives can approach visits with context."},{title:"Stay connected to managers",copy:"Bring field activity and performance into team reviews. Help managers identify coaching opportunities and coordinate follow-up."}],
    reportingTitle:"Turn field activity into useful coaching conversations.",reportingCopy:"Review customer coverage, sales activity, and performance together. Give representatives and managers a shared basis for planning the next day and supporting team development.",
    reports:["Customer visits and route coverage","Individual sales performance","Team activity and coordination","Customer information on mobile"],
    demoCopy:"Share how your field team plans visits, accesses customer data, and reports activity. Explore the mobile workflows and manager views relevant to your team."
  },
  "partner-connect": {
    hero:"Strengthen channel relationships with a partner portal, loyalty programs, rewards, and performance insights.",
    heading:"Build partner relationships that support your next stage of growth.",kpiTitle:"Keep your partner engagement KPIs in view",
    kpis:[{label:"Partner engagement",description:"Review participation across your channel."},{label:"Loyalty activity",description:"Follow program and reward participation."},{label:"Partner performance",description:"Review channel activity and results."},{label:"Market reach",description:"Understand your partner network coverage."}],
    workflowTitle:"Make every partner connection count.",
    workflows:[{title:"Support market-facing partners",copy:"Give partners a dedicated place in your business ecosystem. Keep product communication and channel relationships connected."},{title:"Encourage participation",copy:"Coordinate loyalty programs, incentive schemes, and rewards that give partners clear reasons to stay involved with your brand."},{title:"Review and strengthen relationships",copy:"Use partner performance and engagement insights to guide follow-ups, discuss merchandising, and support your wider market presence."}],
    reportingTitle:"Understand how your channel stays engaged.",reportingCopy:"Bring partner activity, loyalty participation, and performance into regular channel reviews. Use the discussion to support the partners who connect your products with end customers.",
    reports:["Partner activity and engagement","Loyalty and rewards participation","Channel performance insights","Merchandising and market coverage"],
    demoCopy:"Tell us about your partner network, loyalty programs, and market-facing activities. We’ll explore portal, reward, and reporting workflows that fit your channel."
  }
};
