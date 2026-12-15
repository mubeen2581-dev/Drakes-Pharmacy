import { Fragment } from "react";
import { sectionRegistry } from "../components/home/registry";
import { pharmacy } from "../config/pharmacy";
import { templates } from "../config/templates";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

/** Homepage composed from the template's section order and layouts, with pharmacy overrides. */
export default function Home() {
  useDocumentTitle();
  const template = templates[pharmacy.template] || templates["local-welcoming"];
  const order = pharmacy.home.sections || template.sections;
  const layouts = { ...template.layouts, ...pharmacy.home.layouts };
  return (
    <>
      {order.map(key => {
        const Section = sectionRegistry[key];
        return Section ? <Fragment key={key}><Section layout={layouts[key]} /></Fragment> : null;
      })}
    </>
  );
}
