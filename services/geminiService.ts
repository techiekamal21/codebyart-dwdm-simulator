import { NodeData } from "../types";

// Static educational content for each component type
export const getComponentDetails = async (node: NodeData): Promise<string> => {
  // Return the educational content from the node's data
  const { educational } = node;
  
  if (!educational) {
    return "No detailed information available for this component.";
  }

  let details = "";
  
  if (educational.functionality) {
    details += `**Functionality:**\n${educational.functionality}\n\n`;
  }
  
  if (educational.math) {
    details += `**Technical Details:**\n${educational.math}\n\n`;
  }
  
  if (educational.realWorld) {
    details += `**Real-World Application:**\n${educational.realWorld}\n\n`;
  }
  
  if (educational.internalDetails) {
    details += `**Internal Details:**\n${educational.internalDetails}`;
  }

  return details || "Component information is available in the node details.";
};