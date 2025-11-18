import React from 'react';
import { Style } from '../types';

interface KidStylesProps {
    styles: Style[];
    selectedStyleId: string | null;
    onSelectStyle: (style: Style) => void;
}

const KidStyles: React.FC<KidStylesProps> = ({ styles, selectedStyleId, onSelectStyle }) => {
    return (
        <div className="mt-6 border-t border-gray-700 pt-6">
            <h3 className="text-lg font-semibold text-gray-200 mb-4 text-center">2. Chọn phong cách</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {styles.map((style, index) => {
                    const isSelected = selectedStyleId === style.id;
                    return (
                        <button
                            key={style.id}
                            onClick={() => onSelectStyle(style)}
                            className={`p-3 rounded-lg text-center cursor-pointer border-2 transition-all duration-200 h-full flex items-center justify-center ${
                                isSelected 
                                ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg scale-105' 
                                : 'bg-gray-700/50 border-gray-600 hover:bg-gray-600/50 hover:border-indigo-500'
                            }`}
                        >
                            <span className="font-semibold text-sm">{style.title}</span>
                        </button>
                    )
                })}
            </div>
        </div>
    )
}

export default KidStyles;
