import React, { useState } from "react";

function Newform() {
    const [formData, setformData] = useState({
        fullName: "",
        email: "",
        password: "",
        phone: "",
        headline: "",
        bio: "",
        location: "",
        skills: "",
        preferredJobTitle: "",
        expectedSalary: "",
        currentSalary: "",
        noticePeriod: "",
    });


    const { fullName, email, password, phone, headline, bio, location, skills, preferredJobTitle, expectedSalary, currentSalary, noticePeriod } = formData;

    console.log("Full Name:", fullName);
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Phone:", phone);
    console.log("Headline:", headline);
    console.log("Bio:", bio);
    console.log("Location:", location);
    console.log("Skills:", skills);
    console.log("Preferred Job Title:", preferredJobTitle);
    console.log("Expected Salary:", expectedSalary);
    console.log("Current Salary:", currentSalary);
    console.log("Notice Period:", noticePeriod);



        const handlesumbit = () => {
            
            fetch("http://localhost:4000/create-user", {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ fullName, email, password, phone, headline, bio, location, skills, preferredJobTitle, expectedSalary, currentSalary, noticePeriod })
            })
                .then(r => r.json())
                .then(data => {
                    if (data.success) {
                        alert(data.message)

                    }
                    else {
                        alert(data.message)
                    }
                })
                .catch(err => {
                    console.log("Error in fetch newform ")
                }
                )
        }

      
            
        
    }

    export default Newform;