import React, { useState } from "react";

function Newform() {
    const [formDtat, setformData] = useState({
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

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">

            <form className="border border-gray-300 rounded-lg shadow-lg p-6 bg-white w-full max-w-xl">

                <h1 className="text-blue-600 text-3xl font-bold text-center mb-6 hover:text-blue-400">
                    Form Register
                </h1>

                <div className="flex p-2 gap-2">
                    <label className="w-40">Full Name :</label>
                    <input type="text" placeholder="enter user Full Name" className="w-full p-2 border rounded" />
                </div>

                <div className="flex p-2 gap-2">
                    <label className="w-40">Email :</label>
                    <input type="email" placeholder="enter user email" className="w-full p-2 border rounded" />
                </div>

                <div className="flex p-2 gap-2">
                    <label className="w-40">Password :</label>
                    <input type="password" placeholder="enter user password" className="w-full p-2 border rounded" />
                </div>

                <div className="flex p-2 gap-2">
                    <label className="w-40">Phone :</label>
                    <input type="number" placeholder="enter user phone Number" className="w-full p-2 border rounded" />
                </div>

                <div className="flex p-2 gap-2">
                    <label className="w-40">Headline :</label>
                    <input type="text" placeholder="enter user headline" className="w-full p-2 border rounded" />
                </div>

                <div className="flex p-2 gap-2">
                    <label className="w-40">Bio :</label>
                    <input type="text" placeholder="enter user Bio" className="w-full p-2 border rounded" />
                </div>

                <div className="flex p-2 gap-2">
                    <label className="w-40">Location :</label>
                    <input type="text" placeholder="enter user location" className="w-full p-2 border rounded" />
                </div>

                <div className="flex p-2 gap-2">
                    <label className="w-40">Skills :</label>
                    <input type="text" placeholder="enter user skills" className="w-full p-2 border rounded" />
                </div>

                <div className="flex p-2 gap-2">
                    <label className="w-40">Preferred Job Title :</label>
                    <input type="text" placeholder="enter preferredJobTitle" className="w-full p-2 border rounded" />
                </div>

                <div className="flex p-2 gap-2">
                    <label className="w-40">Expected Salary :</label>
                    <input type="number" placeholder="enter expectedSalary" className="w-full p-2 border rounded" />
                </div>

                <div className="flex p-2 gap-2">
                    <label className="w-40">Current Salary :</label>
                    <input type="number" placeholder="enter currentSalary" className="w-full p-2 border rounded" />
                </div>

                <div className="flex p-2 gap-2">
                    <label>Notice Period :</label>
                    <input type="number" placeholder="enter noticePeriod" className="px-4 py-1 p-2 border rounded" />
                </div>

                <div className="flex justify-center">
                    <button className="text-white bg-blue-600 w-20 py-1 rounded">
                        Submit
                    </button>
                </div>

            </form>
        </div>
    );
}

export default Newform;