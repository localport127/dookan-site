import type {ReactNode} from "react";
import "../globals.css";
import SiteLayout from "../site-layout";
import {baseMetadata} from "../site-metadata";
export const metadata = baseMetadata;
export default function Layout({children}: {children:ReactNode}) {
  return <SiteLayout locale="en">{children}</SiteLayout>;
}
