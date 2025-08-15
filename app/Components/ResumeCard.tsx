import React, {useEffect,useState} from "react";
import {usePuterStore} from "../../lib/puter";

const ResumeCard=({resume:{id,companyName,jobTitle,feedback,imagePath}}:{resume:Resume})=>{

    const{fs} = usePuterStore();
    const [resumeUrl,setResumeUrl]=React.useState("");
 useEffect(()=>{
     const loadResume = async ()=>{
         const blob = await fs.read(imagePath);
         if(!blob) return;
         let url = URL.createObjectURL(blob);
         setResumeUrl(url);
     }
     loadResume();

 },[imagePath]);
    return (
        <div className="resume-card">Resume card</div>
    )
}
export default ResumeCard;