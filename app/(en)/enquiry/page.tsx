import EnquiryContent from "../../enquiry-content";
import {pageMetadata} from "../../site-metadata";
export const metadata={...pageMetadata("enquiry","en"),robots:{index:false,follow:true}};
export default function Page(){return <EnquiryContent locale="en"/>;}
