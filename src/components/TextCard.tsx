import React, { type ReactElement } from "react";
type TextCardPropsType = {
  heading: string;
  description: string;
  icon: ReactElement;
};

const TextCard: React.FC<TextCardPropsType> = ({ heading, description,icon }) => {
  return (
    <div className={`border-2 p-5`}>
      {icon}
      <h1 className="text-2xl text-stone-700">{heading}</h1>
      <p className="text-stone-500">{description}</p>
    </div>
  );
};

export default TextCard;
