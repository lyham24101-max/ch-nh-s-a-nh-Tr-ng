
import React from 'react';

interface OutputSettingsProps {
    aspectRatio: string;
    setAspectRatio: (ratio: string) => void;
    enhanceTo8k: boolean;
    setEnhanceTo8k: (enhance: boolean) => void;
}

const imageAspectRatios = [
    { value: '1:1', label: 'Vuông (1:1)' },
    { value: '16:9', label: 'Ngang (16:9)' },
    { value: '9:16', label: 'Dọc (9:16)' },
    { value: '4:3', label: 'Ngang (4:3)' },
    { value: '3:4', label: 'Dọc (3:4)' },
];


const OutputSettings: React.FC<OutputSettingsProps> = ({ 
    aspectRatio, setAspectRatio, 
    enhanceTo8k, setEnhanceTo8k,
}) => {
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center p-4 bg-gray-700/30 rounded-lg">
            <div>
                <label htmlFor="aspectRatio" className="block text-sm font-medium text-gray-300 mb-2">
                    Tỷ lệ khung hình
                </label>
                <select
                    id="aspectRatio"
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value)}
                    className="w-full bg-gray-700/50 border border-gray-600 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                >
                    {imageAspectRatios.map(ratio => (
                        <option key={ratio.value} value={ratio.value}>{ratio.label}</option>
                    ))}
                </select>
            </div>
            
            <div className="flex items-center justify-start md:justify-center md:pt-7">
                <input
                    id="enhanceTo8k"
                    type="checkbox"
                    checked={enhanceTo8k}
                    onChange={(e) => setEnhanceTo8k(e.target.checked)}
                    className="h-5 w-5 rounded border-gray-500 bg-gray-700 text-indigo-600 focus:ring-indigo-500"
                />
                <label htmlFor="enhanceTo8k" className="ml-3 text-sm font-medium text-gray-300">
                    Nâng cấp chất lượng 8K
                </label>
            </div>
        </div>
    );
};

export default OutputSettings;
