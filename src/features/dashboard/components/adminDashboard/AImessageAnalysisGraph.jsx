import { Brain } from "lucide-react";
import { PieChart, Pie, ResponsiveContainer, Tooltip } from 'recharts';
import { Circle } from "lucide-react";
import { useState } from "react";

function AiMessageGraph() {
    const data = [
        { name: 'important', value: 400, fill: '#8884d8' },
        { name: 'low priority', value: 300, fill: '#83a6ed' },
        { name: 'spam', value: 300, fill: '#8dd1e1' },
        { name: 'others', value: 200, fill: '#ffc658' },
    ];

        const [range, setRange] = useState('monthly');
        const options = ['monthly', 'weekly', 'daily'];
    return (
        <>

            <div className="grid grid-cols-12 w-full gap-4 card">
                <div className="bg-white shadow-sm rounded-xl p-2 col-span-4 sm:h-auto h-fit overflow-hidden ">
                    <div className="flex justify-start items-center p-2 gap-2">
                        <Brain className="w-5 h-5 text-purple-600" />
                        <h1 className="text-lg font-semibold">AI Message Analysis</h1>
                    </div>
                    <div>
                        <ResponsiveContainer width="100%" height={170}>
                            <PieChart>
                                <Pie
                                    data={data}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={true}
                                    label={false}
                                    innerRadius={40}
                                    outerRadius={80}
                                    fill="#8884d8"
                                />
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="flex justify-start items-center gap-2">
                            <span className="ml-5 font-semibold text-sm text-gray-400">
                                Range:
                            </span>
                            <div className="flex items-center gap-2">
                                {options.map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => setRange(option)}
                                        className={`px-1.5 py-1  whitespace-nowrap overflow-hidden text-ellipsis rounded-lg text-sm transition ${range === option ? 'bg-[#f2f2f2] text-black font-semibold' : 'bg-transparent text-gray-700 font-semibold hover:text-black hover:cursor-pointer'}`}
                                     >
                                        {option}
                                     </button>
                                ))}
                            </div>      
                        </div>
                        {data.map((data) => (
                            <div className="flex justify-between items-center">
                                <div className="flex justify-start items-center p-2">
                                    <Circle className="w-2.5 h-2.5 mx-2" fill={data.fill} strokeWidth={0} />
                                    <p className="font-semibold text-sm">{data.name}</p>
                                </div>
                                <p className="font-semibold text-sm mx-2">{data.value}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default AiMessageGraph