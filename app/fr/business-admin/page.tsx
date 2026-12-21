import EnquiryContent from "../../enquiry-content";
import {pageMetadata} from "../../site-metadata";
export const metadata={...pageMetadata("businessAdmin","fr"),robots:{index:false,follow:false}};
export default function Page(){return <EnquiryContent admin locale="fr"/>;}
