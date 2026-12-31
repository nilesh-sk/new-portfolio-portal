// Text is static for now and comes from the API later. The images are on the backend.

export type Project = {
  slug: string;
  name: string;
  category: string;
  /** A project gets its own page once it has a description. */
  description?: string;
  /** Paths on the backend. The first one is shown on the cards. */
  images: string[];
};

export const projects: Project[] = [
  {
    slug: "mitel",
    name: "Mitel",
    category: "Information Architecture",
    description:
      "In the Mitel project, we developed the DITA-OT based plugins for generating PDF and HTML5 output format. This project had its own complexities as documents had different information architecture approaches, and publishing each document with a straightforward process was not an easy task. During this project it was a learning experience of the Mitel team, and we successfully developed and delivered a full-fledged dynamic HTML5 output plugin for the client.",
    images: [
      "/uploads/Mitel_1st_snip_IA_da94d70c00.png",
      "/uploads/Mitel_2nd_c2184611f8.png",
      "/uploads/Mitel_3rd_snip_IA_39fb378004.png",
    ],
  },
  {
    slug: "analyze-it",
    name: "Analyze-It",
    category: "Template Designing",
    description:
      "The Analyze-It project exemplified our commitment to delivering comprehensive DITA-XML services from end to end. We helped the customer implement information architecture and DITA authoring practices and develop HTML5 output plugins using DITA-OT.",
    images: [
      "/uploads/Template_designing_analyze_lt_2216a8acbf.png",
    ],
  },
  {
    slug: "waikato",
    name: "Waikato",
    category: "Template Designing",
    description:
      "Our team successfully ventured into non-IT territory with the Waikato project, marking our inaugural DITA-XML endeavor outside the information technology domain. Efficiently delivered to Waikato, a company specializing in milking system product manufacturing, our team not only executed the project seamlessly but also provided guidance to the customer team throughout the journey. We shared insights into the challenges associated with transitioning from non-DITA to DITA-XML, ensuring a smooth and informed experience for all stakeholders involved.",
    images: [
      "/uploads/Template_designing_Waikato_905a46137f.png",
    ],
  },
  {
    slug: "nirmata-1",
    name: "Nirmata - Consulting",
    category: "Consulting",
    description:
      "At Nirmata, our expertise shone as we offered invaluable consulting services to optimize their developer documentation. We guided them in adopting the Doc-as-Code model, utilizing Markdown for the source code, and leveraging GitHub for efficient content version management. Our team not only facilitated the seamless integration of CD/CI but also implemented a synchronized approach, ensuring the Nirmata team's technical documentation evolved in tandem with the product build process.",
    images: [
      "/uploads/Consulting_nirmata_e13826d300.png",
    ],
  },
  {
    slug: "infosys-consulting",
    name: "Infosys - Consulting",
    category: "Consulting",
    description:
      "We helped the Infosys team migrate from a forty-year-old legacy content to futuristic DITA-XML content with improvised searchability, single-sourced, and fine-tuned content for one of the world’s most extensive Banking and Financial Sector products called Finacle. We extensively used DITA-XML and XML-friendly frameworks to smoothen the entire product content journey. We also helped our customers implement conditional publishing mechanisms for different customer types.",
    images: [
      "/uploads/Consulting_Infosys_f8eb68b521.png",
    ],
  },
  {
    slug: "infosys",
    name: "Infosys",
    category: "Content Migration",
    description:
      "At Infosys, our team executed a monumental task by successfully migrating Seventeen Thousand legacy documents. These documents, originally in unstructured DOCX and RoboHelp source formats, were meticulously transitioned to the structured DITA-XML format. Our approach involved leveraging extensive scripting activities to streamline and automate the content conversion process, ensuring unwavering consistency and accuracy across diverse document sets.",
    images: [
      "/uploads/Content_Migration_Infosys_3cc4e6b10e.png",
    ],
  },
  {
    slug: "nirmata",
    name: "Nirmata",
    category: "Information Architecture",
    description:
      "Nirmata was a fascinating project where we got a chance to create a developer doc portal for Nirmata and its customers, who could refer to the knowledge base and perform operations right from the basics to advanced scenarios. We used the Vue.JS and Gatsby frameworks to develop the developer portal. We also helped the customer with our technical writing and information architecture services to fine-tune their content and make it more meaningful for its users.",
    images: [
      "/uploads/Nirmata_3b1eaa1b6c.png",
    ],
  },
  {
    slug: "adb-safegate",
    name: "ADB SAFEGATE",
    category: "Information Architecture",
    description:
      "We provided information architecture services to ADB SAFEGATE, a company leading in the space of airport management systems. ADB migrated to the DITA-XML authoring and component content management system a few years ago. However, they were struggling with publishing and content searchability. We offered our IA services and guided them through the implementation process to streamline their technical publication process.",
    images: [
      "/uploads/AD_Bsafegate_IA_5e3d73813e.png",
    ],
  },
  {
    slug: "eternal-robotics",
    name: "Eternal Robotics",
    category: "Web Development",
    description:
      "At Eternal Robotics, we crafted the Product Operator and Maintenance Manual, showcasing our dedication to meticulous documentation. Additionally, we played a pivotal role in elevating the client's presence by developing both their product and a sophisticated corporate website, utilizing Markdown and WordPress.",
    images: [
      "/uploads/Eternal_robotics_1st_snip_WD_c4e8f0ed35.png",
      "/uploads/Eternal_robotics_2nd_snip_WD_b64e57e6d3.png",
      "/uploads/Eternal_robotics_3rd_snip_WD_7d14d21408.png",
    ],
  },
  {
    slug: "clarity-ndc-1",
    name: "Clarity NDC - Web Development",
    category: "Web Development",
    description:
      "For Clarity NDC, we developed a Developer Documentation Portal, and a UI-based Sandbox using Vue.JS framework for testing the API endpoints based on different air-ticket booking user scenarios. This project was an extensive project as our team had to integrate a combination of twenty-two API endpoints to showcase the CRUD operations for air-ticket booking software applications.",
    images: [
      "/uploads/Clarity_NDC_4_9d6b1378f4.png",
      "/uploads/Clarity_NDC_3_72f6c613c6.png",
    ],
  },
  {
    slug: "vm-2020",
    name: "VM2020",
    category: "Web Development",
    description:
      "The VM2020 project was a high-end technology domain project monitoring clients, servers, and storage devices within the specified domain. We helped deliver a WYSIWYG user interactive dashboard with drag-and-drop functionality for creating or managing device network plans within the domain. We used the Python and React.JS libraries for creating user interfaces based on the component-based architecture, where UI elements can be broken into reusable components.",
    images: [
      "/uploads/VM_2020_Net_Apps_1_WD_e67e70241e.png",
      "/uploads/VM_2020_Net_Apps_1_WD_53489b6d72.png",
      "/uploads/VM_2020_Net_Apps_3_WD_5736b9d211.png",
    ],
  },
  {
    slug: "gleeds-g-labs",
    name: "Gleeds G Labs",
    category: "Web Development",
    description:
      "Gleeds is a construction project management company that needed a PowerBI-based Dashboard for managing multiple construction projects. Metapercept’s Engineering team developed the backend using MySQL and the frontend using Angular.JS with various graph libraries to develop presentable charts while using the custom APIs integrated with the backend and PowerBI. This dashboard was a very useful tool for the Gleeds Project Management team to calculate the return on investments on each project.",
    images: [
      "/uploads/Gleeds_G_Labs_1_IA_63925101fd.png",
      "/uploads/Gleeds_G_Labs_2_IA_fafcf411aa.png",
    ],
  },
  {
    slug: "n-ops",
    name: "nOps",
    category: "Web Development",
    description:
      "nOps project included dashboard UI development and a knowledge management system for their complete product workflow from an end-users perspective. Metapercept’s leadership has more than a decade of experience in the Cloud Computing and Virtualization domain, and this knowledge was utility by our Engineering team to understand the nuances of the product and deliver the Angular.JS, Node.Js project, and Vue.JS framework for KMS development.",
    images: [
      "/uploads/n_Ops_1_WD_891dab28f0.png",
      "/uploads/n_Ops_2_WD_4051fc5bd0.png",
    ],
  },
  {
    slug: "clarity-ndc",
    name: "Clarity NDC",
    category: "Technical Writing",
    description:
      "Clarity NDC was an exciting project in which our team developed a front-end for an air-travel booking system and a developer documentation portal using open-source frameworks like Vue.JS, Bootstrap, and Markdown-based content authoring. We also implemented CD/CI in this project to streamline the technical publication and software development process.",
    images: [
      "/uploads/Clarity_NDC_1_TW_bc1b73416d.png",
      "/uploads/Clarity_NDC_2_TW_4af1e3db4f.png",
      "/uploads/Clarity_NDC_3_72f6c613c6.png",
    ],
  },
  {
    slug: "actifio",
    name: "Actifio",
    category: "Technical Writing",
    description:
      "Actifio's technical documentation project was comprehensive, including multiple authoring tools, technical documentation styles, and extensive knowledge of backup and disaster recovery management software products. We developed this project's user guides, API reference manuals, CLI guides, and online help.",
    images: [
      "/uploads/Actifio_TW_0776a9b619.png",
      "/uploads/Actifio_1_TW_4d7138a2f1.png",
      "/uploads/Actifio_2_TW_e54b1fa321.png",
    ],
  },
  {
    slug: "hitachi-data-systems",
    name: "Hitachi Data Systems",
    category: "Technical Writing",
    description:
      "At Hitachi Data Systems, our team took the lead in developing comprehensive technical manuals for Hitachi Application Protector. We seamlessly executed the entire process, from authoring and design to the final publication, ensuring the delivery of high-end, user-friendly technical documentation for this pivotal project.",
    images: [
      "/uploads/Hitachi_Data_Systems_TW_3729102351.png",
      "/uploads/Hitachi_2nd_6c0a89fc34.png",
    ],
  },
  {
    slug: "aurigo",
    name: "Aurigo",
    category: "DITA-XML",
    description:
      "Aurigo has been our recent DITA-OT-based plugin development project in which the client wanted our DITA Engineering team to customize the PDF and HTML5 plugins that could seamlessly integrate with one of the DITA CCMS software products the customer was using. Our team understood the requirements and delivered the project with one hundred percent success within a specified time of two months.",
    images: [
      "/uploads/1_1_50f9c4c615.png",
      "/uploads/3_1_1_f4504376fa.png",
    ],
  },
  {
    slug: "enablex",
    name: "Enablex",
    category: "Information Architecture",
    description:
      "EnableX project initially started as a simple information architecture project and was converted to an authoring and UI development project for delivering developer documentation. We used Vue.JS and React framework to develop the developer portal for this customer. In this project, Metapercept’s technical writing team underwent a detailed and sharp learning curve to understand the WebDAV framework, author SDK, and API documentation tasks.",
    images: [
      "/uploads/9_268f23839d.png",
      "/uploads/4_8183904dc0.png",
      "/uploads/2_c6d04262ab.png",
    ],
  },
];

/** Projects that have their own page. */
export const projectsWithPage = projects.filter((project) => project.description);

/** Address of a project's page (same as on the old site), or null when it has none yet. */
export function getProjectPath(slug: string) {
  return projectsWithPage.some((project) => project.slug === slug)
    ? `/portfolio-single-fullwidth/${slug}`
    : null;
}
