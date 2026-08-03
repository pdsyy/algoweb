import React, { useState } from 'react';

const TripleHandler = ({ items, handleValue, setHandleValue }) => {
    // items = ["EN", "UA", "RU"]
    const [activeIndex, setActiveIndex] = useState(0);

    const handleClick = (item, index) => {
        setActiveIndex(index);
        setHandleValue(item);
    };

    return (
        <div className="triple_handler">
            <div
                className="top_handler_calc"
                style={{
                    width: 'calc(33.33% - 6px)',
                    left: `calc(${activeIndex * 33.33}% + 4px)`
                }}
            ></div>

            {items.map((item, index) => (
                <div
                    key={item}
                    className={`handler_item ${activeIndex === index ? "active" : ""}`}
                    onClick={() => handleClick(item, index)}
                >
                    {item}
                </div>
            ))}
        </div>
    );
};

export default TripleHandler;