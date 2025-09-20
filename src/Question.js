import React, { useState } from "react";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai"; // Импорт иконок

const Question = ({ title, info }) => {
  const [showInfo, setShowInfo] = useState(false); // Создаем state для управления видимостью ответа 
  return (
    <article className="question">
      <header>
        <h4>{title}</h4>
        <button className="btn" onClick={() => setShowInfo(!showInfo)}> // Кнопка для переключения состояния
          {showInfo ? <AiOutlineMinus /> : <AiOutlinePlus />} // Условный рендеринг иконок
        </button>
      </header>
      {showInfo && <p>{info}</p>} { }
    </article>
  );
};

export default Question;