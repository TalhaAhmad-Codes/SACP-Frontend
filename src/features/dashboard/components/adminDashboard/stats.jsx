import { Circle } from "lucide-react"
import { AlertTriangleIcon } from "lucide-react"
import { Workflow } from "lucide-react"
import { Megaphone } from "lucide-react"

function StatsSection() {
    function statusColor(status) {
        switch (status) {
            case "Running":
                return "bg-green-50 text-green-700 border-green-100";
            case "Completed":
                return "bg-blue-50 text-blue-700 border-blue-100";
            case "Pending":
                return "bg-yellow-50 text-yellow-700 border-yellow-100";
            default:
                return "bg-gray-100 text-gray-700 border-gray-100";
        }
    }

    const box1Data = [{
        title: "3failed automation exetutiom",
        time: "12m"
    },
    {
        title: "attendence",
        time: "14s"
    },
    {
        title: "student behaviour",
        time: "2h"
    }]

    const box2Data = [{
        title: "Attendence shortage",
        description: "Attendence shortage is 10% for 3 students",
        status: "Running"
    },
    {
        title: "exam schedule",
        description: "exam schedule is released for 3 students",
        status: "Completed"
    },
    {
        title: "assignment submission",
        description: "assignment submission is 10% for 3 students",
        status: "Pending"
    },
    ]

    const box3Data = [{
        title: "fee clearance deadline",
        description: "deadline for fee clearance is 15th of this month",
        status: "in progress"
    },
    {
        title: "student behaviour",
        description: "student behaviour is good for 3 students",
        status: "Completed"
    },
    {
        title: "faculty feedback",
        description: "faculty feedback is pending for 3 students",
        status: "Pending"
    },
    {
        title: "midterm exam schedule",
        description: "midterm exam schedule is released for 3 students",
        status: "Completed"
    }
    ]

    return (
        <>
            <div className="grid grid-cols-12 gap-4 m-4 ">
                <div className="bg-white rounded-xl shadow-sm col-span-12 md:col-span-6 lg:col-span-4 sm:h-auto h-fit self-start pb-4 overflow-hidden">
                    <div className="flex justify-between items-center p-3 ">
                        <div className="flex items-center justify-center">
                            <span><AlertTriangleIcon className="w-5 h-5 fill-yellow-300 mr-2" /></span>
                            <h2 className="font-semibold text-sm flex items-center">System Alerts (Recents)</h2>
                        </div>
                        <span className="text-sm text-gray-400 text-nowrap">Live feed</span>
                    </div>
                    <hr className="border-b border-gray-200 mx-2" />
                    <div className="flex flex-col gap-2 mt-4">
                        {
                            box1Data.map((data) => (
                                <div key={data.id} className="p-3 flex justify-between items-center border-l-4 border-l-red-500 shadow-sm mx-2 rounded-lg bg-red-50">
                                    <p className="font-semibold text-sm">{data.title}</p>
                                    <p className="text-sm font-semibold">{data.time}</p>
                                </div>
                            ))
                        }

                    </div>
                    <footer className="flex items-center justify-between mt-4 mx-4 ">
                        <p className="text-xs text-gray-400">All services Operational</p>
                        <p className="font-semibold text-xs text-bg-form-button">Clear resolved</p>
                    </footer>
                </div>
                <div className="bg-white rounded-xl col-span-12 md:col-span-6 lg:col-span-4 sm:h-auto h-fit self-start  shadow-sm overflow-hidden">
                    <div className="flex justify-start items-center p-3 ">
                        <span><Workflow className="w-5 h-5 fill-green-400 stroke-0 mr-2" /></span>
                        <span className="font-semibold text-sm text-black text-nowrap">Automation Workflow Health</span>
                    </div>
                    <hr className="border-b border-gray-200 mx-4" />
                    <div className="flex flex-col ">
                        {box2Data.map((data) => (
                            <div key={data.id} className="flex justify-between items-center p-2 mx-2 ">
                                <div className="flex items-center">
                                    <Circle className="w-2.5 h-2.5 fill-green-400 stroke-0 mr-2" />
                                    <p className="font-semibold text-sm">{data.title}</p>
                                </div>
                                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusColor(data.status)}`}>
                                    {data.status}
                                </span>
                            </div>
                        ))}
                    </div>

                </div>
                <div className="bg-white rounded-xl col-span-12 md:col-span-6 lg:col-span-4 sm:h-auto h-fit self-start pb:4 shadow-sm overflow-hidden">
                    <div className="flex justify-start items-center p-3 ">
                        <span><Megaphone className="w-5 h-5 fill-yellow-300 mr-2" /></span>
                        <span className="font-semibold text-sm text-black text-nowrap">Recent Campaign Monitoring</span>
                    </div>
                    <hr className="border-b border-gray-200 mx-4" />
                    <div className="flex flex-col ">
                        {box3Data.map((data, index) => (
                            <>
                                <div key={data.id} className="flex justify-between items-start p-2 mx-2 ">

                                    <div className="flex gap-2">
                                        <div className="flex flex-col">
                                            <h3 className="font-semibold text-sm">{data.title}</h3>
                                            <p className="text-xs text-gray-500 mt-1">{data.description}</p>
                                        </div>
                                    </div>
                                    <span className={`whitespace-nowrap shrink-0 px-3 py-1 text-xs font-semibold rounded-full ${statusColor(data.status)}`}>
                                        {data.status}
                                    </span>
                                </div>
                                {
                                    index !== box3Data.length - 1 && (<hr className="border-b border-gray-200 mx-4" />)
                                }
                            </>
                        ))}

                    </div>
                </div>

            </div >
        </>
    )

}
export default StatsSection

