import { ControlAccordion, type ControlCategory } from "../ControlAccordion";

// todo: remove mock functionality
const mockCategories: ControlCategory[] = [
  {
    id: "CIS-1",
    name: "Inventory and Control of Enterprise Assets",
    description: "Actively manage all enterprise assets to minimize unauthorized access.",
    score: 85,
    subControls: [
      { id: "1.1", name: "Establish hardware asset inventory", status: "pass" },
      { id: "1.2", name: "Address unauthorized assets", status: "pass" },
      { id: "1.3", name: "Utilize DHCP logging", status: "fail" },
      { id: "1.4", name: "Use automated discovery", status: "pass" },
    ],
  },
  {
    id: "CIS-2",
    name: "Inventory and Control of Software Assets",
    description: "Manage software to minimize security gaps.",
    score: 72,
    subControls: [
      { id: "2.1", name: "Establish software inventory", status: "pass" },
      { id: "2.2", name: "Ensure authorized software", status: "fail" },
      { id: "2.3", name: "Address unauthorized software", status: "fail" },
    ],
  },
  {
    id: "CIS-3",
    name: "Data Protection",
    description: "Develop processes to identify and classify data.",
    score: 55,
    subControls: [
      { id: "3.1", name: "Establish data management", status: "pass" },
      { id: "3.2", name: "Establish data inventory", status: "fail" },
      { id: "3.3", name: "Configure data access", status: "na" },
    ],
  },
];

export default function ControlAccordionExample() {
  return (
    <div className="p-4 max-w-3xl">
      <ControlAccordion categories={mockCategories} />
    </div>
  );
}
